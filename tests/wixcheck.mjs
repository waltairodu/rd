// WIX PUBLISH CHECK: the check Wix runs on every code file when you click Publish, run here on the files before they are shipped.
// Wix says it applies the ESLint rules no-undef (a name that is used and never declared) and no-const-assign. A file with an error
// can be left out of the build, and then every method in it looks missing. On 21 November 2026 Wix rejected `globalThis.crypto` in all
// eleven backend files (build.log: "no-undef: 'globalThis' is not defined") and the login said "Unable to handle the request".
// The tests ran in Node, where globalThis exists, so nothing here saw it. This suite runs the same two rules with ESLint itself.
// Package 6d answered with a comment (/* global crypto */) that declares the name. That comment is the one thing the check can read
// in two ways (a stricter run reports it as no-redeclare, 'crypto' being a name the browser and Node settings already have; a run
// that ignores comments reports the name as undeclared), and 24 November 2026 /rd still saw none of its 10 backend files. Package 6f
// therefore asks for no name at all and carries no comment for the check, and this suite proves it under every reading it can think of.
//   X1  the files        the 11 backend files and the 5 page codes have no error, under six settings of the check (Wix does not publish them)
//   X2  the check works  the line Wix rejected is rejected here at the place its log gave; the 6d form is rejected where it is fragile;
//                        the 6f form is accepted everywhere; the rules that matter are live
//   X3  the names        the code uses no name outside ES2015 except console ($w in page code), and no comment that tells the check anything
//   X4  the page imports every  backend/...  import in a page code names one of the 11 files (Wix's other build error: Cannot find module)
//   X5  the wider rules  everything in eslint:recommended is clean too, but the three rules that only complain about style (listed there)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { suite } from './lib.mjs';
import { buildAll } from '../tools/inline_backend.mjs';

const { ok, eq, done } = suite('Wix publish check');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const require = createRequire(path.join(root, 'tests', 'package.json'));
const { Linter } = require('eslint');
const linter = new Linter();

// Wix does not say which environment its check uses, nor whether it reads the comments that declare names, so the files must pass
// under all of these. 'strict' is the narrowest environment: JavaScript's own names up to ES2015 and console, nothing else (no browser
// or Node names). 'comments ignored' is the same check run the way ESLint's own option allowInlineConfig=false runs it: a comment such
// as /* global x */ or /* eslint-disable */ is just a comment, so nothing but the code itself can keep a file clean.
const VARIANTS = {
  'es6 + browser': { env: { es6: true, browser: true } },
  'es6 + node': { env: { es6: true, node: true } },
  'es2017 + browser + node': { env: { es2017: true, browser: true, node: true } },
  strict: { env: { es6: true }, globals: { console: 'readonly' } },
  'strict, comments ignored': { env: { es6: true }, globals: { console: 'readonly' }, noInline: true },
  'es6 + browser, comments ignored': { env: { es6: true, browser: true }, noInline: true },
};
// no-redeclare is there for the name a comment would declare a second time (Package 6d: 'crypto' is already defined as a built-in global variable)
const RULES = { 'no-undef': 'error', 'no-const-assign': 'error', 'no-redeclare': 'error' };
const lint = (text, variant, extraGlobals) => {
  const v = VARIANTS[variant];
  return linter.verify(text, {
    parserOptions: { ecmaVersion: 2020, sourceType: 'module' },
    rules: RULES,
    env: v.env,
    globals: { ...(v.globals || {}), ...(extraGlobals || {}) },
  }, { filename: 'x.js', allowInlineConfig: !v.noInline });
};
const show = (msgs) => msgs.slice(0, 3).map((m) => (m.ruleId || 'parse') + ' ' + m.message + ' (' + m.line + ':' + m.column + ')').join('; ') + (msgs.length > 3 ? '; ...' : '');

const backend = buildAll().map((b) => ({ name: b.name, text: b.text }));
const PAGES = [
  'wix/director/director-page-code.js', 'wix/director/volunteer-page-code.js', 'wix/director/runner-page-code.js',
  'wix/training/athlete-page-code.js', 'wix/training/coach-page-code.js',
].map((p) => ({ name: p, text: fs.readFileSync(path.join(root, p), 'utf8') }));
const VELO = { $w: 'readonly' }; // the page names Wix itself provides in page code

