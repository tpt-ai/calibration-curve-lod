# Lab Calibration Curve – Free Demo

Browser tool for a linear calibration curve. Enter standards (concentration, response), get the least-squares line, R² and the back-calculated concentration of unknown responses. Static HTML/CSS/JS, no backend, works on GitHub Pages. Nothing is uploaded.

![Demo: standards, fitted line and unknowns](01-demo.png)

**[Buy the full version](https://tpt12.gumroad.com/l/calibration-curve-lod)** <!-- placeholder: check the listing exists before publishing; also BUY_URL in app.js -->

## What the demo does
- Unweighted straight-line fit: slope, intercept, R² and count
- Plot of standards and fitted line
- Back-calculation of unknown responses to concentration
- Sample data button

## Demo limits
- Unweighted fit only
- No LOD / LOQ, no saved methods, no export. Those buttons are locked and show an upsell popup.

## Full version
Adds 1/x and 1/x² weighting, LOD and LOQ (standard 3.3 and 10 sigma/slope and blank-based), back-calculation with recovery per standard, residuals, saved methods in your browser, CSV export and print-to-PDF.

## Run
Open `index.html` in a browser, or `python -m http.server` and visit http://localhost:8000.

## Licence

Dual-licensed under MIT OR Apache-2.0. See [LICENSE](LICENSE), [LICENSE-MIT](LICENSE-MIT) and [LICENSE-APACHE](LICENSE-APACHE).

The paid full version is sold separately on Gumroad and is not covered by this licence.

## Disclaimer
Estimates only. A straight-line fit assumes linearity over the range used. LOD and LOQ need your own method validation. Check every result yourself. Not a validated method or regulatory advice.
