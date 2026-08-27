"use client"

import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { createNoise2D } from 'simplex-noise'

const GRID_SIZE = 50
const CUBE_SIZE = 1
const NOISE_SCALE = 0.05
const HEIGHT_MULTIPLIER = 5

function VoxelTerrain() {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  
  // Create noise function
  const noise2D = useMemo(() => createNoise2D(), [])

  // Dummy object to compute matrix for each instance
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Initialize cube positions
  useMemo(() => {
    if (!meshRef.current) return
    let i = 0
    const offset = (GRID_SIZE * CUBE_SIZE) / 2

    for (let x = 0; x < GRID_SIZE; x++) {
      for (let z = 0; z < GRID_SIZE; z++) {
        const posX = x * CUBE_SIZE - offset
        const posZ = z * CUBE_SIZE - offset
        // Initial height (will be updated in frame)
        const posY = noise2D(x * NOISE_SCALE, z * NOISE_SCALE) * HEIGHT_MULTIPLIER
        
        dummy.position.set(posX, posY, posZ)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
        i++
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [dummy, noise2D])

  // Animate terrain by shifting noise over time
  useFrame(({ clock }) => {
    if (!meshRef.current) return
    let i = 0
    const offset = (GRID_SIZE * CUBE_SIZE) / 2
    const time = clock.getElapsedTime() * 0.2 // Animation speed

    for (let x = 0; x < GRID_SIZE; x++) {
      for (let z = 0; z < GRID_SIZE; z++) {
        const posX = x * CUBE_SIZE - offset
        const posZ = z * CUBE_SIZE - offset
        
        // Add time to z coordinate to make it move forward
        const posY = noise2D(x * NOISE_SCALE, (z + time * 10) * NOISE_SCALE) * HEIGHT_MULTIPLIER
        
        dummy.position.set(posX, posY, posZ)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
        i++
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, GRID_SIZE * GRID_SIZE]}>
      <boxGeometry args={[CUBE_SIZE * 0.95, CUBE_SIZE * 0.95, CUBE_SIZE * 0.95]} />
      <meshStandardMaterial color="#4A5A72" roughness={0.8} metalness={0.2} />
    </instancedMesh>
  )
}

function Scene() {
  useFrame((state) => {
    // Slow camera rotation
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.05) * 20
    state.camera.position.z = Math.cos(state.clock.elapsedTime * 0.05) * 20 + 20
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={1.5} color="#C9812E" />
      <pointLight position={[-10, 10, -10]} intensity={0.5} color="#141C2E" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Position terrain slightly down */}
      <group position={[0, -10, 0]}>
        <VoxelTerrain />
      </group>
      
      <fog attach="fog" args={['#0A0F1E', 10, 50]} />
    </>
  )
}

export function VoxelBackground() {
  return (
    <div className="absolute inset-0 z-0 bg-ink pointer-events-none">
      <Canvas camera={{ position: [0, 5, 30], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  )
}
