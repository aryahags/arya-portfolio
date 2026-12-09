import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useExperience } from '../context/experienceContextDef'

const WORLD_COLOR = {
  hub: 0xff5733,
  origin: 0xff5733,
  code: 0x38bdf8,
  creation: 0xff5733,
  void: 0x38bdf8,
  future: 0xffb057,
  null: 0xff2d55,
  finale: 0xff5733,
}

function disposeGroup(group) {
  group.traverse((object) => {
    if (object.geometry) object.geometry.dispose()
    if (object.material) {
      const materials = Array.isArray(object.material) ? object.material : [object.material]
      materials.forEach((material) => {
        if (material.map) material.map.dispose()
        material.dispose()
      })
    }
  })
}

function makePoints(count, spread, color, size = 0.055, opacity = 0.55) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * spread[0]
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread[1]
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread[2]
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  })
  return new THREE.Points(geometry, material)
}

function makeEdges(width, height, depth, color, opacity = 0.4) {
  const geometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, depth))
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  return new THREE.LineSegments(geometry, material)
}

function makeGrid(span = 20, step = 1.6, y = -4.6, color = 0x38bdf8, opacity = 0.14) {
  const vertices = []
  const half = span / 2
  for (let x = -half; x <= half; x += step) {
    vertices.push(x, y, -half, x, y, half)
  }
  for (let z = -half; z <= half; z += step) {
    vertices.push(-half, y, z, half, y, z)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  return new THREE.LineSegments(geometry, material)
}

function addSpinner(group, mesh, x = 0.0006, y = 0.0012) {
  group.userData.spinners.push({ mesh, x, y })
}

function buildWorld(world, isMobile) {
  const color = WORLD_COLOR[world] || 0xff5733
  const group = new THREE.Group()
  group.userData.spinners = []
  group.userData.floaters = []
  const density = isMobile ? 0.45 : 1

  if (world === 'hub') {
    const shell = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(3.2, 1)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.34 }),
    )
    group.add(shell)
    addSpinner(group, shell, 0.0008, 0.0016)

    for (let i = 0; i < 3; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(4.4 + i * 1.1, 0.008, 3, 140),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28 - i * 0.06 }),
      )
      ring.rotation.x = Math.PI / 2 + i * 0.28
      ring.rotation.y = i * 0.6
      group.add(ring)
      addSpinner(group, ring, 0.0004 * (i + 1), 0.0009 * (i + 1))
    }

    group.add(makePoints(Math.round(180 * density), [20, 12, 16], color, 0.05, 0.5))
  } else if (world === 'origin') {
    const count = Math.round(46 * density)
    const mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.55, 0.55, 0.55),
      new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.42 }),
      count,
    )
    const dummy = new THREE.Object3D()
    for (let i = 0; i < count; i += 1) {
      dummy.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 12 - 2)
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      const scale = 0.4 + Math.random() * 1.5
      dummy.scale.set(scale, scale, scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
    group.add(mesh)
    addSpinner(group, mesh, 0.0002, 0.0005)

    const anchor = makeEdges(3.2, 4.2, 3.2, color, 0.5)
    anchor.rotation.y = 0.3
    group.add(anchor)
    addSpinner(group, anchor, 0.0004, 0.0008)

    group.add(makePoints(Math.round(260 * density), [22, 14, 16], color, 0.045, 0.45))
    group.add(makeGrid(22, 1.8, -4.8, color, 0.1))
  } else if (world === 'code') {
    group.add(makeGrid(22, 1.4, -4.4, color, 0.16))

    const count = Math.round(64 * density)
    const nodes = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }),
      count,
    )
    const dummy = new THREE.Object3D()
    const nodePositions = []
    for (let i = 0; i < count; i += 1) {
      const point = new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 9 - 1,
      )
      nodePositions.push(point)
      dummy.position.copy(point)
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, 0)
      dummy.updateMatrix()
      nodes.setMatrixAt(i, dummy.matrix)
    }
    nodes.instanceMatrix.needsUpdate = true
    group.add(nodes)

    const linkVertices = []
    for (let i = 0; i < nodePositions.length; i += 1) {
      const a = nodePositions[i]
      for (let j = i + 1; j < nodePositions.length; j += 1) {
        const b = nodePositions[j]
        if (a.distanceTo(b) < 2.4) {
          linkVertices.push(a.x, a.y, a.z, b.x, b.y, b.z)
        }
      }
    }
    if (linkVertices.length) {
      const linkGeometry = new THREE.BufferGeometry()
      linkGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linkVertices, 3))
      group.add(
        new THREE.LineSegments(
          linkGeometry,
          new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.16 }),
        ),
      )
    }

    const tower = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.CylinderGeometry(1.6, 2.4, 6.5, 6, 3, true)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.2 }),
    )
    group.add(tower)
    addSpinner(group, tower, 0.0006, 0.0012)
    group.add(makePoints(Math.round(220 * density), [24, 15, 16], color, 0.04, 0.4))
  } else if (world === 'creation') {
    const frames = [
      { w: 5.4, h: 3.2, z: -2.5, y: 0.4, opacity: 0.34 },
      { w: 4.2, h: 2.7, z: 0.6, y: -0.6, opacity: 0.24 },
      { w: 3.1, h: 2.2, z: 3.4, y: 1.2, opacity: 0.18 },
    ]
    frames.forEach((frame, index) => {
      const edges = makeEdges(frame.w, frame.h, 0.06, color, frame.opacity)
      edges.position.set(index === 1 ? 1.2 : -0.8, frame.y, frame.z)
      edges.rotation.y = (index - 1) * 0.18
      group.add(edges)
      addSpinner(group, edges, 0.0002, 0.0004 * (index + 1))
    })

    const monolith = makeEdges(1.6, 4.4, 1.6, color, 0.5)
    monolith.position.set(-3.4, 0, -1)
    group.add(monolith)
    addSpinner(group, monolith, 0.0003, 0.0007)
    group.add(makePoints(Math.round(200 * density), [20, 13, 15], color, 0.045, 0.4))
  } else if (world === 'void') {
    group.add(makePoints(Math.round(300 * density), [26, 16, 20], color, 0.04, 0.35))
    const shell = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(4.6, 0)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.12 }),
    )
    group.add(shell)
    addSpinner(group, shell, 0.0004, 0.0007)
    group.add(makeGrid(30, 2.2, -5.2, color, 0.07))
  } else if (world === 'future') {
    for (let i = 0; i < 5; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.6 + i * 1.15, 0.012, 3, 120),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.3 - i * 0.045 }),
      )
      ring.rotation.x = 1.15 + i * 0.09
      ring.rotation.y = i * 0.4
      group.add(ring)
      addSpinner(group, ring, 0.0003 * (i + 1), 0.0006 * (i + 1))
    }

    const beams = []
    for (let i = 0; i < 9; i += 1) {
      const angle = (i / 9) * Math.PI * 2
      const radius = 6.4
      beams.push(Math.cos(angle) * radius, -5, Math.sin(angle) * radius)
      beams.push(Math.cos(angle) * radius, 5, Math.sin(angle) * radius)
    }
    const beamGeometry = new THREE.BufferGeometry()
    beamGeometry.setAttribute('position', new THREE.Float32BufferAttribute(beams, 3))
    group.add(
      new THREE.LineSegments(
        beamGeometry,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.14 }),
      ),
    )
    group.add(makePoints(Math.round(200 * density), [24, 14, 16], color, 0.045, 0.4))
  } else if (world === 'null') {
    const knot = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(2.4, 0.55, 110, 10)),
      new THREE.LineBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0.42 }),
    )
    group.add(knot)
    addSpinner(group, knot, 0.0016, 0.0022)

    const ghost = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(2.55, 0.5, 80, 8)),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18 }),
    )
    ghost.rotation.z = 0.6
    group.add(ghost)
    addSpinner(group, ghost, -0.0011, 0.0014)

    for (let i = 0; i < 4; i += 1) {
      const shard = makeEdges(1.2 + Math.random() * 2.4, 0.08, 1.2, i % 2 ? 0x38bdf8 : 0xff2d55, 0.3)
      shard.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 8)
      group.add(shard)
      group.userData.floaters.push({
        mesh: shard,
        baseY: shard.position.y,
        phase: Math.random() * 6,
        amp: 0.5,
        speed: 0.4 + Math.random(),
      })
    }
    group.add(makePoints(Math.round(240 * density), [20, 14, 18], 0xff2d55, 0.05, 0.4))
  } else {
    // finale
    const monolith = makeEdges(2.4, 5.2, 2.4, color, 0.45)
    group.add(monolith)
    addSpinner(group, monolith, 0.0003, 0.0006)
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(4.8, 0.01, 3, 160),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.3 }),
    )
    halo.rotation.x = Math.PI / 2.2
    group.add(halo)
    addSpinner(group, halo, 0.0002, 0.0005)
    group.add(makePoints(Math.round(260 * density), [24, 14, 18], color, 0.05, 0.45))
  }

  return group
}

function hasWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

export function WorldStage({ world = 'hub' }) {
  const mountRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const groupRef = useRef(null)
  const worldRef = useRef(world)
  const warpRef = useRef(0)
  const dirtyRef = useRef(true)
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const { effectiveMotion } = useExperience()
  const motionRef = useRef(effectiveMotion)
  const [fallback] = useState(() => !hasWebGL())

  useEffect(() => {
    motionRef.current = effectiveMotion
    dirtyRef.current = true
  }, [effectiveMotion])

  useEffect(() => {
    if (fallback) return undefined
    const container = mountRef.current
    if (!container) return undefined

    const mobile = window.innerWidth < 768
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !mobile,
      powerPreference: 'high-performance',
    })

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.6))
    renderer.setClearAlpha(0)
    renderer.domElement.className = 'block h-full w-full'

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050507, 0.038)
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 70)
    camera.position.set(0, 0, 14)

    const initialGroup = buildWorld(worldRef.current, mobile)
    scene.add(initialGroup)

    container.appendChild(renderer.domElement)
    sceneRef.current = scene
    cameraRef.current = camera
    rendererRef.current = renderer
    groupRef.current = initialGroup

    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      dirtyRef.current = true
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(container)

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect()
      pointerRef.current.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointerRef.current.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onVisibility = () => {
      dirtyRef.current = true
    }
    document.addEventListener('visibilitychange', onVisibility)

    let frameId = 0
    let start = performance.now()
    const loop = (now) => {
      frameId = requestAnimationFrame(loop)
      if (document.hidden) return
      const motion = motionRef.current
      const t = (now - start) * 0.001
      if (motion === 'off') {
        if (dirtyRef.current) {
          renderer.render(scene, camera)
          dirtyRef.current = false
        }
        return
      }

      const speed = motion === 'reduced' ? 0.35 : 1
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.045
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.045
      warpRef.current *= 0.92
      camera.position.x = pointerRef.current.x * 1.25 * speed
      camera.position.y = -pointerRef.current.y * 0.85 * speed
      camera.position.z = 14 - warpRef.current * 4.5
      camera.lookAt(0, 0, 0)

      const group = groupRef.current
      if (group) {
        group.userData.spinners?.forEach((spinner) => {
          spinner.mesh.rotation.x += (spinner.x || 0) * speed
          spinner.mesh.rotation.y += (spinner.y || 0) * speed
        })
        group.userData.floaters?.forEach((floater) => {
          floater.mesh.position.y =
            floater.baseY + Math.sin(t * floater.speed + floater.phase) * floater.amp
        })
      }

      renderer.render(scene, camera)
    }
    frameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
      if (groupRef.current) {
        scene.remove(groupRef.current)
        disposeGroup(groupRef.current)
        groupRef.current = null
      }
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
      sceneRef.current = null
      cameraRef.current = null
      rendererRef.current = null
    }
  }, [fallback])

  useEffect(() => {
    worldRef.current = world
    const scene = sceneRef.current
    if (!scene) return
    if (groupRef.current) {
      scene.remove(groupRef.current)
      disposeGroup(groupRef.current)
    }
    const group = buildWorld(world, window.innerWidth < 768)
    scene.add(group)
    groupRef.current = group
    warpRef.current = 1
    dirtyRef.current = true
  }, [world])

  if (fallback) {
    return (
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,87,51,0.16),transparent_58%)]" />
        <div className="absolute inset-0 swiss-grid-dark opacity-40" />
      </div>
    )
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  )
}
