'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const rnd  = (a, b) => a + Math.random() * (b - a)

// ── Fibonacci sphere — evenly distributed surface points
function fibonacciSphere(n, radius) {
  const pts = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y     = 1 - (i / (n - 1)) * 2
    const r     = Math.sqrt(1 - y * y)
    const theta = golden * i
    pts.push(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
  }
  return pts
}

// ── Scattered "explode" positions
function explodePositions(n, radius) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const r  = radius * (1.2 + Math.random() * 3.5)
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    pts.push(r*Math.sin(ph)*Math.cos(th), r*Math.sin(ph)*Math.sin(th)*0.7, r*Math.cos(ph))
  }
  return pts
}

// ── Build layered orb (surface + inner lattice + corona)
function buildOrb(count, radius, q) {
  const pos = [], col = []
  const push = (x, y, z, r, g, b) => { pos.push(x, y, z); col.push(r, g, b) }

  // surface shell
  const surface = Math.round(count * 0.55 * q)
  for (let i = 0; i < surface; i++) {
    const phi   = Math.acos(2 * Math.random() - 1)
    const theta = Math.random() * Math.PI * 2
    const jit   = radius * (0.95 + Math.random() * 0.05)
    const t     = phi / Math.PI
    push(
      jit*Math.sin(phi)*Math.cos(theta),
      jit*Math.cos(phi),
      jit*Math.sin(phi)*Math.sin(theta),
      0.1 + t * 0.3, 0.5 + t * 0.4, 1
    )
  }

  // inner lattice (meridian + latitude lines)
  const latLines = Math.round(9 * q)
  for (let lat = 0; lat < latLines; lat++) {
    const phi = (lat / latLines) * Math.PI
    const rLat = Math.sin(phi) * radius * 0.9
    const y    = Math.cos(phi) * radius * 0.9
    const pts  = Math.round(22 * q * Math.sin(phi))
    for (let i = 0; i < pts; i++) {
      const theta = (i / pts) * Math.PI * 2
      push(Math.cos(theta)*rLat, y, Math.sin(theta)*rLat, 0.0, 0.6, 0.9)
    }
  }
  const merLines = Math.round(8 * q)
  for (let mer = 0; mer < merLines; mer++) {
    const theta = (mer / merLines) * Math.PI * 2
    const pts   = Math.round(28 * q)
    for (let i = 0; i < pts; i++) {
      const phi = (i / pts) * Math.PI
      const r2  = radius * 0.9
      push(Math.sin(phi)*Math.cos(theta)*r2, Math.cos(phi)*r2, Math.sin(phi)*Math.sin(theta)*r2, 0.05, 0.5, 0.85)
    }
  }

  // corona (loose outer cloud)
  const corona = Math.round(count * 0.3 * q)
  for (let i = 0; i < corona; i++) {
    const r = radius * (1.05 + Math.random() * 0.55)
    const phi   = Math.acos(2 * Math.random() - 1)
    const theta = Math.random() * Math.PI * 2
    const t = (r - radius) / (radius * 0.6)
    push(r*Math.sin(phi)*Math.cos(theta), r*Math.cos(phi), r*Math.sin(phi)*Math.sin(theta),
      0.05 + t*0.1, 0.3 + t*0.2, 0.7 + t*0.3)
  }

  return { pos, col }
}

// ── Code-rain column data
function makeRainColumns(count, spread, height) {
  return Array.from({ length: count }, () => ({
    x:     rnd(-spread, spread),
    z:     rnd(-spread * 0.3, spread * 0.3) - spread * 0.5, // behind orb
    speed: rnd(0.04, 0.14),
    y:     rnd(-height / 2, height / 2),
    len:   Math.round(rnd(8, 22)),
    hue:   Math.random() < 0.6 ? 'cyan' : 'blue',
  }))
}

