import * as THREE from "three"

// Small filled vector marks on the front of a section-based Chibi head.
export function createFaceInk({shape, sections, color, offset}) {
  if (!Array.isArray(sections) || sections.length < 2 || color == null ||
      !Number.isFinite(offset) || offset <= 0) throw new Error("Invalid face ink parameters")
  const geometry = new THREE.ShapeGeometry(shape, 24)
  const positions = geometry.getAttribute("position")
  try {
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i), y = positions.getY(i)
      const upper = sections.findIndex((row, index) => index > 0 && row[0] >= y)
      if (upper < 1 || y < sections[0][0]) throw new RangeError("Ink outside head height")
      const a = sections[upper - 1], b = sections[upper]
      const t = (y - a[0]) / (b[0] - a[0])
      const sample = index => THREE.MathUtils.lerp(a[index], b[index], t)
      const rx = sample(1), rz = sample(2), center = sample(3)
      if (!(rx > Math.abs(x) && rz > 0 && Number.isFinite(center))) throw new RangeError("Ink outside face surface")
      positions.setZ(i, center + rz * Math.sqrt(1 - (x / rx) ** 2) + offset)
    }
    geometry.computeVertexNormals()
    return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({color}))
  } catch (error) {
    geometry.dispose()
    throw error
  }
}
