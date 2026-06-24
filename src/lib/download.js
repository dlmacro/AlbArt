import JSZip from "jszip";
import { saveAs } from "file-saver";

export function downloadBlob(blob, filename) {
  saveAs(blob, filename);
}

export async function downloadZip(entries, zipName = "tagged-audio.zip") {
  const zip = new JSZip();
  for (const { filename, blob } of entries) {
    zip.file(filename, blob);
  }
  const out = await zip.generateAsync({ type: "blob" }, () => {});
  saveAs(out, zipName);
}

// Ensure unique names inside the zip / batch downloads.
export function uniqueName(name, used) {
  let candidate = name;
  let i = 1;
  while (used.has(candidate)) {
    const dot = name.lastIndexOf(".");
    const stem = dot === -1 ? name : name.slice(0, dot);
    const ext = dot === -1 ? "" : name.slice(dot);
    candidate = `${stem} (${i})${ext}`;
    i++;
  }
  used.add(candidate);
  return candidate;
}
