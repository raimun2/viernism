// The piece: this week, starting on its Friday, every day at the weight it has. No font: the letters are drawn here.
// Loaded on the first tap of "Take it home"; viernismPiece(date) gives the options for the hub's kit (TakeHome.open).
(function () {
"use strict";
var VI = { PAPER: "#F4F3F3", INK: "#1D1C1B", MUTED: "#5E5D59" };
var VI_DAYS = ["FRIDAY", "SATURDAY", "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];
var VI_MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
// The page's own words, printed small inside the days (index.html)
var VI_WORDS = "WE EMBRACE THE FRIDAY. THE STANDARD CALENDAR IS INDUSTRIAL-ERA PROPAGANDA. IT FORCES A MONDAY START TO ALIGN YOUR SPIRIT WITH CORPORATE PRODUCTIVITY CYCLES. VIERNISM IS A WAY OF LIFE. IT IS THE FUNDAMENTAL BELIEF THAT YOUR WEEK SHOULD START ON THE BEST POSSIBLE DAY: FRIDAY. WHETHER YOU WERE BORN ON A FRIDAY (THE ORIGINAL VIERNISTAS) OR YOU SIMPLY CHOOSE TO RECLAIM YOUR TIME, THIS IS FOR YOU. WE DON'T CARE ABOUT YOUR \"NATIVE\" CALENDAR PRIVILEGES. START THE WEEK WITH THE RIGHT FREQUENCY. ";

// ---- Dates: whole days since 1 Jan 1970 (a Thursday, so n % 7 === 1 is a Friday). No clocks, no daylight saving.
function viDay(y, m, d) { return Math.round(Date.UTC(y, m, d) / 864e5); }
function viDate(n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate() }; }
function viFriday(n) { return n - ((n - 1) % 7 + 7) % 7; } // the most recent Friday, today included, as in content.js

// ---- Small text: one stroke, flat ends, on a 10-high box. E = arc: cx cy rx ry from to (degrees)
var VI_GLYPHS = {
  A: [5.6, "M0 10L2.8 0L5.6 10M1 6.6L4.6 6.6"], B: [5.2, "M0 0L3 0E3 2.4 2 2.4 -90 90L0 4.8M3 4.8E3 7.4 2.2 2.6 -90 90L0 10L0 0"], C: [5.2, "E2.6 2.6 2.6 2.6 -20 -180L0 7.4E2.6 7.4 2.6 2.6 180 20"], D: [5.2, "M0 0L2.2 0E2.2 3 3 3 -90 0L5.2 7E2.2 7 3 3 0 90L0 10L0 0"], E: [4.4, "M4.4 0L0 0L0 10L4.4 10M0 5L3.8 5"], F: [4.4, "M4.4 0L0 0L0 10M0 5L3.8 5"],
  G: [5.2, "E2.6 2.6 2.6 2.6 -20 -180L0 7.4E2.6 7.4 2.6 2.6 180 0L5.2 5.4L3 5.4"], H: [5.2, "M0 0L0 10M5.2 0L5.2 10M0 5L5.2 5"], I: [0, "M0 0L0 10"], J: [4, "M4 0L4 7.6E2 7.6 2 2.4 0 170"], K: [5, "M0 0L0 10M4.9 0L0 6.2M1.7 4.2L5 10"], L: [4.2, "M0 0L0 10L4.2 10"], M: [6.2, "M0 10L0 0L3.1 6.6L6.2 0L6.2 10"], N: [5.2, "M0 10L0 0L5.2 10L5.2 0"],
  O: [5.2, "M0 2.6E2.6 2.6 2.6 2.6 180 360L5.2 7.4E2.6 7.4 2.6 2.6 0 180L0 2.6"], P: [5, "M0 10L0 0L2.4 0E2.4 2.9 2.6 2.9 -90 90L0 5.8"], Q: [5.2, "M0 2.6E2.6 2.6 2.6 2.6 180 360L5.2 7.4E2.6 7.4 2.6 2.6 0 180L0 2.6M3.2 7.4L5.4 10.4"], R: [5.2, "M0 10L0 0L2.4 0E2.4 2.9 2.6 2.9 -90 90L0 5.8M2.4 5.8L5.2 10"], S: [5, "E2.5 2.5 2.4 2.5 -15 -270E2.5 7.5 2.5 2.5 -90 165"], T: [5.2, "M0 0L5.2 0M2.6 0L2.6 10"], U: [5.2, "M0 0L0 7.4E2.6 7.4 2.6 2.6 180 0L5.2 0"],
  V: [5.8, "M0 0L2.9 10L5.8 0"], W: [8.4, "M0 0L2.1 10L4.2 1.6L6.3 10L8.4 0"], X: [5.2, "M0 0L5.2 10M5.2 0L0 10"], Y: [5.6, "M0 0L2.8 5.2L5.6 0M2.8 5.2L2.8 10"], Z: [5, "M0 0L5 0L0 10L5 10"],
  "0": [4.8, "M0 2.4E2.4 2.4 2.4 2.4 180 360L4.8 7.6E2.4 7.6 2.4 2.4 0 180L0 2.4"], "1": [2, "M0 1.8L2 0L2 10"], "2": [4.8, "E2.4 2.6 2.4 2.6 -170 35L0 10L4.8 10"], "3": [4.8, "E2.3 2.45 2.2 2.45 -160 90E2.3 7.45 2.5 2.55 -90 160"], "4": [5, "M3.8 10L3.8 0L0 7L5 7"], "5": [4.8, "M4.5 0L.6 0L.4 4.6E2.3 6.9 2.5 3.1 -135 150"], "6": [4.8, "M3.9 0L.4 5.8E2.4 7.1 2.4 2.9 205 565"], "7": [4.6, "M0 0L4.6 0L1.4 10"], "8": [4.8, "M4.4 2.4E2.4 2.4 2 2.4 0 360M4.8 7.4E2.4 7.4 2.4 2.6 0 360"], "9": [4.8, "M4.4 4.2E2.4 2.9 2.4 2.9 30 390L.9 10"],
  ".": [.1, "M0 9.4L0 10.6"], ",": [.4, "M.4 9.2L0 11.4"], ":": [.1, "M0 3L0 4.2M0 9.2L0 10.4"], "'": [0, "M0 -.4L0 2.2"], "\"": [1.5, "M0 -.4L0 2.2M1.5 -.4L1.5 2.2"], "-": [2.6, "M0 5.2L2.6 5.2"], "(": [1.4, "M1.6 -1Q-.8 5 1.6 11.4"], ")": [1.4, "M0 -1Q2.4 5 0 11.4"], " ": [2.4, ""]
};
Object.keys(VI_GLYPHS).forEach(function (g) { VI_GLYPHS[g][1] = (VI_GLYPHS[g][1].match(/[MLEQ][^MLEQ]*/g) || []).map(function (c) { return [c[0], (c.slice(1).match(/-?\.?\d+\.?\d*/g) || []).map(Number)]; }); });
function viTrace(ctx, d, x, y, k) {
  var P = Math.PI / 180;
  for (var i = 0; i < d.length; i++) { var c = d[i][0], v = d[i][1];
    if (c === "M") ctx.moveTo(x + v[0] * k, y + v[1] * k); else if (c === "L") ctx.lineTo(x + v[0] * k, y + v[1] * k); else if (c === "Q") ctx.quadraticCurveTo(x + v[0] * k, y + v[1] * k, x + v[2] * k, y + v[3] * k);
    else { if (!i) ctx.moveTo(x + (v[0] + v[2] * Math.cos(v[4] * P)) * k, y + (v[1] + v[3] * Math.sin(v[4] * P)) * k); ctx.ellipse(x + v[0] * k, y + v[1] * k, v[2] * k, v[3] * k, 0, v[4] * P, v[5] * P, v[5] < v[4]); } }
}
function viWidth(t, k, gap) { var w = 0; for (var i = 0; i < t.length; i++) w += (VI_GLYPHS[t[i]] || VI_GLYPHS[" "])[0] * k + (i ? gap : 0); return w; }
// cap height h, stroke wt, extra tracking; align 0 left, 1 right; y = top of the capitals
function viText(ctx, t, x, y, h, wt, color, align, track) {
  var k = (h - wt) / 10, gap = wt + (track || 1.5) * k, px = x + wt / 2 - align * (viWidth(t, k, gap) + wt);
  ctx.beginPath(); for (var i = 0; i < t.length; i++) { var g = VI_GLYPHS[t[i]] || VI_GLYPHS[" "]; viTrace(ctx, g[1], px, y + wt / 2, k); px += g[0] * k + gap; }
  ctx.strokeStyle = color; ctx.lineWidth = wt; ctx.lineCap = "butt"; ctx.lineJoin = "miter"; ctx.miterLimit = 3; ctx.stroke();
}

// ---- The days: outlines, flat and narrow. Every letter is a union of pieces turning the same way, so one path fills and clips.
// p: path, x: left, y: top, w x h: the letter, v: upright stroke, b: crossbar
function viLetter(p, L, x, y, w, h, v, b) {
  var X = x + w, Y = y + h, my = y + h * .5, R = Math.min(w * .5, h * .5, v * 1.5), ri = Math.max(.01, R - v), rb = Math.max(.01, R - b);
  function poly(q) { var a = 0, i, n = q.length; for (i = 0; i < n; i++) a += q[i][0] * q[(i + 1) % n][1] - q[(i + 1) % n][0] * q[i][1]; if (a < 0) q = q.slice().reverse(); p.moveTo(q[0][0], q[0][1]); for (i = 1; i < n; i++) p.lineTo(q[i][0], q[i][1]); p.closePath(); }
  function rect(x0, y0, x1, y1) { poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]); }
  function corner(cx, cy, a) { // a quarter turn from an upright into a bar
    p.moveTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); p.ellipse(cx, cy, R, R, 0, a, a + Math.PI / 2, false); p.lineTo(cx + ri * Math.cos(a + Math.PI / 2), cy + rb * Math.sin(a + Math.PI / 2)); p.ellipse(cx, cy, ri, rb, 0, a + Math.PI / 2, a, true); p.closePath(); }
  function slant(x0, x1, t, x2, x3, bt) { poly([[x0, t], [x1, t], [x3, bt], [x2, bt]]); } // cut flat at both ends
  var H = Math.PI / 2, wd; function lean(dx, dy) { return v * .98 * Math.sqrt(1 + dx * dx / (dy * dy)); } // a slanted stroke keeps its thickness
  switch (L) {
    case "I": rect(x, y, x + v, Y); break;
    case "H": rect(x, y, x + v, Y); rect(X - v, y, X, Y); rect(x, my - b / 2, X, my + b / 2); break;
    case "E": case "F": rect(x, y, x + v, Y); rect(x, y, X, y + b); rect(x, my - b * .55, X - w * .1, my + b * .45); if (L === "E") rect(x, Y - b, X, Y); break;
    case "T": rect(x, y, X, y + b); rect(x + (w - v) / 2, y, x + (w + v) / 2, Y); break;
    case "N": wd = lean(w - v, h); rect(x, y, x + v, Y); rect(X - v, y, X, Y); slant(x, x + wd, y, X - wd, X, Y); break;
    case "M": rect(x, y, x + v, Y); rect(X - v, y, X, Y); wd = lean(w / 2 - v / 2, h * .8); slant(x, x + wd, y, x + w / 2 - wd / 2, x + w / 2 + wd / 2, y + h * .8); slant(X - wd, X, y, x + w / 2 - wd / 2, x + w / 2 + wd / 2, y + h * .8); break;
    case "W": wd = lean(w * .25, h) * .97; slant(x, x + wd, y, x + w * .27 - wd / 2, x + w * .27 + wd / 2, Y); slant(x + w / 2 - wd / 2, x + w / 2 + wd / 2, y, x + w * .27 - wd / 2, x + w * .27 + wd / 2, Y); slant(x + w / 2 - wd / 2, x + w / 2 + wd / 2, y, X - w * .27 - wd / 2, X - w * .27 + wd / 2, Y); slant(X - wd, X, y, X - w * .27 - wd / 2, X - w * .27 + wd / 2, Y); break;
    case "A": wd = lean(w / 2 - v / 2, h); slant(x + w / 2 - wd / 2, x + w / 2 + wd / 2, y, x, x + wd, Y); slant(x + w / 2 - wd / 2, x + w / 2 + wd / 2, y, X - wd, X, Y); var ay = y + h * .66, ins = (w / 2 - wd / 2) * (.34 - b * .45 / h) + wd * .5; rect(x + ins, ay, X - ins, ay + b * .9); break;
    case "Y": var yj = y + h * .6, cx = x + w / 2, sl = (w / 2 - v / 2) / (yj - y); wd = v * .98 * Math.sqrt(1 + sl * sl); poly([[x, y], [x + wd, y], [cx, y + (w / 2 - wd) / sl], [X - wd, y], [X, y], [cx + v / 2, yj], [cx + v / 2, Y], [cx - v / 2, Y], [cx - v / 2, yj]]); break;
    case "D": rect(x, y, x + v, Y); rect(x, y, X - R, y + b); rect(x, Y - b, X - R, Y); rect(X - v, y + R, X, Y - R); corner(X - R, y + R, -H); corner(X - R, Y - R, 0); break;
    case "O": rect(x, y + R, x + v, Y - R); rect(X - v, y + R, X, Y - R); rect(x + R, y, X - R, y + b); rect(x + R, Y - b, X - R, Y); corner(x + R, y + R, Math.PI); corner(X - R, y + R, -H); corner(X - R, Y - R, 0); corner(x + R, Y - R, H); break;
    case "U": rect(x, y, x + v, Y - R); rect(X - v, y, X, Y - R); rect(x + R, Y - b, X - R, Y); corner(X - R, Y - R, 0); corner(x + R, Y - R, H); break;
    case "R": var ry = y + h * .56; R = Math.min(R, (ry - y) / 2); ri = Math.max(.01, R - v); rb = Math.max(.01, R - b); rect(x, y, x + v, Y); rect(x, y, X - R, y + b); rect(x, ry - b, X - R, ry); rect(X - v, y + R, X, ry - R); corner(X - R, y + R, -H); corner(X - R, ry - R, 0); slant(x + w * .36, x + w * .36 + v, ry - b * .5, X - v * .98, X + v * .04, Y); break;
    case "S": var m0 = my - b / 2, m1 = my + b / 2; R = Math.min(R, (m1 - y) / 2); ri = Math.max(.01, R - v); rb = Math.max(.01, R - b);
      rect(x + R, y, X - R, y + b); rect(x + R, m0, X - R, m1); rect(x + R, Y - b, X - R, Y); corner(x + R, y + R, Math.PI); corner(X - R, y + R, -H); rect(x, y + R, x + v, m1 - R); corner(x + R, m1 - R, H); corner(X - R, m0 + R, -H); rect(X - v, m0 + R, X, Y - R); corner(X - R, Y - R, 0); corner(x + R, Y - R, H); rect(X - v, y + R, X, y + R + h * .07); rect(x, Y - R - h * .07, x + v, Y - R); break;
  }
}
var VI_SET = { I: 0, E: .84, F: .82, T: .92, M: 1.36, W: 1.62, A: 1.14, Y: 1.08 }; // widths against the plain letter
// Lays a word out from x0 to x1 exactly: the letters take what the strokes and gaps leave.
function viWord(p, t, x0, x1, y, h, v, b, gap) {
  var units = 0, i, k; for (i = 0; i < t.length; i++) units += t[i] === "I" ? 0 : VI_SET[t[i]] || 1; k = (x1 - x0 - gap * (t.length - 1) - (t.indexOf("I") >= 0 ? v : 0)) / units;
  var x = x0; for (i = 0; i < t.length; i++) { var w = t[i] === "I" ? v : (VI_SET[t[i]] || 1) * k; viLetter(p, t[i], x, y, w, h, v, b); x += w + gap; }
}

