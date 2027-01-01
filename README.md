# Lab Calibration Curve - Free Demo

A free browser demo of a linear calibration curve for lab work. Enter standards as concentration and response, get the least-squares line and R2, then convert unknown responses into concentrations.

**[Try the free demo](https://tpt-ai.github.io/calibration-curve-lod/)**

## Screenshots

![Demo, desktop view](01-demo.png)
![Demo after changing the inputs](02-demo-changed.png)
![Upsell popup on a locked feature](03-demo-upsell.png)

## What it does

- Unweighted straight-line fit: slope, intercept, R2 and count
- Plot of the standards and the fitted line
- Back-calculation of unknown responses to concentration
- Sample data

## How to use

1. Load the sample, or enter your standards (concentration, response).
2. Read the slope, intercept and R2.
3. Enter unknown responses to get their concentrations.

## Free demo and full version

**Free demo includes:**

- Unweighted fit only
- No LOD/LOQ, no saved methods, no export

**Full version adds:**

- 1/x and 1/x^2 weighting
- LOD and LOQ, from the residual SD and from blank replicates
- Recovery per standard and residuals
- Saved methods, CSV export and print-to-PDF

## Get the full version

**Full version coming soon on Gumroad.** <!-- UPDATE WHEN LISTED: replace this line with [Buy the full version](URL) using the listing's real URL; the expected slug is the repo name. Not live as of 2027-01-01. -->

## Formulas and assumptions

- Least squares: y = a + b x; R2 = 1 - SSE / SST; unknown = (y - a) / b.
- Full version: LOD = 3.3 s / b and LOQ = 10 s / b, with s the residual standard deviation (ICH Q2 approach).

## Privacy

Everything runs in your browser. Nothing you enter is uploaded, sent to a server or saved.

## Run locally

Open `index.html` in a browser (no build step), or run `python -m http.server` in this folder and visit http://localhost:8000.

## Licence

Dual-licensed under MIT OR Apache-2.0. See [LICENSE](LICENSE), [LICENSE-MIT](LICENSE-MIT) and [LICENSE-APACHE](LICENSE-APACHE).

The paid full version is sold separately on Gumroad and is not covered by this licence.

## Disclaimer

A straight-line fit assumes linearity over the range used. LOD and LOQ need your own method validation. Not a validated method or regulatory advice.
