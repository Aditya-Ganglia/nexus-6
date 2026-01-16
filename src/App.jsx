import { useState, useRef } from "react";

{/* Product details  */}
const SEGMENTS = [
  {
    id: "neural_core",
    name: "NEURAL_CORE",
    description: "Adaptive cognition engine for autonomous systems",
  },
  {
    id: "quantum_flux",
    name: "QUANTUM_FLUX",
    description: "Probabilistic state processing at quantum scale",
  },
  {
    id: "iso_metric",
    name: "ISO_METRIC",
    description: "High-fidelity spatial and temporal analysis",
  },
  {
    id: "synth_wave",
    name: "SYNTH_WAVE",
    description: "Synthetic signal generation and modulation",
  },
  {
    id: "vector_grid",
    name: "VECTOR_GRID",
    description: "Multi-dimensional vector orchestration layer",
  },
  {
    id: "aero_stim",
    name: "AERO_STIM",
    description: "Aerospace-grade simulation and stimulus control",
  },
];
 
{/* Mathematical Formula for creating Annulus Ring (6 segments, still static)  */}

const polarToCartesian = (cx, cy, r, angleDeg) => {
  const angleRad = (angleDeg - 90) * Math.PI / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
};

const describeAnnulusSegment = (
  cx,
  cy,
  rOuter,
  rInner,
  startAngle,
  endAngle
) => {
  const p1 = polarToCartesian(cx, cy, rOuter, startAngle);
  const p2 = polarToCartesian(cx, cy, rOuter, endAngle);
  const p3 = polarToCartesian(cx, cy, rInner, endAngle);
  const p4 = polarToCartesian(cx, cy, rInner, startAngle);

  return `
    M ${p1.x} ${p1.y}
    A ${rOuter} ${rOuter} 0 0 1 ${p2.x} ${p2.y}
    L ${p3.x} ${p3.y}
    A ${rInner} ${rInner} 0 0 0 ${p4.x} ${p4.y}
    Z
  `;
};

const getSegmentMidpoint = (cx, cy, r, startAngle, endAngle) => {
  const midAngle = (startAngle + endAngle) / 2;
  return {
    angle: midAngle,
    ...polarToCartesian(cx, cy, r, midAngle),
  };
};

{/* Main Function  */}
function App() {
  {/* Creating states for time for a grace period/delay  stay open nav bar*/}
  const closeTimerRef = useRef(null);
  const [activeSegment, setActiveSegment] = useState(null);
  const activeData = SEGMENTS.find(
  (segment) => segment.id === activeSegment
);
{/* For displaying nav bar left for left side segments and right for right side segments  */}
const activeIndex = SEGMENTS.findIndex(
  (segment) => segment.id === activeSegment
);
const panelSide =
  activeIndex >= 3 ? "left" : "right";
const scheduleClosePanel = () => {
  closeTimerRef.current = setTimeout(() => {
    setActiveSegment(null);
  }, 300); // grace period (ms)
};

const cancelClosePanel = () => {
  if (closeTimerRef.current) {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }
};

  if (activeSegment !== null) {
    console.log("Hovered segment:", activeSegment);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center font-nunito relative">
      
      {/* Orbital container */}
      <div className="absolute w-[80vh] h-[80vh] -translate-x-[1.1vw] relative">
        {/* SVG geometry layer */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          className="block"
        >
          {SEGMENTS.map((segment, i) => {
            const startAngle = i * 60;
            const endAngle = startAngle + 45;
            const isActive = activeSegment === segment.id;
            const dimmed = activeSegment !== null && !isActive;

            return (
              <g key={segment.id}>
                <path
                  d={describeAnnulusSegment(
                    50,
                    50,
                    48,
                    42,
                    startAngle,
                    endAngle
                  )}
                  fill="rgba(212, 175, 55, 0.08)"
                  stroke="rgba(212, 175, 55, 0.45)"
                  strokeWidth="0.5"
                  opacity={dimmed ? 0.4 : 1}
                  pointerEvents="visiblePainted"
                  onMouseEnter={() => {cancelClosePanel();setActiveSegment(segment.id)}}
                  onMouseLeave={() => {scheduleClosePanel();}}
                  style={{ transition: "opacity 0.25s ease-out" }}
                />
              </g>
            );
          })}
        </svg>
                
{/* Product labels */}
        
<div className="absolute inset-0 pointer-events-none z-10">
  {SEGMENTS.map((segment, i) => {
    const startAngle = i * 60;
    const endAngle = startAngle + 45;
    const midpoint = getSegmentMidpoint(
      50,
      50,
      52, // slightly outside ring for readability
      startAngle,
      endAngle
    );
    const isActive = activeSegment === segment.id;
    const dimmed = activeSegment !== null && !isActive;

    return (
      <div
        key={segment.id}
        className="absolute w-40 text-center"
        style={{
          left: `${midpoint.x}%`,
          top: `${midpoint.y}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
  className={`font-cinzel text-gold text-xs tracking-wider ${
    isActive ? "font-semibold" : "font-normal"
  }`}
  style={{
  opacity: dimmed ? 0.4 : 1,
  transition: "opacity 0.3s ease-out",
}}
>
  {segment.name}
</div>
        <div
  className={`mt-1 font-nunito text-[10px] text-techGray leading-tight ${
    isActive ? "font:semibold" : "font-normal"
  }`}
  style={{
  opacity: dimmed ? 0.3 : 0.8,
  transition: "opacity 0.35s ease-out",
}}
>
  {segment.description}
</div>
      </div>
    );
  })}
</div>
      </div>

      {/* Center Nexus */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div className="font-cinzel tracking-nexus text-gold text-xl">
          NEXUS-6
        </div>
      </div>
      {/* Side panel */}
{activeData && (
   <div
    className={`absolute top-1/2 -translate-y-1/2 w-[320px] ${
      panelSide === "right" ? "right-12" : "left-12"
    }`}
    onMouseEnter={cancelClosePanel}
    onMouseLeave={scheduleClosePanel}
  >
    <div className="border border-techGray/30 p-6 bg-black/40">
  <div className="text-[10px] uppercase tracking-[0.2em] text-techGray">
    Module
  </div>

  <div className="mt-2 font-cinzel text-gold text-base tracking-wider">
    {activeData.name}
  </div>

  <div className="mt-4 font-nunito text-sm text-techGray leading-relaxed">
    {activeData.description}
  </div>
</div>
  </div>
)}
    </div>
  );
}

export default App;
