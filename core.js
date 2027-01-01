/* Linear calibration maths. Standard formulas: least squares (optionally weighted),
   residual standard deviation, LOD = 3.3 sigma / slope and LOQ = 10 sigma / slope
   (the ICH Q2 approach), and a blank-based LOD = mean + 3 sd of blank responses, converted to concentration.
   Check any result against your own method validation before you report it. */
(function (root) {
  // Fit y = a + b x. weights: array or null. Returns slope, intercept and fit statistics.
  function linfit(x, y, weights) {
    var n = x.length;
    if (n < 3) throw new Error("A calibration curve needs at least 3 standards");
    var w = weights || x.map(function () { return 1; });
    var Sw = 0, Sx = 0, Sy = 0, Sxx = 0, Sxy = 0;
    for (var i = 0; i < n; i++) {
      Sw += w[i]; Sx += w[i] * x[i]; Sy += w[i] * y[i];
      Sxx += w[i] * x[i] * x[i]; Sxy += w[i] * x[i] * y[i];
    }
    var den = Sw * Sxx - Sx * Sx;
    if (den === 0) throw new Error("Standards need at least two different concentrations");
    var b = (Sw * Sxy - Sx * Sy) / den;
    var a = (Sy - b * Sx) / Sw;
    var sse = 0, sst = 0, my = 0;
    for (i = 0; i < n; i++) my += y[i];
    my /= n;
    var resid = [];
    for (i = 0; i < n; i++) {
      var yhat = a + b * x[i];
      var e = y[i] - yhat;
      resid.push(e);
      sse += e * e;
      sst += (y[i] - my) * (y[i] - my);
    }
    var sdRes = Math.sqrt(sse / (n - 2));
    return { a: a, b: b, r2: sst > 0 ? 1 - sse / sst : 1, sdRes: sdRes, n: n, resid: resid };
  }

  function lodLoq(fit) {
    return { lod: 3.3 * fit.sdRes / fit.b, loq: 10 * fit.sdRes / fit.b };
  }

  // Blank-based limit: response mean + 3 sd of blank replicates, turned into concentration with the curve.
  function blankLod(fit, blanks) {
    var n = blanks.length;
    if (n < 3) throw new Error("Need at least 3 blank replicates");
    var m = blanks.reduce(function (s, v) { return s + v; }, 0) / n;
    var sd = Math.sqrt(blanks.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0) / (n - 1));
    var yLod = m + 3 * sd, yLoq = m + 10 * sd;
    return { yLod: yLod, yLoq: yLoq, lod: (yLod - fit.a) / fit.b, loq: (yLoq - fit.a) / fit.b };
  }

  // Concentration from response.
  function back(fit, y) { return (y - fit.a) / fit.b; }

  // Weights for 1/x or 1/x^2 weighting (zero concentration gets the weight of the smallest positive x).
  function weightsFor(x, mode) {
    if (mode === "none") return null;
    var pos = x.filter(function (v) { return v > 0; });
    var minPos = Math.min.apply(null, pos);
    return x.map(function (v) {
      var xv = v > 0 ? v : minPos;
      return mode === "1/x" ? 1 / xv : 1 / (xv * xv);
    });
  }

  var api = { linfit: linfit, lodLoq: lodLoq, blankLod: blankLod, back: back, weightsFor: weightsFor };
  if (typeof module !== "undefined") module.exports = api;
  root.Calib = api;
})(typeof window !== "undefined" ? window : globalThis);