// ---- The sheet, 1000 x 1500. How much each day weighs, and its colour cooling to ash on Monday
var VI_ROWS = (function () {
  var h = [396, 214, 150, 34, 74, 104, 146], v = [66, 36, 25, 1.7, 9, 14.5, 23], c = ["#B8401F", "#AD5236", "#9C6551", "#8B8781", "#857A73", "#8F6C5E", "#A35C44"], y = 84, g = 27;
  return VI_DAYS.map(function (d, i) { var r = { day: d, y: y, h: h[i], v: v[i], b: v[i] * (i === 3 ? 1 : .84), c: c[i], gap: Math.max(v[i] * .2, i === 3 ? 17 : 9) }; y += h[i] + g; return r; });
})();
var VI_PATHS = []; // per day: its outline and its small print (the manifesto, line after line, as banknotes do). Built once
function viPath(i) {
  if (VI_PATHS[i]) return VI_PATHS[i];
  var r = VI_ROWS[i], p = new Path2D(), lines = [], at = i * 137; viWord(p, r.day, 62, 938, r.y, r.h, r.v, r.b, r.gap);
  if (r.v > 8) {
    var mask = document.createElement("canvas"), mx = mask.getContext("2d", { willReadFrequently: true }), y0 = Math.floor(r.y) - 1; mask.width = 1000; mask.height = Math.ceil(r.h) + 3; mx.translate(0, -y0); mx.fill(p); var ink = mx.getImageData(0, 0, 1000, mask.height).data;
    var inside = function (x, y) { return ink[(Math.round(y - y0) * 1000 + Math.round(x)) * 4 + 3] > 0; }, th = i === 0 ? 5.4 : i > 3 ? 3.4 : 4.4, k = th / 10, step = th * 1.72;
    for (var y = r.y + step * .4; y < r.y + r.h - th; y += step) {
      var q = new Path2D(), x = 62 - (y * 7.3 % 9);
      while (x < 938) { // only the signs that touch a letter
        var g = VI_GLYPHS[VI_WORDS[at++ % VI_WORDS.length]], w = g[0] * k, m = y + th / 2;
        if (inside(x + w / 2, m) || inside(x, m) || inside(x + w, m) || inside(x, y) || inside(x + w, y) || inside(x, y + th) || inside(x + w, y + th)) viTrace(q, g[1], x, y, k);
        x += w + 2.5 * k;
      }
      lines.push([y, th, q]);
    }
    mask.width = mask.height = 0;
  }
  return VI_PATHS[i] = { p: p, lines: lines };
}
async function prepareWeek() { for (var i = 0; i < 7; i++) { viPath(i); await new Promise(function (r) { setTimeout(r); }); } } // a turn for the page between days

