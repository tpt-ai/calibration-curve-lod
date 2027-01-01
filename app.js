(function () {
  var BUY_URL = "https://tpt12.gumroad.com/l/calibration-curve-lod"; // placeholder: check the listing exists before publishing
  var $ = function (id) { return document.getElementById(id); };
  ["buyTop", "buyModal"].forEach(function (id) { $(id).href = BUY_URL; });

  var STD_SAMPLE = "0, 0.002\n0.5, 0.051\n1, 0.103\n2, 0.198\n5, 0.505\n10, 1.012";
  var UNK_SAMPLE = "0.300\n0.750\n1.500\n4.200";

  function lock(feature) {
    $("mTitle").textContent = feature + " is in the full version";
    $("mText").textContent = "The free demo fits an unweighted straight line and converts unknown responses. The full version adds weighted fits, LOD and LOQ, saved methods and export.";
    $("modal").hidden = false;
  }
  $("mClose").onclick = function () { $("modal").hidden = true; };
  document.querySelectorAll("button.locked").forEach(function (b) {
    b.onclick = function () { lock(b.getAttribute("data-feature")); };
  });

  function parsePairs(text) {
    var x = [], y = [];
    text.split(/\n/).forEach(function (line) {
      line = line.trim();
      if (!line) return;
      var p = line.split(/[\s,;\t]+/).map(Number);
      if (p.length < 2 || !isFinite(p[0]) || !isFinite(p[1])) throw new Error("Each standard needs a concentration and a response, e.g. 5, 0.505");
      x.push(p[0]); y.push(p[1]);
    });
    return { x: x, y: y };
  }

  function render() {
    $("error").hidden = true;
    var s;
    try { s = parsePairs($("std").value); } catch (e) { $("error").textContent = e.message; $("error").hidden = false; return; }
    var fit;
    try { fit = Calib.linfit(s.x, s.y); } catch (e) {
      $("kpi").innerHTML = ""; $("chart").innerHTML = ""; $("unkOut").innerHTML = "";
      $("error").textContent = e.message; $("error").hidden = false; return;
    }
    $("kpi").innerHTML =
      '<div><span>Slope</span><b>' + fmtNum(fit.b, 5) + '</b></div>' +
      '<div><span>Intercept</span><b>' + fmtNum(fit.a, 5) + '</b></div>' +
      '<div><span>R²</span><b>' + fmtNum(fit.r2, 5) + '</b></div>' +
      '<div><span>Standards</span><b>' + fit.n + '</b></div>';
    var xmin = Math.min.apply(null, s.x), xmax = Math.max.apply(null, s.x);
    var line = [[xmin, fit.a + fit.b * xmin], [xmax, fit.a + fit.b * xmax]];
    $("chart").innerHTML = svgXY([
      { name: "fit", pts: line, color: "#f5a623", marker: false },
      { name: "standards", pts: s.x.map(function (v, i) { return [v, s.y[i]]; }), color: "#67e8f9", line: false }
    ], { xLabel: "Concentration", yLabel: "Response", xMin: 0, yMin: 0, label: "Calibration standards with the least-squares line" });

    var rows = ["<tr><th>Response</th><th>Concentration</th></tr>"];
    var lines = $("unk").value.split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    lines.forEach(function (l) {
      var v = Number(l);
      if (!isFinite(v)) { rows.push("<tr><td>" + esc(l) + "</td><td>not a number</td></tr>"); return; }
      rows.push("<tr><td>" + fmtNum(v, 4) + "</td><td>" + fmtNum(Calib.back(fit, v), 4) + "</td></tr>");
    });
    $("unkOut").innerHTML = lines.length ? "<h2>Unknowns</h2><table>" + rows.join("") + "</table>" : "";
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  $("std").value = STD_SAMPLE;
  $("unk").value = UNK_SAMPLE;
  ["std", "unk"].forEach(function (id) { $(id).addEventListener("input", render); });
  $("sample").onclick = function () { $("std").value = STD_SAMPLE; $("unk").value = UNK_SAMPLE; render(); };
  $("clear").onclick = function () { $("std").value = ""; $("unk").value = ""; render(); };
  render();
})();
