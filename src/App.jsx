import Experience from "./components/Experience"
import Loader from "./components/Loader"


// 1. OPTIMIZED LUXURY CARD (Reduced blur cost for performance)
const Section = ({ title, subtitle, number, align = "center" }) => (
  <section
    className={`min-h-screen w-full flex flex-col justify-center px-6 md:px-20 py-20 relative z-10 
      ${align === "left"
        ? "items-start text-left"
        : align === "right"
        ? "items-end text-right"
        : "items-center text-center"
      }`}
  >
    {/* Background Number */}
    <div 
      className={`absolute top-1/2 -translate-y-1/2 text-[20vw] font-[Cinzel] text-white/[0.02] pointer-events-none select-none will-change-transform
      ${align === "left" ? "-right-20" : align === "right" ? "-left-20" : "left-1/2 -translate-x-1/2"}`}
    >
      {number}
    </div>

    {/* The Glass Card */}
    <div className="relative group max-w-xl">
      
      {/* Optimized Gradient (Static opacity change is faster than blur calculation) */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#4a0e16] to-[#a38085] rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
      
      {/* Main Container */}
      <div className="relative p-8 md:p-12 backdrop-blur-md bg-black/50 rounded-2xl border border-white/10 shadow-2xl overflow-hidden transition-transform duration-500 hover:scale-[1.01]">
        
        {/* Shine Effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <span className="text-[#d4af37] text-xs tracking-[0.4em] uppercase mb-6 block font-bold border-l-2 border-[#d4af37] pl-4">
          {subtitle}
        </span>
        
        <h2 className="text-4xl md:text-6xl font-[Cinzel] text-transparent bg-clip-text bg-gradient-to-b from-[#f3e5d8] to-[#a38085] mb-6 leading-tight">
          {title}
        </h2>
        
        <p className="text-gray-300 text-lg leading-relaxed font-light tracking-wide mix-blend-screen">
          Every drop tells a story of volcanic earth and ancient tradition. 
          A sensory journey that transcends time.
        </p>

      </div>
    </div>
  </section>
)

export default function App() {
  return (
    // FIX 1: Removed 'bg-black' so the bottle (which is behind) can be seen!
    <main className="w-full relative text-[#f3e5d8] overflow-x-hidden">

      <Loader />
      
      {/* 2. OPTIMIZED CINEMA FRAME (Fixed position, GPU accelerated) */}
      <div className="fixed inset-0 z-50 pointer-events-none border-[12px] border-[#0a0203] md:border-[18px] rounded-3xl will-change-transform"></div>
      <div className="fixed inset-4 z-50 pointer-events-none border border-white/5 rounded-2xl mix-blend-overlay"></div>
      
      {/* 3. OPTIMIZED NOISE (Removed complex blending mode for speed) */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* 3D BACKGROUND */}
      <Experience />

      {/* SCROLLABLE CONTENT */}
      <div className="relative z-10 w-full">
        
        {/* HERO SECTION */}
        <section className="h-screen flex flex-col items-center justify-center relative">
          <h1 className="text-[18vw] font-[Cinzel] text-white/[0.03] pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none blur-sm">
            1984
          </h1>

          <div className="relative z-20 text-center space-y-6">
            <div className="inline-block border-b border-[#d4af37]/50 pb-2 mb-4">
              <p className="text-xs tracking-[0.8em] text-[#d4af37] uppercase">Est. Sicily</p>
            </div>
            
            <h2 className="text-6xl md:text-8xl font-[Cinzel] text-[#f3e5d8] tracking-tighter drop-shadow-[0_0_30px_rgba(243,229,216,0.3)]">
              CHATEAU <br/> <span className="text-[#4a0e16] mix-blend-difference">NOIR</span>
            </h2>
            
            <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
              <div className="w-[1px] h-20 bg-gradient-to-b from-[#d4af37] to-transparent"></div>
              <p className="text-[10px] tracking-[0.5em] text-[#d4af37] uppercase opacity-80 animate-pulse">
                Scroll to Decant
              </p>
            </div>
          </div>
        </section>

        {/* CONTENT SECTIONS */}
        <Section align="right" subtitle="The Soil" title="Volcanic Roots" number="01" />
        <Section align="left" subtitle="The Craft" title="Double Oaked" number="02" />
        <Section align="center" subtitle="The Profile" title="Velvet Texture" number="03" />
        <Section align="right" subtitle="The Pairing" title="Rich Intensity" number="04" />
        <Section align="left" subtitle="The Legacy" title="98 Points" number="05" />

        {/* FINALE SECTION */}
        <section className="h-screen flex flex-col items-center justify-center relative z-10">
          <div className="absolute inset-0 bg-gradient-to-t from-[#4a0e16]/20 to-transparent pointer-events-none"></div>
          
          <h2 className="text-6xl md:text-9xl font-[Cinzel] text-transparent bg-clip-text bg-gradient-to-b from-white to-[#5c5c5c] mb-12 text-center tracking-tighter">
            ACQUIRE
          </h2>
          
          <button className="group relative px-16 py-6 bg-transparent border border-[#d4af37]/30 text-[#d4af37] font-[Cinzel] text-xl tracking-[0.2em] transition-all duration-500 hover:bg-[#d4af37] hover:text-black hover:border-transparent hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]">
            <span className="relative z-10">PRE-ORDER $450</span>
            <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </button>
        </section>

      </div>
    </main>
  )
}