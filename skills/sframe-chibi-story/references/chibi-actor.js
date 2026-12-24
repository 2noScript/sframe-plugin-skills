import * as THREE from "three"

// Cross sections run from chin to crown. Radii and forward offsets are in actor units.
function sculptHead(sections) {
  if (!Array.isArray(sections) || sections.length < 4) throw Error("Supply chin, jaw, cheeks and crown sections")
  const vertices = [], indices = []
  const sides = 40
  let lastHeight = -Infinity
  for (const row of sections) {
    if (!Array.isArray(row) || row.length !== 4 || !row.every(Number.isFinite)) throw Error("Expected [y, radiusX, radiusZ, centerZ]")
    const [y, rx, rz, z] = row
    if (y <= lastHeight || rx <= 0 || rz <= 0) throw Error("Head sections need ascending heights and positive radii")
    lastHeight = y
    const start = vertices.length / 3
    for (let i = 0; i < sides; i++) {
      const angle = i * 2 * Math.PI / sides
      vertices.push(rx * Math.sin(angle), y, z + rz * Math.cos(angle))
      if (start) {
        const a = start + i, b = start + (i + 1) % sides
        indices.push(a - sides, b - sides, a, a, b - sides, b)
      }
    }
  }
  const top = vertices.length / 3 - sides
  for (let i = 1; i < sides - 1; i++) {
    indices.push(0, i + 1, i, top, top + i, top + i + 1)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function createChibiCamera({ mode, aspect, height, distance }) {
  if (![aspect, height, distance].every(n => Number.isFinite(n) && n > 0)) throw Error("Invalid Chibi framing")
  const half = height / 2
  const width = half * aspect
  let camera
  if (mode === "2.5d") camera = new THREE.OrthographicCamera(-width, width, half, -half, 0.01, 100)
  else if (mode === "3d") camera = new THREE.PerspectiveCamera(THREE.MathUtils.radToDeg(2 * Math.atan(half / distance)), aspect, 0.01, 100)
  else throw Error("Expected 2.5d or 3d")
  camera.position.set(0, half, distance)
  return camera
}

// The Comp supplies its own face sculpt, hair, wardrobe and landmarks.
export function createChibiActor({ id, sections, palette, dress }) {
  if (!id || typeof dress !== "function") throw Error("Expected actor id and dress callback")
  const headGeometry = sculptHead(sections)
  const sphere = new THREE.SphereGeometry(1, 24, 16)
  const materials = new Map()
  const parts = new Map()
  const root = new THREE.Group()
  root.name = id
  function attach(parent, name, part, position) {
    if (parts.has(name)) throw Error("Duplicate actor part " + name)
    part.name = id + "." + name
    part.position.set(...position)
    parent.add(part)
    parts.set(name, part)
    return part
  }
  function joint(parent, name, position) {
    return attach(parent, name, new THREE.Group(), position)
  }
  function mesh(parent, name, geometry, position, color) {
    if (color == null) throw Error("Missing color for " + name)
    if (!materials.has(color)) materials.set(color, new THREE.MeshToonMaterial({ color }))
    const part = attach(parent, name, new THREE.Mesh(geometry, materials.get(color)), position)
    part.castShadow = part.receiveShadow = true
    return part
  }
  function oval(parent, name, position, radii, color) {
    const part = mesh(parent, name, sphere, position, color)
    part.scale.set(...radii)
    return part
  }
  function dispose() {
    root.removeFromParent()
    sphere.dispose()
    headGeometry.dispose()
    for (const material of materials.values()) material.dispose()
    root.clear()
    parts.clear()
    materials.clear()
  }
  try {
    const hips = joint(root, "hips", [0, 0.48, 0])
    const spine = joint(hips, "spine", [0, 0.08, 0])
    oval(spine, "torso", [0, 0.15, 0], [0.225, 0.28, 0.16], palette.coat)
    const neck = joint(spine, "neck", [0, 0.38, 0])
    const head = joint(neck, "head", [0, 0.32, 0])
    mesh(head, "face", headGeometry, [0, 0, 0], palette.skin)
    for (const [side, sign] of [["left", 1], ["right", -1]]) {
      const shoulder = joint(spine, side + "Shoulder", [sign * 0.21, 0.28, 0])
      oval(shoulder, side + "Sleeve", [0, -0.09, 0], [0.072, 0.13, 0.075], palette.coat)
      const elbow = joint(shoulder, side + "Elbow", [0, -0.18, 0])
      oval(elbow, side + "Forearm", [0, -0.075, 0], [0.052, 0.11, 0.052], palette.skin)
      const wrist = joint(elbow, side + "Wrist", [0, -0.17, 0])
      oval(wrist, side + "Hand", [0, -0.025, 0], [0.057, 0.069, 0.05], palette.skin)
      const hip = joint(hips, side + "Hip", [sign * 0.097, 0, 0])
      oval(hip, side + "Thigh", [0, -0.09, 0], [0.09, 0.14, 0.095], palette.pants)
      const knee = joint(hip, side + "Knee", [0, -0.2, 0])
      oval(knee, side + "Shin", [0, -0.1, 0], [0.072, 0.135, 0.078], palette.pants)
      const ankle = joint(knee, side + "Ankle", [0, -0.21, 0])
      oval(ankle, side + "Shoe", [0, 0, 0.033], [0.082, 0.07, 0.13], palette.shoes)
    }
    dress({ head, spine, parts, joint, oval })
    const rest = Array.from(parts.values(), part => [part, part.position.clone(), part.quaternion.clone(), part.scale.clone()])
    function pose(sample) {
      for (const [part, position, rotation, scale] of rest) {
        part.position.copy(position)
        part.quaternion.copy(rotation)
        part.scale.copy(scale)
      }
      sample(parts)
      root.updateWorldMatrix(true, true)
    }
    return { root, parts, pose, dispose }
  } catch (error) {
    dispose()
    throw error
  }
}
