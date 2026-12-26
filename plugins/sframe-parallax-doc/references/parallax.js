// All cues use absolute source ticks. Sample each placement independently.
function progress(tick, start, end) {
  if (![tick, start, end].every(Number.isSafeInteger) || end <= start) {
    throw new RangeError("Expected integer ticks and a positive cue duration")
  }
  return Math.min(1, Math.max(0, (tick - start) / (end - start)))
}

export function sampleMove(tick, {start, end, from, to}) {
  const u = progress(tick, start, end)
  if (![from.x, from.y, from.zoom, to.x, to.y, to.zoom].every(Number.isFinite)
      || from.zoom <= 0 || to.zoom <= 0) throw new RangeError("Invalid camera pose")
  const weight = (1 - Math.cos(Math.PI * u)) / 2
  return {
    x: from.x + (to.x - from.x) * weight,
    y: from.y + (to.y - from.y) * weight,
    zoom: from.zoom * (to.zoom / from.zoom) ** weight
  }
}

export function placePlate({x, y, zoom}, depth) {
  if (!Number.isFinite(depth) || depth < 0) throw new RangeError("Invalid plate depth")
  return {x: -x * depth, y: -y * depth, scale: zoom ** depth}
}

export function samplePass(tick, {start, end, direction, bleed}) {
  if (!["left", "right"].includes(direction) || !Number.isFinite(bleed) || bleed < 0) {
    throw new RangeError("Supply a travel direction and normalized bleed")
  }
  const p = progress(tick, start, end)
  const edge = (1 + 2 * bleed) * (1 - Math.cos(Math.PI * p)) / 2 - bleed
  const seam = direction === "left" ? 1 - edge : edge
  const limit = Math.min(1, Math.max(0, seam))
  return direction === "left" ? {seam, left: limit, right: 1} : {seam, left: 0, right: limit}
}

export function compileLine(words, accentIndex, locale) {
  if (!Array.isArray(words) || !Number.isInteger(accentIndex) ||
      accentIndex < 0 || accentIndex >= words.length) throw new RangeError("Choose one accent word")
  let segmenter
  const cues = words.map(({text, start, end, graphemes}, index) => {
    progress(start, start, end)
    if (typeof text !== "string" || !text.trim() || (index && start < words[index - 1].end)) {
      throw new Error("Expected ordered non-overlapping word cues")
    }
    if (graphemes !== undefined) {
      if (!Array.isArray(graphemes) || graphemes.some(g => typeof g !== "string" || !g) ||
          graphemes.join("") !== text) throw new Error("Invalid precomputed graphemes")
      return {start, end, glyphs: graphemes.slice()}
    }
    if (!segmenter) segmenter = new Intl.Segmenter(locale, {granularity: "grapheme"})
    return {start, end, glyphs: Array.from(segmenter.segment(text), item => item.segment)}
  })
  return tick => cues.map(({start, end, glyphs}, index) => {
    const u = progress(tick, start, end)
    const count = tick < start ? 0 : Math.min(glyphs.length, 1 + Math.floor(u * glyphs.length))
    return {text: glyphs.slice(0, count).join(""), accent: index === accentIndex}
  })
}
