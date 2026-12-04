// Google Fonts now sometimes answers with file URLs like fonts.gstatic.com/l/font?kit=...
// that have no file extension. next/font 15.5 reads the extension with a regex and crashes
// ("Cannot read properties of null (reading '1')"), which failed Vercel builds at random.
// Next 16 fixed this; until the library moves to 16, default those files to woff2.
const fs = require("fs");
const path = require("path");
let file;
try { file = require.resolve("next/dist/compiled/@next/font/dist/google/loader.js"); } catch { process.exit(0); }
const src = fs.readFileSync(file, "utf8");
const bad = "/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1]";
const good = "(/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl) || [0, \"woff2\"])[1]";
if (src.includes(bad)) { fs.writeFileSync(file, src.replace(bad, good)); console.log("patched next/font google loader"); }
