import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import {
  Environment,
  Sparkles,
  ContactShadows,
} from "@react-three/drei"
import {
  EffectComposer,
  Bloom,
  Noise,
  Vignette,
} from "@react-three/postprocessing"
import { WineBottle } from "./WineBottle"

export default function Experience() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen -z-10 bg-[#0a0203]">
      <Canvas
        shadows
        // THE FIX: Clamp pixel ratio between 1 and 2. 
        // Never let it go to 3 or 4 (native mobile res) or it will lag.
        dpr={[1, 2]} 
        
        // Optimize power preference for laptops
        gl={{ powerPreference: "high-performance", antialias: false }}
        
        camera={{ position: [0, 0.5, 6], fov: 35 }}
      >
        <ambientLight intensity={0.6} color="#4a0e16" />

        {/* FIX 1: Add shadow-bias to prevent "striping" on the bottle */}
        <directionalLight
          position={[0, 5, 10]}
          intensity={3}
          color="#ffffff"
          castShadow
          shadow-bias={-0.0001} 
        />

        <spotLight position={[5, 10, 5]} intensity={3} color="#ffecd1" />
        <spotLight position={[-5, 5, -5]} intensity={2} color="#6b8cce" />

        <Environment preset="city" blur={1} />

        <Suspense fallback={null}>
          <WineBottle />
        </Suspense>

        <Sparkles
          count={80}
          scale={10}
          size={2}
          opacity={0.2}
          color="#f3e5d8"
        />

        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.5}
          blur={2.5}
          color="#000000"
        />

        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0.4} intensity={0.45} radius={0.6} />
          <Noise opacity={0.04} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}