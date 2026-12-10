import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr, Stars } from '@react-three/drei'
import * as THREE from 'three'

// Deterministic PRNG so the web looks the same on every visit.
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gaussian(rand: () => number) {
  const u = Math.max(rand(), 1e-9)
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand())
}

// Toy cosmic web: massive nodes, filaments joining nearby nodes,
// and "halos" scattered along the filaments plus a diffuse field.
function buildWeb(isSmall: boolean) {
  const rand = mulberry32(20819)
  const nodes: THREE.Vector3[] = []
  for (let i = 0; i < 18; i++) {
    nodes.push(new THREE.Vector3((rand() - 0.5) * 22, (rand() - 0.5) * 14, (rand() - 0.5) * 14))
  }

  const edges: [number, number][] = []
  nodes.forEach((a, i) => {
    const nearest = nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((x) => x.j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3)
    nearest.forEach(({ j }) => {
      if (!edges.some(([p, q]) => (p === j && q === i) || (p === i && q === j))) edges.push([i, j])
    })
  })

  const perFilament = isSmall ? 140 : 320
  const positions: number[] = []
  const colors: number[] = []
  const cool = new THREE.Color('#8ab4ff')
  const warm = new THREE.Color('#c49bff')
  const white = new THREE.Color('#ffffff')
  const c = new THREE.Color()

  for (const [i, j] of edges) {
    const a = nodes[i]
    const b = nodes[j]
    for (let k = 0; k < perFilament; k++) {
      const t = rand()
      const p = a.clone().lerp(b, t)
      // Filaments are thinner in the middle, fatter near nodes.
      const width = 0.18 + 0.35 * Math.pow(Math.abs(t - 0.5) * 2, 3)
      p.x += gaussian(rand) * width
      p.y += gaussian(rand) * width
      p.z += gaussian(rand) * width
      positions.push(p.x, p.y, p.z)
      c.copy(cool).lerp(warm, rand() * 0.6)
      colors.push(c.r, c.g, c.b)
    }
  }

  for (const n of nodes) {
    for (let k = 0; k < (isSmall ? 60 : 140); k++) {
      const r = Math.abs(gaussian(rand)) * 0.6
      const dir = new THREE.Vector3(gaussian(rand), gaussian(rand), gaussian(rand)).normalize()
      const p = n.clone().addScaledVector(dir, r)
      positions.push(p.x, p.y, p.z)
      c.copy(white).lerp(warm, rand() * 0.5)
      colors.push(c.r, c.g, c.b)
    }
  }

  for (let k = 0; k < (isSmall ? 600 : 1500); k++) {
    positions.push((rand() - 0.5) * 30, (rand() - 0.5) * 20, (rand() - 0.5) * 20)
    c.copy(cool).multiplyScalar(0.35)
    colors.push(c.r, c.g, c.b)
  }

  return {
    nodes,
    positions: new Float32Array(positions),
    colors: new Float32Array(colors),
  }
}

function makeSprite() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.6)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

function Web({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const isSmall = typeof window !== 'undefined' && window.innerWidth < 768
  const web = useMemo(() => buildWeb(isSmall), [isSmall])
  const sprite = useMemo(makeSprite, [])

  useFrame(({ pointer, clock }, delta) => {
    const g = group.current
    if (!g) return
    if (!reduced) g.rotation.y += delta * 0.025
    const scroll = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.y * 0.08 + scroll * 0.6, 0.05)
    g.position.x = THREE.MathUtils.lerp(g.position.x, pointer.x * 0.4, 0.05)
    g.children.forEach((child) => {
      if (child.userData.spin) child.rotation.z = clock.elapsedTime * child.userData.spin
    })
  })

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[web.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[web.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.13}
          map={sprite}
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      {/* Spinning halos at the nodes — a nod to halo spin alignments. */}
      {web.nodes.map((n, i) => (
        <mesh
          key={i}
          position={n}
          rotation={[(i * 1.7) % Math.PI, (i * 0.9) % Math.PI, 0]}
          userData={{ spin: reduced ? 0 : 0.15 + (i % 5) * 0.05 }}
        >
          <torusGeometry args={[0.45 + (i % 3) * 0.12, 0.008, 6, 64]} />
          <meshBasicMaterial color={i % 2 ? '#8ab4ff' : '#c49bff'} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  )
}

export default function CosmicWeb() {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <Canvas
      camera={{ position: [0, 0, 14], fov: 60 }}
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : 'always'}
    >
      <AdaptiveDpr pixelated />
      <fog attach="fog" args={['#05060a', 12, 30]} />
      <Stars radius={60} depth={30} count={1500} factor={2} fade speed={reduced ? 0 : 0.5} />
      <Web reduced={reduced} />
    </Canvas>
  )
}
