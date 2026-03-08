import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Robot3D({ mousePos = { x: 0, y: 0 } }) {
  const groupRef = useRef();
  const eyeLeftRef = useRef();
  const eyeRightRef = useRef();
  const antennaRef = useRef();

  // Create glowing materials
  const bodyMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#6A5AE0',
    metalness: 0.8,
    roughness: 0.2,
    emissive: '#6A5AE0',
    emissiveIntensity: 0.15,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#8B5CF6',
    metalness: 0.7,
    roughness: 0.3,
    emissive: '#8B5CF6',
    emissiveIntensity: 0.2,
  }), []);

  const darkMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1E293B',
    metalness: 0.9,
    roughness: 0.1,
  }), []);

  const eyeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#38BDF8',
    emissive: '#38BDF8',
    emissiveIntensity: 1.5,
  }), []);

  const glowMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#38BDF8',
    emissive: '#38BDF8',
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.6,
  }), []);

  useFrame((state) => {
    if (groupRef.current) {
      // Mouse follow rotation
      const targetRotationY = mousePos.x * 0.3;
      const targetRotationX = mousePos.y * 0.15;
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.05;

      // Gentle floating
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }

    // Antenna bob
    if (antennaRef.current) {
      antennaRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }

    // Eye pulse
    if (eyeLeftRef.current && eyeRightRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
      eyeLeftRef.current.material.emissiveIntensity = pulse;
      eyeRightRef.current.material.emissiveIntensity = pulse;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* === HEAD === */}
      <group position={[0, 1.6, 0]}>
        {/* Main head - rounded box */}
        <mesh material={bodyMaterial}>
          <boxGeometry args={[1.2, 1, 1]} />
        </mesh>
        {/* Visor / face plate */}
        <mesh position={[0, -0.05, 0.45]} material={darkMaterial}>
          <boxGeometry args={[0.9, 0.5, 0.15]} />
        </mesh>
        {/* Eyes */}
        <mesh ref={eyeLeftRef} position={[-0.22, 0, 0.53]} material={eyeMaterial}>
          <sphereGeometry args={[0.1, 16, 16]} />
        </mesh>
        <mesh ref={eyeRightRef} position={[0.22, 0, 0.53]} material={eyeMaterial}>
          <sphereGeometry args={[0.1, 16, 16]} />
        </mesh>
        {/* Antenna */}
        <group ref={antennaRef} position={[0, 0.6, 0]}>
          <mesh material={accentMaterial}>
            <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
          </mesh>
          <mesh position={[0, 0.25, 0]} material={eyeMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
        </group>
        {/* Ear panels */}
        <mesh position={[-0.7, 0, 0]} material={accentMaterial}>
          <boxGeometry args={[0.15, 0.4, 0.4]} />
        </mesh>
        <mesh position={[0.7, 0, 0]} material={accentMaterial}>
          <boxGeometry args={[0.15, 0.4, 0.4]} />
        </mesh>
      </group>

      {/* === NECK === */}
      <mesh position={[0, 0.95, 0]} material={darkMaterial}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 8]} />
      </mesh>

      {/* === BODY === */}
      <group position={[0, 0, 0]}>
        {/* Main torso */}
        <mesh material={bodyMaterial}>
          <boxGeometry args={[1.4, 1.6, 0.8]} />
        </mesh>
        {/* Chest plate */}
        <mesh position={[0, 0.15, 0.35]} material={darkMaterial}>
          <boxGeometry args={[0.8, 0.6, 0.15]} />
        </mesh>
        {/* Chest light / core */}
        <mesh position={[0, 0.15, 0.44]} material={glowMaterial}>
          <cylinderGeometry args={[0.15, 0.15, 0.05, 16]} />
        </mesh>
        {/* Belt line */}
        <mesh position={[0, -0.6, 0]} material={accentMaterial}>
          <boxGeometry args={[1.45, 0.15, 0.85]} />
        </mesh>
      </group>

      {/* === ARMS === */}
      {/* Left arm */}
      <group position={[-0.95, 0.3, 0]}>
        {/* Shoulder */}
        <mesh material={accentMaterial}>
          <sphereGeometry args={[0.2, 16, 16]} />
        </mesh>
        {/* Upper arm */}
        <mesh position={[0, -0.4, 0]} material={bodyMaterial}>
          <boxGeometry args={[0.3, 0.6, 0.3]} />
        </mesh>
        {/* Elbow */}
        <mesh position={[0, -0.75, 0]} material={darkMaterial}>
          <sphereGeometry args={[0.12, 16, 16]} />
        </mesh>
        {/* Forearm */}
        <mesh position={[0, -1.1, 0]} material={bodyMaterial}>
          <boxGeometry args={[0.25, 0.5, 0.25]} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -1.4, 0]} material={accentMaterial}>
          <sphereGeometry args={[0.15, 16, 16]} />
        </mesh>
      </group>

      {/* Right arm */}
      <group position={[0.95, 0.3, 0]}>
        <mesh material={accentMaterial}>
          <sphereGeometry args={[0.2, 16, 16]} />
        </mesh>
        <mesh position={[0, -0.4, 0]} material={bodyMaterial}>
          <boxGeometry args={[0.3, 0.6, 0.3]} />
        </mesh>
        <mesh position={[0, -0.75, 0]} material={darkMaterial}>
          <sphereGeometry args={[0.12, 16, 16]} />
        </mesh>
        <mesh position={[0, -1.1, 0]} material={bodyMaterial}>
          <boxGeometry args={[0.25, 0.5, 0.25]} />
        </mesh>
        <mesh position={[0, -1.4, 0]} material={accentMaterial}>
          <sphereGeometry args={[0.15, 16, 16]} />
        </mesh>
      </group>

      {/* === LEGS === */}
      {/* Left leg */}
      <group position={[-0.35, -1.2, 0]}>
        <mesh material={bodyMaterial}>
          <boxGeometry args={[0.35, 0.7, 0.35]} />
        </mesh>
        <mesh position={[0, -0.4, 0]} material={darkMaterial}>
          <sphereGeometry args={[0.13, 16, 16]} />
        </mesh>
        <mesh position={[0, -0.75, 0]} material={bodyMaterial}>
          <boxGeometry args={[0.3, 0.5, 0.3]} />
        </mesh>
        {/* Foot */}
        <mesh position={[0, -1.1, 0.05]} material={accentMaterial}>
          <boxGeometry args={[0.35, 0.15, 0.45]} />
        </mesh>
      </group>

      {/* Right leg */}
      <group position={[0.35, -1.2, 0]}>
        <mesh material={bodyMaterial}>
          <boxGeometry args={[0.35, 0.7, 0.35]} />
        </mesh>
        <mesh position={[0, -0.4, 0]} material={darkMaterial}>
          <sphereGeometry args={[0.13, 16, 16]} />
        </mesh>
        <mesh position={[0, -0.75, 0]} material={bodyMaterial}>
          <boxGeometry args={[0.3, 0.5, 0.3]} />
        </mesh>
        <mesh position={[0, -1.1, 0.05]} material={accentMaterial}>
          <boxGeometry args={[0.35, 0.15, 0.45]} />
        </mesh>
      </group>
    </group>
  );
}
