import React, { useRef, useLayoutEffect, useState, useEffect } from "react"
import { useGLTF, useTexture } from "@react-three/drei"
import { useThree, useFrame } from "@react-three/fiber"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import * as THREE from "three"

gsap.registerPlugin(ScrollTrigger)

export function WineBottle(props) {
  const { scene } = useGLTF("/models/scene.gltf")
  const labelTexture = useTexture("/models/textures/Label_baseColor.jpeg")
  const bottleRef = useRef()
  const { viewport } = useThree()
  
  // RESPONSIVE STATE
  const [isMobile, setIsMobile] = useState(false)

  // DETECT SCREEN SIZE (Standard React resize listener)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile() // Check on load
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useLayoutEffect(() => {
    labelTexture.flipY = false 
    labelTexture.colorSpace = THREE.SRGBColorSpace

    scene.traverse((child) => {
      if (!child.isMesh) return

      // --- SMOOTHING FIX ---
      if (child.geometry) {
        child.geometry.computeVertexNormals()
      }

      const name = child.name.toLowerCase()

      // 1. LABEL
      if (name.includes("label")) {
        child.castShadow = true
        child.receiveShadow = true
        child.material = new THREE.MeshStandardMaterial({
          map: labelTexture,
          side: THREE.DoubleSide,
          transparent: true,
          roughness: 0.8,        // Matte Paper
          metalness: 0, 
          envMapIntensity: 0.5,
          emissive: 0x000000,
          emissiveIntensity: 0
        })
      }
      // 2. BOTTLE (Glass)
      else if (name.includes("bottle") || name.includes("glass")) {
          child.castShadow = true
          child.receiveShadow = false // Fix for shadow acne
          child.material = new THREE.MeshStandardMaterial({
              color: "#1a0505",
              roughness: 0.1,  
              metalness: 0.1,
              flatShading: false,
          })
      }
      // 3. OTHER PARTS
      else {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
  }, [scene, labelTexture])

  // --- RESPONSIVE ANIMATION ---
  useLayoutEffect(() => {
    if (!bottleRef.current) return

    // RESPONSIVE LOGIC:
    // Mobile: Move less (0.1) to stay on screen. 
    // Desktop: Move more (0.2) for drama.
    const widthRatio = isMobile ? 0.15 : 0.20 
    const w = viewport.width * widthRatio
    
    // Adjust depth for mobile (pull it back slightly if needed)
    const Z_FAR = 0
    const BASE_Y = -1.2

    // Kill old scrollTriggers if resizing to prevent conflicts
    if (ScrollTrigger.getAll().length > 0) {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "html",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    })

    // YOUR CUSTOM ROTATIONS PRESERVED EXACTLY:
    tl.to(bottleRef.current.position, { x: -w, y: BASE_Y, z: Z_FAR }, "s1")
      .to(bottleRef.current.rotation, { y: Math.PI * 2 }, "s1")

      .to(bottleRef.current.position, { x: w, y: BASE_Y + 0.4, z: Z_FAR }, "s2")
      .to(bottleRef.current.rotation, { y: Math.PI * -0.2 }, "s2")

      // Section 3 (Zoom): On mobile, don't zoom in AS close (4.2 -> 3.5)
      .to(bottleRef.current.position, { x: 0, y: BASE_Y - 0.2, z: isMobile ? 3.5 : 4.2 }, "s3")
      .to(bottleRef.current.rotation, { y: Math.PI * 2 }, "s3")

      .to(bottleRef.current.position, { x: isMobile ? 0 : -w, y: BASE_Y + 0.8, z: Z_FAR }, "s4")
      .to(bottleRef.current.rotation, { z: isMobile ? 0 : Math.PI / 3, y: Math.PI * 2 }, "s4")

      .to(bottleRef.current.position, { x: w, y: BASE_Y - 0.3, z: Z_FAR }, "s5")
      .to(bottleRef.current.rotation, { z: 0, y: Math.PI * 3.8 }, "s5")

      .to(bottleRef.current.position, { x: 0, y: BASE_Y, z: isMobile ? 2.5 : 3 }, "s6")
      .to(bottleRef.current.rotation, { y: Math.PI * 4 }, "s6")

  }, [viewport.width, isMobile]) // Re-run animation if screen width changes

  useFrame((state) => {
    if (bottleRef.current) {
      bottleRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.00035
    }
  })

  return (
    <group 
      ref={bottleRef} 
      // Responsive Scale: Slightly smaller on mobile to fit nicely
      scale={isMobile ? 0.5 : 0.6} 
      position={[0, -1.2, 0]} 
      {...props}
    >
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload("/models/scene.gltf")
useTexture.preload("/models/textures/Label_baseColor.jpeg")