// ─────────────────────────────────────────────
export default function CosmicCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const W      = window.innerWidth
    const H      = window.innerHeight
    const mobile = W < 768
    const tablet = W >= 768 && W < 1024

    const Q       = mobile ? 0.45 : tablet ? 0.7 : 1
    const RADIUS  = mobile ? 3.2  : tablet ? 4.0 : 5.0
    const ORB_N   = mobile ? 800  : tablet ? 1400 : 2200
    const PSIZE   = mobile ? 0.11 : tablet ? 0.09 : 0.08
    const STARS   = mobile ? 2000 : tablet ? 3500 : 5500
    const RAIN_N  = mobile ? 18   : tablet ? 28   : 40
    const RAIN_H  = mobile ? 30   : 40

    // ── renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2))
    renderer.setSize(W, H)

    // ── scene / camera
    const scene = new THREE.Scene()
    scene.fog   = new THREE.FogExp2(0x010814, mobile ? 0.025 : 0.018)
    const fov   = mobile ? 72 : tablet ? 64 : 56
    const camera = new THREE.PerspectiveCamera(fov, W / H, 0.1, 400)
    const initZ  = mobile ? 16 : tablet ? 20 : 26
    camera.position.set(0, 0, initZ)
    camera.lookAt(0, 0, 0)

    // ── starfield
    const sfGeo = new THREE.BufferGeometry()
    const sfPos = new Float32Array(STARS * 3)
    for (let i = 0; i < STARS; i++) {
      const r  = 60 + Math.random() * 140
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      sfPos[i*3] = r*Math.sin(ph)*Math.cos(th)
      sfPos[i*3+1] = r*Math.sin(ph)*Math.sin(th)
      sfPos[i*3+2] = r*Math.cos(ph)
    }
    sfGeo.setAttribute('position', new THREE.BufferAttribute(sfPos, 3))
    scene.add(new THREE.Points(sfGeo, new THREE.PointsMaterial({
      size: 0.12, color: 0x88ccff, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false
    })))

    // ── lights
    scene.add(new THREE.AmbientLight(0x040820, 1))
    const ptC = new THREE.PointLight(0x00eeff, 5, 30)
    const ptB = new THREE.PointLight(0x2244ff, 3, 40)
    const ptP = new THREE.PointLight(0x6622ff, 2.5, 35)
    ptC.position.set(0, 4, 6); ptB.position.set(-8, 2, 4); ptP.position.set(8, -2, 4)
    scene.add(ptC, ptB, ptP)

    // ── build orb geometry
    const { pos: orbPosRaw, col: orbColRaw } = buildOrb(ORB_N, RADIUS, Q)
    const N          = orbPosRaw.length / 3
    const surfacePos = new Float32Array(orbPosRaw)   // assembled target
    const explodePos = new Float32Array(explodePositions(N, RADIUS))
    const currentPos = new Float32Array(surfacePos)  // interpolated
    const colArr     = new Float32Array(orbColRaw)

    const orbGeo = new THREE.BufferGeometry()
    orbGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3))
    orbGeo.setAttribute('color',    new THREE.BufferAttribute(colArr, 3))
    const orbMat = new THREE.PointsMaterial({
      size: PSIZE, vertexColors: true, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
    })
    const orbPoints = new THREE.Points(orbGeo, orbMat)
    scene.add(orbPoints)

    // ── ORB CORE GLOW
    const coreGeo  = new THREE.SphereGeometry(RADIUS * 0.22, 16, 16)
    const coreMat  = new THREE.MeshBasicMaterial({
      color: 0x00ffff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    scene.add(coreMesh)

    // ── EQUATOR RING
    const eqGeo  = new THREE.TorusGeometry(RADIUS * 0.96, 0.02, 6, mobile ? 64 : 100)
    const eqMat  = new THREE.MeshBasicMaterial({
      color: 0x00eeff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
    const eqRing = new THREE.Mesh(eqGeo, eqMat)
    scene.add(eqRing)

    // ── CODE RAIN (LineSegments — vertical dashes)
    const rainCols  = makeRainColumns(RAIN_N, mobile ? 10 : 16, RAIN_H)
    const rainGroup = new THREE.Group()
    rainGroup.visible = false
    scene.add(rainGroup)

    const SEG_H = 0.32  // height per rain segment
    const rainMeshes = rainCols.map(col => {
      const pts = []
      for (let i = 0; i < col.len; i++) {
        pts.push(col.x, col.y - i * SEG_H,       col.z)
        pts.push(col.x, col.y - i * SEG_H - SEG_H * 0.7, col.z)
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3))
      const mat = new THREE.LineBasicMaterial({
        color: col.hue === 'cyan' ? 0x00eeff : 0x4466ff,
        transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
      const mesh = new THREE.LineSegments(geo, mat)
      rainGroup.add(mesh)
      return { mesh, mat, col }
    })

    // ── SINGULARITY (CTA) — collapsing torus knot
    const singGroup = new THREE.Group()
    singGroup.visible = false
    scene.add(singGroup)

    const singCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.01, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    )
    singGroup.add(singCore)

    const SING_RINGS = mobile ? 14 : 22
    const singRings = []
    for (let i = 0; i < SING_RINGS; i++) {
      const t   = i / SING_RINGS
      const r   = RADIUS * (1 - t * 0.85)
      const geo = new THREE.TorusGeometry(r, 0.018, 6, mobile ? 40 : 64)
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0.15 + t * 0.35, 0.4 + t * 0.55, 1),
        transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.rotation.x = rnd(0, Math.PI)
      mesh.rotation.y = rnd(0, Math.PI)
      singGroup.add(mesh)
      singRings.push({ mesh, mat, t })
    }

    // ── SCROLL STATE
    const state = {
      orbOpacity:    0,
      orbScale:      1,
      explodeProg:   0,   // 0=assembled, 1=exploded
      reassembleProg:0,   // 0=exploded, 1=assembled (phase 2)
      rainOpacity:   0,
      singProg:      0,
      camZ:          initZ,
    }

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.site-content', start: 'top top', end: 'bottom bottom',
        scrub: mobile ? 2 : 1.5
      }
    })
    // hero: orb materialises
    masterTl.to(state, { orbOpacity: 0.88, duration: 2 }, 0)
    // services: orb breathes deeper, rain starts
    masterTl.to(state, { rainOpacity: 0.7, duration: 2 }, 2)
    // work: orb explodes
    masterTl.to(state, { explodeProg: 1, duration: 1.5 }, 4)
    // reassemble
    masterTl.to(state, { explodeProg: 0, duration: 2 }, 5.5)
    // CTA: singularity
    masterTl.to(state, { singProg: 1, orbOpacity: 0, camZ: mobile ? 6 : 8, duration: 3 }, 7)

    // ── MOUSE / TOUCH
    let mx = 0, my = 0
    const onMM = e => { mx = (e.clientX/W-0.5)*2; my = (e.clientY/H-0.5)*2 }
    const onTM = e => {
      if (!e.touches.length) return
      mx = (e.touches[0].clientX/W-0.5)*2; my = (e.touches[0].clientY/H-0.5)*2
    }
    document.addEventListener('mousemove', onMM)
    document.addEventListener('touchmove', onTM, { passive: true })
    const MX = mobile ? 0.8 : 2, MY = mobile ? 0.5 : 1.2

    // ── RENDER LOOP
    let time = 0, animId

    function animate() {
      animId = requestAnimationFrame(animate)
      time  += 0.012

      // camera
      camera.position.x += (mx * MX  - camera.position.x) * 0.03
      camera.position.y += (my * -MY - camera.position.y) * 0.03
      camera.position.z += (state.camZ - camera.position.z) * 0.025
      camera.lookAt(0, 0, 0)

      // ── BREATH: scale orb with sin wave
      const breath     = 1 + Math.sin(time * 0.9) * 0.045
      orbPoints.scale.setScalar(breath)
      coreMesh.scale.setScalar(breath)
      eqRing.scale.setScalar(breath)

      // ── PARTICLE INTERPOLATION (assembled ↔ exploded)
      const ep  = state.explodeProg
      const pos = orbGeo.attributes.position.array
      for (let i = 0; i < N; i++) {
        const idx = i * 3
        const delay = (i / N) * 0.25
        const lp    = Math.max(0, Math.min(1, (ep - delay) / (1 - delay + 0.001)))
        pos[idx]   = surfacePos[idx]   + (explodePos[idx]   - surfacePos[idx])   * lp
        pos[idx+1] = surfacePos[idx+1] + (explodePos[idx+1] - surfacePos[idx+1]) * lp
        pos[idx+2] = surfacePos[idx+2] + (explodePos[idx+2] - surfacePos[idx+2]) * lp
        // surface shimmer when assembled
        if (lp < 0.1) {
          pos[idx]   += Math.sin(time * 1.8 + i * 0.07) * 0.008 * RADIUS
          pos[idx+1] += Math.cos(time * 1.5 + i * 0.05) * 0.010 * RADIUS
          pos[idx+2] += Math.sin(time * 1.2 + i * 0.09) * 0.008 * RADIUS
        }
      }
      orbGeo.attributes.position.needsUpdate = true

      orbMat.opacity  = state.orbOpacity * (0.85 + Math.sin(time * 0.9) * 0.1)
      coreMat.opacity = state.orbOpacity * 0.55 * (0.7 + Math.sin(time * 2) * 0.2)
      eqMat.opacity   = state.orbOpacity * 0.6

      // orb slow rotation
      orbPoints.rotation.y += 0.003 + mx * 0.0006
      orbPoints.rotation.x  = my * 0.04

      eqRing.rotation.y += 0.005
      eqRing.rotation.x  = Math.PI / 2 + my * 0.03

      // lights pulse
      ptC.position.x = Math.sin(time * 0.5) * 8
      ptB.position.y = 3 + Math.sin(time * 0.4) * 3
      ptP.position.x = Math.cos(time * 0.6) * 9

      // ── CODE RAIN
      rainGroup.visible = state.rainOpacity > 0.01
      const rOp = state.rainOpacity
      rainMeshes.forEach(({ mesh, mat, col }) => {
        mat.opacity   = rOp * (0.3 + Math.random() * 0.05)
        col.y        -= col.speed
        if (col.y < -RAIN_H / 2) col.y = RAIN_H / 2
        // update position Y
        const posAttr = mesh.geometry.attributes.position
        const arr     = posAttr.array
        for (let i = 0; i < col.len; i++) {
          arr[i*6 + 1] = col.y - i * SEG_H
          arr[i*6 + 4] = col.y - i * SEG_H - SEG_H * 0.7
        }
        posAttr.needsUpdate = true
        mesh.position.set(col.x, 0, col.z)
      })

      // ── SINGULARITY
      singGroup.visible = state.singProg > 0.02
      if (state.singProg > 0.02) {
        const sp = state.singProg
        singCore.material.opacity = Math.min(1, sp * 4)
        singCore.scale.setScalar(1 + sp * 80)
        singGroup.rotation.z += 0.01
        singRings.forEach(({ mesh, mat, t }) => {
          const reveal = Math.max(0, sp - t * 0.3)
          mat.opacity   = Math.min(1, reveal * 3) * (0.4 + t * 0.5)
          mesh.rotation.x += 0.008 * (1 + t)
          mesh.rotation.y += 0.006 * (1 - t * 0.5)
          // collapse inward
          const collapse = 1 - sp * t * 0.7
          mesh.scale.setScalar(Math.max(0.05, collapse))
        })
      }

      renderer.render(scene, camera)
    }
    animate()

    // ── resize
    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight
      camera.aspect = w / h; camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('mousemove', onMM)
      document.removeEventListener('touchmove', onTM)
      ScrollTrigger.getAll().forEach(t => t.kill())
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
    />
  )
}