// ---- X1
eq(backend.length, 11, 'X1 there are 11 backend files');
eq(PAGES.length, 5, 'X1 there are 5 page codes');
for (const variant of Object.keys(VARIANTS)) {
  for (const f of backend) {
    const msgs = lint(f.text, variant);
    eq(msgs.map((m) => (m.ruleId || 'parse') + ' ' + m.message + ' (' + m.line + ':' + m.column + ')'), [], 'X1 ' + f.name + ' has no error under "' + variant + '"');
  }
  for (const f of PAGES) {
    const msgs = lint(f.text, variant, VELO);
    eq(msgs.map((m) => (m.ruleId || 'parse') + ' ' + m.message + ' (' + m.line + ':' + m.column + ')'), [], 'X1 ' + f.name + ' has no error under "' + variant + '"');
  }
}
// the source files of the helpers too: a helper that is only used by some module still ends up inside it
for (const f of fs.readdirSync(path.join(root, 'wix', 'director')).filter((x) => /^(rd-|ai-core)[a-z-]*\.js$/.test(x))) {
  const text = fs.readFileSync(path.join(root, 'wix', 'director', f), 'utf8');
  for (const variant of ['es6 + browser', 'strict', 'strict, comments ignored']) {
    eq(show(lint(text, variant).filter((m) => m.ruleId === 'no-const-assign' || m.ruleId === 'no-redeclare' || (m.ruleId === 'no-undef' && !/'console'/.test(m.message)))), '', 'X1 the helper ' + f + ' has no error of its own under "' + variant + '"');
  }
}

// ---- X2: the check can fail, and fails where Wix's log said
const BAD = "function rnd32() {\n  try {\n    const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;\n    return c;\n  } catch (e) {\n    return null;\n  }\n}\n";
for (const variant of Object.keys(VARIANTS)) {
  const msgs = lint(BAD, variant);
  eq(msgs.map((m) => m.ruleId + ' ' + m.message + ' (' + m.line + ':' + m.column + ')'), ["no-undef 'globalThis' is not defined. (3:51)"], 'X2 the line Wix rejected is rejected under "' + variant + '", at column 51 as in its log');
}
// The Package 6d form: a comment declares crypto. Fragile: one reading of the check reports the comment, another reports the name.
const FIXED = "function rnd32() {\n  try {\n    /* global crypto */\n    const c = typeof crypto !== 'undefined' ? crypto : null;\n    return c;\n  } catch (e) {\n    return null;\n  }\n}\n";
const verdict = (text, variant) => lint(text, variant).map((m) => m.ruleId + ' ' + m.message);
for (const variant of ['es6 + browser', 'es6 + node', 'es2017 + browser + node']) {
  eq(verdict(FIXED, variant), ["no-redeclare 'crypto' is already defined as a built-in global variable."], 'X2 the Package 6d form is reported under "' + variant + '": its comment declares a name that this setting already has');
}
eq(verdict(FIXED, 'strict'), [], 'X2 the Package 6d form is accepted under "strict" (there the comment is what keeps it clean)');
eq(verdict(FIXED, 'strict, comments ignored'), ["no-undef 'crypto' is not defined."], 'X2 the Package 6d form is rejected when the check ignores comments');
eq(verdict(FIXED, 'es6 + browser, comments ignored'), [], 'X2 the Package 6d form is accepted where comments are ignored and the setting knows crypto');
// The Package 6f form: no platform name, no comment. Clean however the check is set.
const SAFE = "function rnd32() {\n  return Math.floor(Math.random() * 0x100000000) >>> 0;\n}\n";
for (const variant of Object.keys(VARIANTS)) eq(verdict(SAFE, variant), [], 'X2 the Package 6f form is accepted under "' + variant + '"');
// the "comments ignored" settings really ignore comments, and the others really read them
eq(lint('/* global foo */\nconsole.log(foo);\n', 'strict').length, 0, 'X2 a comment that declares a name is read by a check that reads comments');
eq(lint('/* global foo */\nconsole.log(foo);\n', 'strict, comments ignored').map((m) => m.message), ["'foo' is not defined."], 'X2 ... and not read by one that ignores comments');
const NO_COMMENT = FIXED.replace('    /* global crypto */\n', '');
eq(lint(NO_COMMENT, 'es6 + browser').length + lint(NO_COMMENT, 'es6 + node').length, 0, 'X2 without its comment the Package 6d form is accepted wherever the check knows the browser or Node names');
eq(lint(NO_COMMENT, 'strict').map((m) => m.message), ["'crypto' is not defined."], 'X2 without its comment the Package 6d form is rejected under "strict"');
eq(lint('const a = 1;\na = 2;\n', 'strict').map((m) => m.ruleId), ['no-const-assign'], 'X2 a const that is changed is caught');
eq(lint('let a = 1;\na = 2;\nconsole.log(a);\n', 'strict').length, 0, 'X2 a let that is changed is not');
eq(lint('console.log(neverDeclared);\n', 'strict').map((m) => m.message), ["'neverDeclared' is not defined."], 'X2 a name that is never declared is caught');
eq(lint('console.log(typeof neverDeclared);\n', 'strict').length, 0, 'X2 a name inside typeof is not (that is why the check passes on typeof crypto)');
eq(lint('const t = [1, 2].map((x) => x ?? 0).length;\nlet o = { a: { b: 1 } };\nconsole.log(o?.a?.b, t);\n', 'strict').length, 0, 'X2 the syntax of ES2020 (?? and ?.) is read without a parse error');
eq(lint("console.log(BigInt(1), WeakRef);\n", 'es6 + browser').map((m) => m.message).sort(), ["'BigInt' is not defined.", "'WeakRef' is not defined."], 'X2 names newer than ES2015 are not known to the check, so they are caught too');

