# Symbol and parameter tables

Every formula on the site prints a "where" list under it, built automatically: the tokeniser in `symtok.js`
finds the symbols and looks each up in the sheet's table. Your job is to write that table so completely and so
precisely that a researcher from another field could use each formula without opening a second source.

Output file `sym-N.js`:

```js
const SYM_N = { em: [
  {s:R`c`, k:'constant', n:'speed of light in vacuum', u:'m s⁻¹', v:R`299\,792\,458`, src:'SI definition (exact)',
   d:'Conversion factor between units of time and length; equals \\(1/\\sqrt{\\varepsilon_0\\mu_0}\\).'},
  {s:R`\sigma`, k:'parameter', n:'electrical conductivity', u:'S m⁻¹', in:['eq6'], d:'Ohmic response of the medium, \\(\\mathbf J=\\sigma\\mathbf E\\). Measured per material; about 6×10⁷ for copper at 20 °C.'},
], ... };
const CONV_N = { em:[ {t:'Units', d:'SI throughout.'}, ... ], ... };
const SYMREL_N = { 'em>plasma':[ ...entries local to that relation... ], ... };
```

Fields
- `s` TeX key as it occurs in the formulas. Alternatives that share ONE definition are separated by ` | ` (e.g. R`x | \mathbf{x}`).
  A key with a subscript, R`T_F`, matches only that subscripted form. A bare key R`T` also matches index subscripts (T_i, T_{\mu\nu}).
  Add `any:true` to let the bare key match any subscript (use sparingly, only when the meaning is truly the same).
- `k` one of: `constant` (same in every system), `parameter` (fixed for one system or model; must be measured, fitted or chosen),
  `variable` (what the theory solves for or varies), `field` (a function on space(-time)), `function` (map or functional),
  `operator`, `index`, `set` (space, group, class), `label` (names something, carries no value).
- `n` short name. `u` SI unit, or `1` when dimensionless, or the field's unit; in natural units say so ("GeV (ħ=c=1)").
  Optional for operator, index, set, label.
- `d` one to three plain sentences: what it is, over what range or on what domain it is defined, its sign convention or
  normalisation if any, and what it is easily confused with. Do not just restate the name. For a `parameter`, say HOW it is
  obtained (measured by what, fitted to what, or assumed) and its typical range.
- `v` value with uncertainty as TeX, and `src` where it comes from ("CODATA 2022", "PDG 2024", "Planck 2018 VI", a named
  paper with year). Give `v` only for constants, or parameters with one accepted value. Check any value that is not a
  defined constant with web search (load WebSearch with ToolSearch) unless you are certain; otherwise omit `v` and give an order of
  magnitude in `d` with a hedge. A wrong value is far worse than none. Never invent a source.
- `in` list of scopes where this meaning applies, when the same letter means two things on one sheet:
  `eq1`… (core equations, 1-based), `ax1`… (axioms), `pr1`… (predictions). An unscoped entry is the default.

Conventions (`CONV_N`): 3–6 per sheet; everything a reader must know to use the formulas and that differs between textbooks:
unit system, metric signature, Fourier convention, sign conventions (ΔG, work, currents), log base, index and summation rules, normalisation,
and which quantities are per mole/per particle/per site. Determine them from the formulas on the sheet; do not guess.

Relations: for each relation whose TARGET is one of your sheets, define symbols the checker reports in `SYMREL_N['a>b']`. Also add a local
entry wherever the target sheet's meaning of a letter would be wrong for that relation (check every relation by eye, the checker cannot see this).

JS rules: `s`,`v` as R`...`; prose in ordinary quotes, with inline maths `\\(...\\)`. Never `\boldsymbol`. No emoji, no exclamation.
Write plainly. British spelling.

READ EVERY FORMULA CRITICALLY. If a formula, number or gloss on the sheet is wrong, or a symbol is used inconsistently, do not hide it:
report it (sheet, location, what is wrong, exact corrected TeX/text). Do not edit files other than your own sym-N.js.

Check with `node tools/check-symbols.js <your ids>` from the site directory until it prints OK for your sheets.
"undefined" tokens that are tokeniser artefacts (a word split into letters) — report them; do not define nonsense.
