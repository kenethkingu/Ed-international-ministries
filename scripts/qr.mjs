import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import QRCode from "qrcode";

const OPTIONS = {
  type: "svg",
  errorCorrectionLevel: "H",
  margin: 2,
  color: { dark: "#000000", light: "#ffffff" },
};

export async function writeQrFiles(targets, outDir) {
  await mkdir(outDir, { recursive: true });
  await Promise.all(
    targets.map(async ({ id, url }) => {
      const svg = await QRCode.toString(url, OPTIONS);
      await writeFile(path.join(outDir, `${id}.svg`), svg);
    }),
  );
}
