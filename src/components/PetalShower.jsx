import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function PetalShower({ active, count = 54 }) {
  const mesh = useRef()
  const petals = useMemo(() => {
    const seed = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.7
      const radius = 3.5 + Math.random() * 8
      seed.push({
        x: Math.cos(angle) * radius,
        y: 7.5 + Math.random() * 8,
        z: Math.sin(angle) * radius,
        speed: 0.25 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        scale: 0.08 + Math.random() * 0.12,
      })
    }
    return seed
  }, [count])

  const geometry = useMemo(() => new THREE.CircleGeometry(1, 8), [])
  const material = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#e98ba8',
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  }), [])

  useFrame((state) => {
    if (!mesh.current) return
    const time = state.clock.elapsedTime
    const dummy = new THREE.Object3D()
    petals.forEach((petal, i) => {
      const fall = active ? ((time * petal.speed + petal.phase) % 15) : 0
      dummy.position.set(
        petal.x + Math.sin(time * 0.32 + petal.phase) * 0.6,
        active ? petal.y - fall : 30,
        petal.z + Math.cos(time * 0.28 + petal.phase) * 0.45,
      )
      dummy.rotation.set(time * 0.7 + petal.phase, petal.phase, time * 0.45)
      dummy.scale.set(petal.scale * 1.6, petal.scale, petal.scale)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={mesh} args={[geometry, material, count]} frustumCulled={false} />
}
