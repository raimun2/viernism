// The piece's dates and words. Run: node --test test/*.test.js
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const window = {};
vm.runInNewContext(read("public/takehome-piece.js"), { window });
const { viDay, viDate, viFriday, WORDS } = window.viernismPiece.parts;

test("every day from 1999 to 2101 falls in the week of its most recent Friday", () => {
  for (let y = 1999; y <= 2101; y++) for (let m = 0; m < 12; m++) {
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0, days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
    assert.equal(viDay(y, m + 1, 1) - viDay(y, m, 1), days);
    for (let d = 1; d <= days; d++) {
      const back = (new Date(Date.UTC(y, m, d)).getUTCDay() + 2) % 7, friday = viDate(viFriday(viDay(y, m, d))), real = new Date(Date.UTC(y, m, d - back)); // back: as in content.js
      assert.deepEqual([friday.y, friday.m, friday.d], [real.getUTCFullYear(), real.getUTCMonth(), real.getUTCDate()]);
    }
  }
});
test("the small print is the manifesto of the page, word for word", () => {
  const page = read("public/index.html"), text = page.match(/<section>\s*([\s\S]*?)<p class="takehome">/)[1].replace(/<[^>]+>/g, " ");
  const lede = page.match(/class="lede">([^<]*)</)[1], flat = (t) => t.replace(/\s+/g, " ").trim().toUpperCase();
  assert.equal(flat(WORDS), flat(lede + " " + text));
});
