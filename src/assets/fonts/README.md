# Vendored fonts

`EBGaramond-Medium.ttf` and `EBGaramond-Italic.ttf` exist so the Open Graph card
(`src/app/opengraph-image.tsx`) can be rendered at build time. Satori, which powers
`next/og`, needs real font data — it cannot use the webfont that the rest of the site
gets from `next/font/google`.

## Why these particular files

They are **static instances** generated from the Wroot Labs brand variable fonts, which
is the only form Satori will accept. Two things fail:

- The variable TTFs themselves: `TypeError: Cannot read properties of undefined
  (reading '256')`.
- The older static OTF cuts of EB Garamond: `Error: lookupType: 6 - substFormat: 1 is
  not yet supported`.

Regenerate them with:

```
python3.11 -m fontTools.varLib.instancer \
  ~/.claude/skills/wroot-labs-design/fonts/EBGaramond-VF.ttf \
  wght=500 -o EBGaramond-Medium.ttf

python3.11 -m fontTools.varLib.instancer \
  ~/.claude/skills/wroot-labs-design/fonts/EBGaramond-Italic-VF.ttf \
  wght=400 -o EBGaramond-Italic.ttf
```

Weight 500 matches the design system's display weight.

## Licence

**EB Garamond** by Georg Duffner and Octavio Pardo, under the
[SIL Open Font License 1.1](https://openfontlicense.org), which permits bundling,
modification, and redistribution. Upstream:
<https://github.com/octaviopardo/EBGaramond12>.

The site's own typography does not use these files. It loads EB Garamond and Inter
through `next/font/google` in `src/app/layout.tsx`.
