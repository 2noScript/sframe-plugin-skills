#!/usr/bin/env node
/**
 * qa-audio-check.mjs
 *
 * Reusable pre-render audio QA check for SFrame Comps.
 * Verifies:
 *   1. All <audio src="..."> WAVs referenced in index.html exist on disk.
 *   2. Every WAV in audio/ is valid PCM/IEEE-float, non-empty, and non-clipping.
 *   3. Peak (dBFS) and RMS (dBFS) levels for voice, bgm, and sfx tracks.
 *   4. BGM is ducked 14–20 dB below average voice RMS; SFX is clear without clipping.
 *
 * Usage:
 *   node qa-audio-check.mjs <comp-dir> [--json] [--index <path>] [--audio-dir <path>]
 */

import fs from "node:fs";
import path from "node:path";

const THRESHOLDS = {
  clipDbfs: -0.1,
  voiceRmsMinDbfs: -24.0,
  voiceRmsMaxDbfs: -10.0,
  bgmDuckMinDb: 14.0,
  bgmDuckMaxDb: 20.0,
  sfxPeakMinDbfs: -18.0,
};

function parseArgs(argv) {
  const opts = { compDir: ".", json: false, indexPath: null, audioDir: null };
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") {
      opts.json = true;
    } else if (arg === "--index" && argv[i + 1]) {
      opts.indexPath = argv[++i];
    } else if (arg === "--audio-dir" && argv[i + 1]) {
      opts.audioDir = argv[++i];
    } else if (!arg.startsWith("-")) {
      opts.compDir = arg;
    }
  }
  opts.compDir = path.resolve(opts.compDir);
  opts.indexPath = opts.indexPath
    ? path.resolve(opts.indexPath)
    : path.join(opts.compDir, "index.html");
  opts.audioDir = opts.audioDir
    ? path.resolve(opts.audioDir)
    : path.join(opts.compDir, "audio");
  return opts;
}

function toDbfs(linear) {
  if (!Number.isFinite(linear) || linear <= 0) return -120.0;
  return Number((20 * Math.log10(linear)).toFixed(2));
}

function classifyTrack(filename) {
  const base = path.basename(filename).toLowerCase();
  if (/^(line|voice|dialogue|narration|vo)[-_.]/.test(base)) return "voice";
  if (/^(bgm|music|bed|score)/.test(base)) return "bgm";
  if (/^sfx[-_.]/.test(base)) return "sfx";
  return "other";
}

function extractHtmlAudioSources(indexPath) {
  if (!fs.existsSync(indexPath)) return [];
  const html = fs.readFileSync(indexPath, "utf8");
  const sources = [];
  const audioTagRe = /<audio\b[^>]*>/gi;
  const srcRe = /\bsrc\s*=\s*["']([^"']+)["']/i;
  let match;
  while ((match = audioTagRe.exec(html)) !== null) {
    const srcMatch = srcRe.exec(match[0]);
    if (srcMatch && srcMatch[1]) {
      sources.push(srcMatch[1]);
    }
  }
  return sources;
}

function readSample(buf, offset, bitsPerSample, audioFormat) {
  if (audioFormat === 3 && bitsPerSample === 32) {
    return Math.max(-1, Math.min(1, buf.readFloatLE(offset)));
  }
  if (audioFormat === 1 && bitsPerSample === 16) {
    return buf.readInt16LE(offset) / 32768;
  }
  if (audioFormat === 1 && bitsPerSample === 24) {
    const b0 = buf[offset];
    const b1 = buf[offset + 1];
    const b2 = buf[offset + 2];
    let val = b0 | (b1 << 8) | (b2 << 16);
    if (val & 0x800000) val |= ~0xffffff;
    return val / 8388608;
  }
  if (audioFormat === 1 && bitsPerSample === 32) {
    return buf.readInt32LE(offset) / 2147483648;
  }
  if (audioFormat === 1 && bitsPerSample === 8) {
    return (buf.readUInt8(offset) - 128) / 128;
  }
  throw new Error(`Unsupported WAV format=${audioFormat} bits=${bitsPerSample}`);
}

function analyzeWav(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 44) {
    throw new Error("File too small to be a valid WAV");
  }
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WAVE") {
    throw new Error("Missing RIFF/WAVE header");
  }

  let fmt = null;
  let dataOffset = -1;
  let dataSize = 0;
  let offset = 12;

  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString("ascii", offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    const bodyStart = offset + 8;

    if (chunkId === "fmt " && bodyStart + 16 <= buf.length) {
      fmt = {
        audioFormat: buf.readUInt16LE(bodyStart),
        channels: buf.readUInt16LE(bodyStart + 2),
        sampleRate: buf.readUInt32LE(bodyStart + 4),
        bitsPerSample: buf.readUInt16LE(bodyStart + 14),
      };
    } else if (chunkId === "data") {
      dataOffset = bodyStart;
      dataSize = Math.min(chunkSize, buf.length - bodyStart);
      break;
    }

    offset = bodyStart + chunkSize + (chunkSize % 2);
  }

  if (!fmt) throw new Error("Missing fmt chunk");
  if (dataOffset < 0 || dataSize <= 0) throw new Error("Missing or empty data chunk");

  const bytesPerSample = fmt.bitsPerSample / 8;
  const frameBytes = bytesPerSample * fmt.channels;
  if (!Number.isInteger(bytesPerSample) || frameBytes <= 0) {
    throw new Error(`Invalid WAV frame size (bits=${fmt.bitsPerSample}, ch=${fmt.channels})`);
  }

  const totalFrames = Math.floor(dataSize / frameBytes);
  const totalSamples = totalFrames * fmt.channels;
  let peak = 0;
  let sumSq = 0;

  for (let i = 0; i < totalSamples; i++) {
    const s = readSample(buf, dataOffset + i * bytesPerSample, fmt.bitsPerSample, fmt.audioFormat);
    const abs = Math.abs(s);
    if (abs > peak) peak = abs;
    sumSq += s * s;
  }

  const rms = totalSamples > 0 ? Math.sqrt(sumSq / totalSamples) : 0;
  const durationS = fmt.sampleRate > 0 ? Number((totalFrames / fmt.sampleRate).toFixed(3)) : 0;

  return {
    sample_rate: fmt.sampleRate,
    channels: fmt.channels,
    bits_per_sample: fmt.bitsPerSample,
    duration_s: durationS,
    peak_linear: Number(peak.toFixed(6)),
    peak_dbfs: toDbfs(peak),
    rms_linear: Number(rms.toFixed(6)),
    rms_dbfs: toDbfs(rms),
    clipped: toDbfs(peak) >= THRESHOLDS.clipDbfs,
  };
}

