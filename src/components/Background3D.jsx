import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const NUMBERS = ['1','2','3','4','5','6','7','8','9','✦','⬡','◎']
const COLORS   = [0x8b5cf6, 0x06b6d4, 0xf59e0b, 0x7c3aed, 0x0891b2, 0xd97706, 0xa855f7, 0x14b8a6]

export default function Background3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ─── Scene setup ────────────────────────────────────────────────────────
    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000)
    camera.position.z = 800

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ─── Starfield ──────────────────────────────────────────────────────────
    const starGeo  = new THREE.BufferGeometry()
    const starCount = 2200
    const positions = new Float32Array(starCount * 3)
    const starColors = new Float32Array(starCount * 3)
    const colorPalette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xc4b5fd),
      new THREE.Color(0x67e8f9),
      new THREE.Color(0xfde68a),
    ]
    for (let i = 0; i < starCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 3000
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3000
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2000 - 400
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      starColors[i * 3]     = c.r
      starColors[i * 3 + 1] = c.g
      starColors[i * 3 + 2] = c.b
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeo.setAttribute('color',    new THREE.BufferAttribute(starColors, 3))
    const starMat  = new THREE.PointsMaterial({ size: 1.4, vertexColors: true, transparent: true, opacity: 0.75 })
    const stars    = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // ─── Floating sphere clusters ────────────────────────────────────────────
    const spheres = []
    for (let i = 0; i < 14; i++) {
      const radius = Math.random() * 18 + 4
      const geo    = new THREE.SphereGeometry(radius, 12, 12)
      const color  = COLORS[Math.floor(Math.random() * COLORS.length)]
      const mat    = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: Math.random() * 0.12 + 0.04,
        wireframe: Math.random() > 0.5,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(
        (Math.random() - 0.5) * 1200,
        (Math.random() - 0.5) * 800,
        (Math.random() - 0.5) * 600 - 200,
      )
      mesh.userData = {
        speedX: (Math.random() - 0.5) * 0.005,
        speedY: (Math.random() - 0.5) * 0.005,
        speedZ: (Math.random() - 0.5) * 0.003,
        rotX:   (Math.random() - 0.5) * 0.008,
        rotY:   (Math.random() - 0.5) * 0.008,
      }
      scene.add(mesh)
      spheres.push(mesh)
    }

    // ─── Floating tori (rings) ───────────────────────────────────────────────
    const tori = []
    for (let i = 0; i < 6; i++) {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const geo   = new THREE.TorusGeometry(
        Math.random() * 40 + 20,
        Math.random() * 3 + 1,
        8, 40
      )
      const mat   = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: Math.random() * 0.15 + 0.05,
        wireframe: true,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 700,
        (Math.random() - 0.5) * 400 - 100,
      )
      mesh.rotation.x = Math.random() * Math.PI
      mesh.rotation.y = Math.random() * Math.PI
      mesh.userData = {
        rotX: (Math.random() - 0.5) * 0.01,
        rotY: (Math.random() - 0.5) * 0.012,
        rotZ: (Math.random() - 0.5) * 0.008,
      }
      scene.add(mesh)
      tori.push(mesh)
    }

    // ─── Floating tetrahedra ─────────────────────────────────────────────────
    const tetra = []
    for (let i = 0; i < 8; i++) {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const geo   = new THREE.TetrahedronGeometry(Math.random() * 22 + 8)
      const mat   = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: Math.random() * 0.18 + 0.05,
        wireframe: true,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(
        (Math.random() - 0.5) * 1400,
        (Math.random() - 0.5) * 900,
        (Math.random() - 0.5) * 500 - 100,
      )
      mesh.userData = {
        rotX: (Math.random() - 0.5) * 0.015,
        rotY: (Math.random() - 0.5) * 0.015,
        floatOffset: Math.random() * Math.PI * 2,
        floatSpeed:  Math.random() * 0.3 + 0.2,
      }
      scene.add(mesh)
      tetra.push(mesh)
    }

    // ─── Particle ring (equatorial belt of glowing dots) ────────────────────
    const ringGeo  = new THREE.BufferGeometry()
    const ringCount = 280
    const ringPos   = new Float32Array(ringCount * 3)
    for (let i = 0; i < ringCount; i++) {
      const angle  = (i / ringCount) * Math.PI * 2
      const r      = 350 + (Math.random() - 0.5) * 120
      ringPos[i * 3]     = Math.cos(angle) * r
      ringPos[i * 3 + 1] = (Math.random() - 0.5) * 30
      ringPos[i * 3 + 2] = Math.sin(angle) * r - 300
    }
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPos, 3))
    const ringMat = new THREE.PointsMaterial({ color: 0x8b5cf6, size: 2.5, transparent: true, opacity: 0.5 })
    const ring    = new THREE.Points(ringGeo, ringMat)
    scene.add(ring)

    // ─── Mouse parallax ──────────────────────────────────────────────────────
    let mouseX = 0, mouseY = 0
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    // ─── Resize ──────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // ─── Animation loop ───────────────────────────────────────────────────────
    let animId
    let t = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      t += 0.008

      // Stars slow drift
      stars.rotation.y += 0.00008
      stars.rotation.x += 0.00004

      // Ring rotation
      ring.rotation.y += 0.0015
      ring.rotation.x  = Math.sin(t * 0.2) * 0.1

      // Sphere drift
      spheres.forEach(m => {
        m.position.x += m.userData.speedX
        m.position.y += m.userData.speedY
        m.position.z += m.userData.speedZ
        m.rotation.x += m.userData.rotX
        m.rotation.y += m.userData.rotY
        if (Math.abs(m.position.x) > 700) m.userData.speedX *= -1
        if (Math.abs(m.position.y) > 500) m.userData.speedY *= -1
        if (m.position.z >  200 || m.position.z < -800) m.userData.speedZ *= -1
      })

      // Tori rotation
      tori.forEach(m => {
        m.rotation.x += m.userData.rotX
        m.rotation.y += m.userData.rotY
        m.rotation.z += m.userData.rotZ
      })

      // Tetrahedra float + rotate
      tetra.forEach((m, i) => {
        m.rotation.x += m.userData.rotX
        m.rotation.y += m.userData.rotY
        m.position.y += Math.sin(t * m.userData.floatSpeed + m.userData.floatOffset) * 0.12
      })

      // Camera parallax
      camera.position.x += (mouseX * 80 - camera.position.x) * 0.025
      camera.position.y += (-mouseY * 50 - camera.position.y) * 0.025
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} id="threejs-bg" aria-hidden="true" />
}
