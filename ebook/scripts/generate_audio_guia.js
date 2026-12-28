const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { chapters } = require("./data/guia-frases");

const outDir = path.join(__dirname, "..", "audio", "guia-frases");
fs.mkdirSync(outDir, { recursive: true });
const tmpDir = path.join(__dirname, "..", "output", "_audio_tmp_guia");
fs.mkdirSync(tmpDir, { recursive: true });

let count = 0;
let skipped = 0;

for (const chapter of chapters) {
  chapter.phrases.forEach(([english], idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const fileName = `frase-cap${chapter.num}-${num}.mp3`;
    const mp3Path = path.join(outDir, fileName);
    if (fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 0) {
      skipped++;
      return;
    }
    const txtPath = path.join(tmpDir, `${fileName}.txt`);
    const wavPath = path.join(tmpDir, `${fileName}.wav`);
    fs.writeFileSync(txtPath, english, "utf8");
    execFileSync("espeak-ng", ["-v", "en-us", "-s", "150", "-f", txtPath, "-w", wavPath], { stdio: "ignore" });
    execFileSync("lame", ["-q", "5", "--silent", wavPath, mp3Path], { stdio: "ignore" });
    fs.unlinkSync(txtPath);
    fs.unlinkSync(wavPath);
    count++;
  });
}

console.log(`done. generated ${count}, skipped ${skipped}, total ${count + skipped}`);