// ---- X3: the names the code uses without declaring them
const undeclared = (text, variant, extra) => [...new Set(lint(text, variant, extra).filter((m) => m.ruleId === 'no-undef').map((m) => m.message.replace(/^'(.*)' is not defined\.$/, '$1')))].sort();
const bare = (text, extra) => {
  // no environment at all but ES2015's own names: what is left is what the platform has to provide
  const msgs = linter.verify(text, { parserOptions: { ecmaVersion: 2020, sourceType: 'module' }, rules: { 'no-undef': 'error' }, env: { es6: true }, globals: extra || {} }, { filename: 'x.js' });
  return [...new Set(msgs.filter((m) => m.ruleId === 'no-undef').map((m) => m.message.replace(/^'(.*)' is not defined\.$/, '$1')))].sort();
};
for (const f of backend) eq(bare(f.text), ['console'], 'X3 ' + f.name + ' uses no name outside ES2015 except console');
for (const f of PAGES) {
  const beyond = bare(f.text);
  ok(beyond.includes('$w') && beyond.every((n) => n === 'console' || n === '$w'), 'X3 ' + f.name + ' uses no name outside ES2015 except console and $w (it uses: ' + beyond.join(', ') + ')');
}
// No comment may tell the check anything: one setting reads such a comment, another reports it, another ignores it (Package 6d).
const stripComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
const DIRECTIVE = /\/\*\s*(?:global|globals|exported|eslint[a-z-]*)\b|\/\/\s*eslint-/;
for (const f of backend) {
  const code = stripComments(f.text);
  ok(!/\bglobalThis\b/.test(code), 'X3 ' + f.name + ' does not use globalThis (comments aside)');
  ok(!/\bcrypto\b/.test(code), 'X3 ' + f.name + ' does not use crypto (comments aside): Package 6d did, and only a comment kept the check quiet');
  ok(!DIRECTIVE.test(f.text), 'X3 ' + f.name + ' holds no comment that tells the check anything (a global or eslint comment)');
}
for (const f of PAGES) ok(!DIRECTIVE.test(f.text), 'X3 ' + f.name + ' holds no comment that tells the check anything (a global or eslint comment)');

// ---- X4: a page code imports only files that exist
const names = new Set(backend.map((f) => f.name));
for (const f of PAGES) {
  const imports = [...f.text.matchAll(/from\s+['"]([^'"]+)['"]/g)].map((m) => m[1]);
  ok(imports.some((i) => /^backend\//.test(i)), 'X4 ' + f.name + ' imports at least one backend module');
  for (const i of imports) {
    const m = /^backend\/([A-Za-z0-9_-]+)\.web$/.exec(i);
    if (/^wix-[a-z-]+$/.test(i)) ok(true, 'X4 ' + f.name + ' imports ' + i + ', a module Wix itself provides');
    else ok(!!m && names.has(m[1] + '.web.js'), 'X4 ' + f.name + ' imports ' + i + ', which is one of the 11 backend files');
  }
}
const used = new Set();
for (const f of PAGES) for (const m of f.text.matchAll(/from\s+['"]backend\/([A-Za-z0-9_-]+)\.web['"]/g)) used.add(m[1] + '.web.js');
eq([...names].filter((n) => !used.has(n)).sort(), [], 'X4 every one of the 11 backend files is used by some page');

// ---- X5: the wider set. Wix names two rules; a check that grew would run the rest of eslint:recommended as well. Everything in it is clean
// in every shipped file except three rules that complain about habits and not about a name or a value that breaks (a pattern that holds a
// control character on purpose, a constant that nothing reads, a backslash that is not needed). Comments are ignored here too.
const js = require('@eslint/js');
const STYLE_ONLY = new Set(['no-control-regex', 'no-unused-vars', 'no-useless-escape']);
const WIDE = { ...js.configs.recommended.rules, 'no-undef': 'error', 'no-const-assign': 'error' };
const wide = (text) => linter.verify(text, { parserOptions: { ecmaVersion: 2020, sourceType: 'module' }, rules: WIDE, env: { es6: true, browser: true, node: true }, globals: VELO }, { filename: 'x.js', allowInlineConfig: false });
eq(wide('const o = { a: 1, a: 2 };\nconsole.log(o);\n').map((m) => m.ruleId), ['no-dupe-keys'], 'X5 the wider set is live: a repeated key in an object is caught');
eq(wide('var a = 1;\nvar a = 2;\nconsole.log(a);\n').map((m) => m.ruleId), ['no-redeclare'], 'X5 the wider set is live: a var declared twice is caught');
for (const f of [...backend, ...PAGES]) {
  const other = wide(f.text).filter((m) => !STYLE_ONLY.has(m.ruleId));
  eq(other.map((m) => (m.ruleId || 'parse') + ' ' + m.message + ' (' + m.line + ':' + m.column + ')'), [], 'X5 ' + f.name + ' is clean under eslint:recommended, but for the three style rules');
}

done();