function drawWeek(ctx, box, s) {
  var u = box.w / 1000, fri = viFriday(viDay(s.y, s.m, s.d)); ctx.save(); ctx.scale(u, u);
  var V0 = box.band ? box.band.y0 / u - 2 : -1e9, V1 = box.band ? box.band.y1 / u + 2 : 1e9; // big files come in bands: what does not touch this one is skipped
  ctx.fillStyle = VI.PAPER; ctx.fillRect(-120, -120, 1240, 1740);
  VI_ROWS.forEach(function (r, i) {
    if (r.y - 24 > V1 || r.y + r.h + 4 < V0) return;
    var P = viPath(i); ctx.fillStyle = r.c; ctx.fill(P.p);
    if (P.lines.length) { ctx.save(); ctx.clip(P.p); ctx.strokeStyle = "rgba(29,28,27,.3)"; ctx.lineCap = "butt"; ctx.lineJoin = "miter"; P.lines.forEach(function (l) { if (l[0] - 2 > V1 || l[0] + l[1] + 2 < V0) return; ctx.lineWidth = l[1] * .12; ctx.stroke(l[2]); }); ctx.restore(); }
    var d = viDate(fri + i); viText(ctx, d.d + " " + VI_MONTHS[d.m] + " " + d.y, 938, r.y - 17.5, 10, 1.15, i ? VI.MUTED : VI.INK, 1, 2);
  });
  viText(ctx, "WE EMBRACE THE FRIDAY.", 62, 1424, 14, 2.1, VI.INK, 0, 2);
  ctx.restore();
}

