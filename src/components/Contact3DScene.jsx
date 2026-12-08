import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useExperience } from '../context/experienceContextDef'

function hasWebGL() {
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

export function Contact3DScene() {
  const containerRef = useRef(null)
  const { unknownMode, effectiveMotion } = useExperience()
  const [supported] = useState(() =>
    typeof window !== 'undefined' ? hasWebGL() : false,
  )

  const stateRef = useRef({ unknownMode, effectiveMotion })
  useEffect(() => {
    stateRef.current = { unknownMode, effectiveMotion }
  }, [unknownMode, effectiveMotion])

  useEffect(() => {
    if (!supported) return
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return
    }

    const width = container.clientWidth || 380
    const height = container.clientHeight || 360
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 0, 5.4)

    const accentLight = new THREE.PointLight(0xff5c35, 5, 16)
    accentLight.position.set(2.5, 2, 3)
    scene.add(accentLight)

    const globeGroup = new THREE.Group()
    scene.add(globeGroup)

    const innerGeo = new THREE.SphereGeometry(1.36, 40, 40)
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x121212,
      metalness: 0.7,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    globeGroup.add(innerMesh)

    const sphereGeo = new THREE.IcosahedronGeometry(1.52, 2)
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat)
    globeGroup.add(sphereMesh)

    const eqGeo = new THREE.TorusGeometry(1.92, 0.022, 18, 100)
    const eqMat = new THREE.MeshPhysicalMaterial({
      color: 0xff5c35,
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0xff5c35,
      emissiveIntensity: 0.25,
    })
    const eqMesh = new THREE.Mesh(eqGeo, eqMat)
    eqMesh.rotation.x = Math.PI * 0.42
    globeGroup.add(eqMesh)

    const beaconGeo = new THREE.SphereGeometry(0.09, 18, 18)
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff5c35 })
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat)
    beaconMesh.position.set(1.12, -0.22, 1.05)
    globeGroup.add(beaconMesh)

    let dragging = false
    let prevX = 0
    let prevY = 0
    let rotY = 0.5
    let rotX = 0.24
    let frameId = 0

    const dom = renderer.domElement
    const onDown = (e) => {
      dragging = true
      prevX = e.clientX
      prevY = e.clientY
    }
    const onMove = (e) => {
      if (!dragging) return
      rotY += (e.clientX - prevX) * 0.008
      rotX += (e.clientY - prevY) * 0.008
      prevX = e.clientX
      prevY = e.clientY
    }
    const onUp = () => {
      dragging = false
    }

    dom.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)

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

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      if (document.hidden) return

      const { unknownMode: unknown, effectiveMotion: motion } = stateRef.current
      const motionFactor = motion === 'off' ? 0 : motion === 'reduced' ? 0.35 : 1

      sphereMat.color.setHex(unknown ? 0x38bdf8 : 0xffffff)
      sphereMat.opacity = unknown ? 0.28 : 0.16
      accentLight.color.setHex(unknown ? 0x38bdf8 : 0xff5c35)

      if (!dragging && motionFactor > 0) {
        rotY += 0.0038 * motionFactor
      }
      globeGroup.rotation.y += (rotY - globeGroup.rotation.y) * 0.08
      globeGroup.rotation.x += (rotX - globeGroup.rotation.x) * 0.08
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      dom.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      sphereGeo.dispose()
      sphereMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      eqGeo.dispose()
      eqMat.dispose()
      beaconGeo.dispose()
      beaconMat.dispose()
      envTexture.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
      if (dom.parentNode === container) container.removeChild(dom)
    }
  }, [supported])

  return (
    <div className="relative flex flex-col items-center">
      <div
        data-cursor="DRAG 3D"
        className="relative h-64 sm:h-80 w-full cursor-grab active:cursor-grabbing"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-10 rounded-full bg-radial from-[#FF5C35]/20 via-transparent to-transparent blur-2xl"
        />
        {supported ? (
          <div ref={containerRef} className="w-full h-full" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-36 h-36 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono-tech text-[#FF5C35]">
              MAGELANG 3D
            </div>
          </div>
        )}
      </div>

      <div className="w-full flex items-center justify-between pt-2 text-[10px] font-mono-tech text-white/50">
        <span>DRAG TO SPIN GLOBE</span>
        <span className="text-[#FF5C35]">7.4797° S · MAGELANG, ID</span>
      </div>
    </div>
  )
}