function main() {
  const opts = parseArgs(process.argv);
  if (!fs.existsSync(opts.compDir)) {
    console.error(`Comp directory not found: ${opts.compDir}`);
    process.exit(2);
  }

  const issues = [];
  const warnings = [];
  const htmlSources = extractHtmlAudioSources(opts.indexPath);
  const checkedPaths = new Set();
  const files = [];

  for (const src of htmlSources) {
    const resolved = path.resolve(opts.compDir, src);
    if (!fs.existsSync(resolved)) {
      issues.push({
        code: "MISSING_WAV",
        file: src,
        message: `<audio src="${src}"> referenced in index.html does not exist`,
      });
      continue;
    }
    checkedPaths.add(resolved);
  }

  if (fs.existsSync(opts.audioDir)) {
    for (const entry of fs.readdirSync(opts.audioDir).sort()) {
      if (entry.toLowerCase().endsWith(".wav")) {
        checkedPaths.add(path.join(opts.audioDir, entry));
      }
    }
  }

  for (const filePath of [...checkedPaths].sort()) {
    const rel = path.relative(opts.compDir, filePath);
    const role = classifyTrack(filePath);
    try {
      const stats = analyzeWav(filePath);
      files.push({ file: rel, role, ...stats });

      if (stats.clipped) {
        issues.push({
          code: "CLIPPING",
          file: rel,
          message: `Peak ${stats.peak_dbfs} dBFS exceeds ${THRESHOLDS.clipDbfs} dBFS`,
        });
      }
      if (role === "voice" && stats.rms_dbfs < THRESHOLDS.voiceRmsMinDbfs) {
        warnings.push({
          code: "VOICE_QUIET",
          file: rel,
          message: `Voice RMS ${stats.rms_dbfs} dBFS is below ${THRESHOLDS.voiceRmsMinDbfs} dBFS`,
        });
      }
      if (role === "sfx" && stats.peak_dbfs < THRESHOLDS.sfxPeakMinDbfs) {
        warnings.push({
          code: "SFX_QUIET",
          file: rel,
          message: `SFX peak ${stats.peak_dbfs} dBFS is below ${THRESHOLDS.sfxPeakMinDbfs} dBFS`,
        });
      }
    } catch (err) {
      issues.push({
        code: "INVALID_WAV",
        file: rel,
        message: err.message,
      });
    }
  }

  const voices = files.filter((f) => f.role === "voice");
  const bgms = files.filter((f) => f.role === "bgm");

  let voiceAvgRmsDbfs = null;
  if (voices.length > 0) {
    const avgLin = voices.reduce((acc, v) => acc + v.rms_linear, 0) / voices.length;
    voiceAvgRmsDbfs = toDbfs(avgLin);
  }

  const duckChecks = [];
  if (voiceAvgRmsDbfs !== null && bgms.length > 0) {
    for (const bgm of bgms) {
      const duckDb = Number((voiceAvgRmsDbfs - bgm.rms_dbfs).toFixed(2));
      duckChecks.push({ file: bgm.file, duck_below_voice_db: duckDb });
      if (duckDb < THRESHOLDS.bgmDuckMinDb || duckDb > THRESHOLDS.bgmDuckMaxDb) {
        issues.push({
          code: "BGM_BALANCE",
          file: bgm.file,
          message: `BGM is ${duckDb} dB below voice RMS (target ${THRESHOLDS.bgmDuckMinDb}–${THRESHOLDS.bgmDuckMaxDb} dB)`,
        });
      }
    }
  }

  const report = {
    ok: issues.length === 0,
    comp_dir: opts.compDir,
    html_audio_refs: htmlSources.length,
    wav_count: files.length,
    voice_avg_rms_dbfs: voiceAvgRmsDbfs,
    bgm_duck_checks: duckChecks,
    issues,
    warnings,
    files,
  };

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Audio QA: ${report.ok ? "PASS" : "FAIL"} (${files.length} WAVs checked)`);
    if (voiceAvgRmsDbfs !== null) {
      console.log(`  Voice avg RMS: ${voiceAvgRmsDbfs} dBFS`);
    }
    for (const d of duckChecks) {
      console.log(`  BGM duck (${d.file}): ${d.duck_below_voice_db} dB below voice`);
    }
    for (const w of warnings) {
      console.log(`  [WARN] ${w.code} ${w.file}: ${w.message}`);
    }
    for (const err of issues) {
      console.log(`  [FAIL] ${err.code} ${err.file}: ${err.message}`);
    }
  }

  process.exit(report.ok ? 0 : 1);
}

main();