// ---- The video, 1080 x 1920: an ordinary week, Monday first and heavy. Friday walks to the front, and the rest find their place.
var VI_WAS = (function () { var o = [3, 4, 5, 6, 0, 1, 2], h = [396, 214, 146, 120, 100, 84, 58], v = [48, 34, 24, 18, 14, 11, 7], c = ["#1D1C1B", "#3A3836", "#53504D", "#6A6662", "#7E7974", "#8B8781", "#98938D"], y = 84, r = []; o.forEach(function (d, i) { r[d] = { y: y, h: h[i], v: v[i], c: c[i] }; y += h[i] + 27; }); return r; })();
function viMix(a, b, t) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); return "rgb(" + [16, 8, 0].map(function (s) { var p = A >> s & 255; return Math.round(p + ((B >> s & 255) - p) * t); }).join() + ")"; }
var VI_LAST = null; // the finished sheet at the video's size, drawn once
function prepareVideo(s) { VI_LAST = document.createElement("canvas"); VI_LAST.width = 961; VI_LAST.height = 1441; drawWeek(VI_LAST.getContext("2d"), { w: 961, h: 1441.5 }, s); }
function frameWeek(ctx, f, s) {
  var k = 1322 / 1376; ctx.save(); ctx.translate((f.w - 1000 * k) / 2, 270 - 62 * k);
  var end = Math.max(0, Math.min(1, (f.t - .84) / .12));
  if (end < 1) {
    ctx.save(); ctx.scale(k, k);
    // the order they are painted in: who walks forward passes in front of the others, Friday last
    [6, 5, 4, 3, 2, 1, 0].forEach(function (i) {
      var from = i < 3 ? .1 + i * .09 : .12 + (6 - i) * .03, t = Math.max(0, Math.min(1, (f.t - from) / (i < 3 ? .5 : .56))); t = t * t * t * (t * (t * 6 - 15) + 10);
      var a = VI_WAS[i], b = VI_ROWS[i], m = function (p, q) { return p + (q - p) * t; }, h = m(a.h, b.h), v = m(a.v, b.v), p = new Path2D(); viWord(p, b.day, 62, 938, m(a.y, b.y), h, v, v * (i === 3 ? m(.84, 1) : .84), Math.max(v * .2, i === 3 ? m(9, 17) : 9));
      if (i < 3 && t > 0 && t < 1) { ctx.strokeStyle = VI.PAPER; ctx.lineWidth = 26 * Math.sin(Math.PI * t); ctx.lineJoin = "miter"; ctx.stroke(p); }
      ctx.fillStyle = viMix(a.c, b.c, t); ctx.fill(p);
    });
    var e = Math.max(0, Math.min(1, (f.t - .72) / .1)); if (e) { ctx.globalAlpha = e; viText(ctx, "WE EMBRACE THE FRIDAY.", 62, 1424, 14, 2.1, VI.INK, 0, 2); }
    ctx.restore();
  }
  if (end) { ctx.globalAlpha = end; ctx.drawImage(VI_LAST, 0, 0, 1000 * k, 1500 * k); } // the dates and the small print arrive with the finished sheet
  ctx.restore();
}

// date: the visitor's own clock at the tap. The week is the one of its most recent Friday, as the extension does.
window.viernismPiece = function (date) {
  var s = { y: date.getFullYear(), m: date.getMonth(), d: date.getDate() };
  return { artefact: "viernism", name: "Viernism", lang: "en", orientations: ["portrait"], background: VI.PAPER,
    prepare: prepareWeek, draw: function (ctx, box) { drawWeek(ctx, box, s); },
    video: { seconds: 6, prepare: async function () { prepareVideo(s); }, frame: function (ctx, f) { frameWeek(ctx, f, s); } } };
};
window.viernismPiece.parts = { viDay: viDay, viDate: viDate, viFriday: viFriday, WORDS: VI_WORDS }; // for the test
})();
