import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useExperience } from '../context/experienceContextDef'
import { soundEngine } from '../utils/soundEngine'

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export function Hero3DScene({ materialMode = 'studio' }) {
  const mountRef = useRef(null)
  const { isDark, unknownMode, effectiveMotion } = useExperience()
  const [webglReady] = useState(() =>
    typeof window !== 'undefined' ? canUseWebGL() : false,
  )

  const stateRef = useRef({
    materialMode,
    isDark,
    unknownMode,
    effectiveMotion,
  })
  const pulseRef = useRef(0)

  useEffect(() => {
    stateRef.current = { materialMode, isDark, unknownMode, effectiveMotion }
  }, [materialMode, isDark, unknownMode, effectiveMotion])

  useEffect(() => {
    if (!webglReady) return
    const container = mountRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const isMobile = window.innerWidth < 768
    const width = container.clientWidth || 720
    const height = container.clientHeight || 680

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0, 0.1, 8.3)

    // Key + Pointer-reactive Accent + Rim Lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5)
    keyLight.position.set(5, 7, 6)
    scene.add(keyLight)

    const accentLight = new THREE.PointLight(0xff5733, 6.5, 18)
    accentLight.position.set(-3.5, 2.2, 3.5)
    scene.add(accentLight)

    const rimLight = new THREE.PointLight(0xffffff, 3.8, 16)
    rimLight.position.set(3.5, -2.5, -2.5)
    scene.add(rimLight)

    // Root Assembly
    const sculpture = new THREE.Group()
    scene.add(sculpture)

    // 1. Primary Sculptural Twisted Knot (Signature ARYA® Digital Form)
    const knotGeo = new THREE.TorusKnotGeometry(
      1.2,
      0.33,
      isMobile ? 128 : 210,
      isMobile ? 24 : 38,
      2,
      3,
    )
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x101010,
      metalness: 0.85,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.4,
      iridescenceIOR: 1.35,
    })
    const knotMesh = new THREE.Mesh(knotGeo, knotMat)
    sculpture.add(knotMesh)

    // 2. Inner Frosted Architectural Core
    const glassGeo = new THREE.OctahedronGeometry(0.95, 0)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.08,
      roughness: 0.08,
      transmission: 0.78,
      thickness: 1.2,
      ior: 1.45,
      transparent: true,
      opacity: 0.92,
    })
    const glassMesh = new THREE.Mesh(glassGeo, glassMat)
    sculpture.add(glassMesh)

    // 3. Anodized Swiss Vermilion Gyroscope Ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.036, 20, isMobile ? 90 : 140)
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0xff5733,
      metalness: 0.65,
      roughness: 0.2,
      clearcoat: 0.9,
      emissive: 0xff5733,
      emissiveIntensity: 0.2,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    ringMesh.rotation.x = Math.PI * 0.38
    ringMesh.rotation.y = -Math.PI * 0.14
    sculpture.add(ringMesh)

    // 4. Precision Brushed Outer Orbital Ring
    const chromeRingGeo = new THREE.TorusGeometry(2.42, 0.015, 16, isMobile ? 90 : 140)
    const chromeRingMat = new THREE.MeshStandardMaterial({
      color: 0x171717,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.38,
    })
    const chromeRingMesh = new THREE.Mesh(chromeRingGeo, chromeRingMat)
    chromeRingMesh.rotation.x = -Math.PI * 0.3
    chromeRingMesh.rotation.z = Math.PI * 0.2
    sculpture.add(chromeRingMesh)

    // 5. Pulse Shockwave Ring (expands on click)
    const pulseGeo = new THREE.TorusGeometry(1.5, 0.02, 12, 80)
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xff5c35,
      transparent: true,
      opacity: 0,
    })
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
    sculpture.add(pulseMesh)

    // 6. Floating Glass Monolith Satellites
    const plateGeo = new THREE.BoxGeometry(0.46, 0.68, 0.04)
    const plateMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8f8f6,
      metalness: 0.1,
      roughness: 0.12,
      clearcoat: 1,
      transparent: true,
      opacity: 0.85,
    })
    const plateEdgesGeo = new THREE.EdgesGeometry(plateGeo)
    const plateEdgesMat = new THREE.LineBasicMaterial({
      color: 0x171717,
      transparent: true,
      opacity: 0.28,
    })

    const satellites = [
      { pos: [2.15, 0.85, 0.45], rot: [0.2, -0.4, 0.15] },
      { pos: [-2.1, -0.75, 0.6], rot: [-0.25, 0.45, -0.1] },
    ].map((cfg) => {
      const group = new THREE.Group()
      const mesh = new THREE.Mesh(plateGeo, plateMat)
      const edges = new THREE.LineSegments(plateEdgesGeo, plateEdgesMat)
      group.add(mesh, edges)
      group.position.set(...cfg.pos)
      group.rotation.set(...cfg.rot)
      sculpture.add(group)
      return { group, baseY: cfg.pos[1] }
    })

    // 7. Floating Orbiting Spheres
    const orbGeo = new THREE.SphereGeometry(0.095, 20, 20)
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: 0xff5c35,
      metalness: 0.4,
      roughness: 0.15,
      clearcoat: 1,
    })
    const orb1 = new THREE.Mesh(orbGeo, orbMat)
    const orb2 = new THREE.Mesh(orbGeo, knotMat)
    sculpture.add(orb1, orb2)

    // 8. Spatial Dust Particles
    const particleCount = isMobile ? 45 : 95
    const particlePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8.5
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6.5
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5.0
    }
    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0x171717,
      size: 0.032,
      transparent: true,
      opacity: 0.28,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    // Interactive Drag + Scroll + Pointer Tilt + Click Pulse
    let isDragging = false
    let downX = 0
    let downY = 0
    let prevX = 0
    let prevY = 0
    let targetRotX = 0.18
    let targetRotY = -0.32
    let pointerX = 0
    let pointerY = 0
    let frameId = 0

    const dom = renderer.domElement
    const onPointerDown = (e) => {
      isDragging = true
      downX = e.clientX
      downY = e.clientY
      prevX = e.clientX
      prevY = e.clientY
    }
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.38
      if (!isDragging) return
      targetRotY += (e.clientX - prevX) * 0.0085
      targetRotX += (e.clientY - prevY) * 0.0085
      prevX = e.clientX
      prevY = e.clientY
    }
    const onPointerUp = (e) => {
      if (isDragging && Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        pulseRef.current = 1
        targetRotY += 0.45
        soundEngine.click()
      }
      isDragging = false
    }

    dom.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (w > 0 && h > 0) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      if (document.hidden) return

      const t = clock.getElapsedTime()
      const { materialMode: mode, isDark: dark, unknownMode: unknown, effectiveMotion: motion } =
        stateRef.current

      const motionFactor = motion === 'off' ? 0 : motion === 'reduced' ? 0.35 : 1

      // Adapt material & lighting to theme + mode + Unknown Mode
      if (unknown) {
        knotMat.wireframe = true
        knotMat.color.setHex(0x38bdf8)
        knotMat.metalness = 0.4
        knotMat.roughness = 0.15
        accentLight.color.setHex(0x38bdf8)
        ringMat.color.setHex(0xff5c35)
        chromeRingMat.color.setHex(0x38bdf8)
        particlesMat.color.setHex(0x38bdf8)
        plateEdgesMat.color.setHex(0x38bdf8)
      } else {
        accentLight.color.setHex(0xff5733)
        ringMat.color.setHex(0xff5733)
        chromeRingMat.color.setHex(dark ? 0xf3f1ec : 0x101010)
        particlesMat.color.setHex(dark ? 0xf3f1ec : 0x101010)
        plateEdgesMat.color.setHex(dark ? 0xf3f1ec : 0x101010)

        if (mode === 'wire') {
          knotMat.wireframe = true
          knotMat.color.setHex(0xff5733)
          knotMat.metalness = 0.2
          knotMat.roughness = 0.25
        } else if (mode === 'chrome') {
          knotMat.wireframe = false
          knotMat.color.setHex(0xe8e8e6)
          knotMat.metalness = 0.98
          knotMat.roughness = 0.06
        } else if (mode === 'prism') {
          knotMat.wireframe = false
          knotMat.color.setHex(0xff5733)
          knotMat.metalness = 0.55
          knotMat.roughness = 0.12
        } else {
          knotMat.wireframe = false
          knotMat.color.setHex(dark ? 0x26262b : 0x101010)
          knotMat.metalness = 0.85
          knotMat.roughness = 0.16
        }
      }

      // Pointer-reactive dynamic light
      accentLight.position.x += (-3.5 + pointerX * 8 - accentLight.position.x) * 0.08
      accentLight.position.y += (2.2 - pointerY * 8 - accentLight.position.y) * 0.08

      if (!isDragging && motionFactor > 0) {
        targetRotY += 0.0032 * motionFactor
      }

      const scrollShift = Math.min(1, window.scrollY / 700)
      sculpture.rotation.x +=
        (targetRotX + pointerY + scrollShift * 0.45 - sculpture.rotation.x) * 0.06
      sculpture.rotation.y += (targetRotY + pointerX - sculpture.rotation.y) * 0.06

      if (pulseRef.current > 0.01) {
        pulseRef.current *= 0.92
        const s = 1 + (1 - pulseRef.current) * 1.35
        pulseMesh.scale.set(s, s, s)
        pulseMat.opacity = pulseRef.current * 0.75
        pulseMat.color.setHex(unknown ? 0x38bdf8 : 0xff5c35)
      } else {
        pulseMat.opacity = 0
      }

      if (motionFactor > 0) {
        const mt = t * motionFactor
        sculpture.position.y = Math.sin(mt * 1.15) * 0.1 - scrollShift * 0.38
        glassMesh.rotation.y = -mt * 0.35
        glassMesh.rotation.z = mt * 0.2
        ringMesh.rotation.z = mt * 0.22
        chromeRingMesh.rotation.y = -mt * 0.16
        particles.rotation.y = mt * 0.03

        satellites.forEach((sat, idx) => {
          sat.group.position.y = sat.baseY + Math.sin(mt * 1.4 + idx * 2) * 0.14
        })

        orb1.position.set(
          Math.cos(mt * 0.9) * 2.05,
          Math.sin(mt * 0.9) * 0.85,
          Math.sin(mt * 0.9) * 1.45,
        )
        orb2.position.set(
          Math.cos(mt * 0.75 + Math.PI) * 2.35,
          Math.sin(mt * 0.75 + Math.PI) * 1.1,
          Math.cos(mt * 0.75) * 0.7,
        )
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      dom.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      knotGeo.dispose()
      knotMat.dispose()
      glassGeo.dispose()
      glassMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      chromeRingGeo.dispose()
      chromeRingMat.dispose()
      pulseGeo.dispose()
      pulseMat.dispose()
      plateGeo.dispose()
      plateMat.dispose()
      plateEdgesGeo.dispose()
      plateEdgesMat.dispose()
      orbGeo.dispose()
      orbMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      envTexture.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
      if (dom.parentNode === container) container.removeChild(dom)
    }
  }, [webglReady])

  if (!webglReady) {
    return (
      <div className="w-full h-full flex items-center justify-center [perspective:1000px]">
        <div className="w-48 h-48 rounded-full border-2 border-[#FF5C35] bg-[#171717] shadow-2xl flex items-center justify-center font-display font-extrabold text-3xl text-[#F8F8F6]">
          ARYA<span className="text-[#FF5C35]">.</span>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={mountRef}
      data-cursor="DRAG 3D"
      aria-label="Interactive 3D architectural sculpture — drag to orbit or click to pulse"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  )
}
