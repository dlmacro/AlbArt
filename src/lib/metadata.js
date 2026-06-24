import { parseBlob } from "music-metadata";
import { ID3Writer } from "browser-id3-writer";

/**
 * Read existing tags from an audio file using music-metadata.
 * Works for many formats (mp3, flac, m4a, ogg...) for *reading*.
 * Returns a normalized object of common fields + cover art data URL.
 */
export async function readTags(file) {
  const empty = {
    title: "",
    artist: "",
    album: "",
    albumArtist: "",
    year: "",
    genre: "",
    track: "",
    trackTotal: "",
    disc: "",
    composer: "",
    comment: "",
    cover: null, // { dataUrl, mime, u8 }
    durationSec: null,
    bitrate: null,
    format: null,
  };

  try {
    const { common, format } = await parseBlob(file, { duration: false });

    let cover = null;
    const pic = common.picture && common.picture[0];
    if (pic && pic.data) {
      const u8 = pic.data instanceof Uint8Array ? pic.data : new Uint8Array(pic.data);
      cover = {
        u8,
        mime: pic.format || "image/jpeg",
        dataUrl: u8ToDataUrl(u8, pic.format || "image/jpeg"),
      };
    }

    return {
      ...empty,
      title: common.title || "",
      artist: common.artist || (common.artists ? common.artists.join(", ") : ""),
      album: common.album || "",
      albumArtist: common.albumartist || "",
      year: common.year ? String(common.year) : "",
      genre: common.genre ? common.genre.join(", ") : "",
      track: common.track && common.track.no != null ? String(common.track.no) : "",
      trackTotal: common.track && common.track.of != null ? String(common.track.of) : "",
      disc: common.disk && common.disk.no != null ? String(common.disk.no) : "",
      composer: common.composer ? common.composer.join(", ") : "",
      comment: common.comment
        ? (Array.isArray(common.comment)
            ? common.comment.map((c) => (typeof c === "string" ? c : c.text)).join(" ")
            : String(common.comment))
        : "",
      cover,
      durationSec: format.duration || null,
      bitrate: format.bitrate ? Math.round(format.bitrate / 1000) : null,
      format: format.container || (format.codec ? format.codec : null),
    };
  } catch (err) {
    console.warn("readTags failed for", file.name, err);
    return { ...empty, _readError: true };
  }
}

/**
 * Write ID3v2 tags (and cover art) to an MP3 file in the browser.
 * browser-id3-writer only supports MP3. Returns a Blob.
 *
 * @param {ArrayBuffer} arrayBuffer raw mp3 bytes
 * @param {object} tags normalized field object
 * @param {Uint8Array|null} coverU8 raw image bytes for APIC (or null to keep none)
 */
export function writeMp3Tags(arrayBuffer, tags, coverU8) {
  const writer = new ID3Writer(arrayBuffer);

  const setIf = (frame, value) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      writer.setFrame(frame, value);
    }
  };

  const splitList = (v) =>
    String(v)
      .split(/[,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);

  if (tags.title?.trim()) setIf("TIT2", tags.title.trim());
  if (tags.artist?.trim()) writer.setFrame("TPE1", splitList(tags.artist));
  if (tags.album?.trim()) setIf("TALB", tags.album.trim());
  if (tags.albumArtist?.trim()) setIf("TPE2", tags.albumArtist.trim());
  if (tags.year?.trim()) setIf("TYER", tags.year.trim());
  if (tags.genre?.trim()) setIf("TCON", splitList(tags.genre));
  if (tags.composer?.trim()) writer.setFrame("TCOM", splitList(tags.composer));

  // Track / disc support optional totals "n/total"
  const trk = buildNumberPair(tags.track, tags.trackTotal);
  if (trk) setIf("TRCK", trk);
  if (tags.disc?.trim()) setIf("TPOS", tags.disc.trim());

  if (tags.comment?.trim()) {
    writer.setFrame("COMM", {
      description: "",
      text: tags.comment.trim(),
      language: "eng",
    });
  }

  if (coverU8 && coverU8.length) {
    writer.setFrame("APIC", {
      type: 3, // front cover
      data: coverU8,
      description: "Cover",
    });
  }

  writer.addTag();
  return writer.getBlob();
}

function buildNumberPair(no, total) {
  const n = no != null && String(no).trim() !== "" ? String(no).trim() : null;
  const t = total != null && String(total).trim() !== "" ? String(total).trim() : null;
  if (n && t) return `${n}/${t}`;
  if (n) return n;
  return null;
}

export function u8ToDataUrl(u8, mime) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < u8.length; i += chunk) {
    binary += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

export async function fileToU8(file) {
  const buf = await file.arrayBuffer();
  return new Uint8Array(buf);
}

export function isMp3(file) {
  return /\.mp3$/i.test(file.name) || file.type === "audio/mpeg";
}

export function formatDuration(sec) {
  if (sec == null || Number.isNaN(sec)) return "—";
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatBytes(bytes) {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(n >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
}
