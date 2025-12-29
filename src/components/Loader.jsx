import { useProgress } from "@react-three/drei"
import { useEffect, useState } from "react"

export default function Loader() {
  const { active, progress } = useProgress()
  const [show, setShow] = useState(true)

  useEffect(() => {
    // If loading is done (progress 100) and not active, wait a bit then fade out
    if (!active && progress === 100) {
      const timeout = setTimeout(() => setShow(false), 1000) // 1s delay for drama
      return () => clearTimeout(timeout)
    }
  }, [active, progress])

  if (!show) return null

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-[#050101] flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out
      ${!active && progress === 100 ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Percentage Text */}
      <h1 className="text-[#f3e5d8] font-[Cinzel] text-6xl md:text-8xl mb-4 tracking-tighter animate-pulse">
        {Math.round(progress)}%
      </h1>

      {/* Luxury Loading Bar */}
      <div className="w-64 h-[1px] bg-[#4a0e16] relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-[#d4af37] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p className="text-[#d4af37] text-xs tracking-[0.5em] mt-4 uppercase font-bold">
        Decanting
      </p>
    </div>
  )
}