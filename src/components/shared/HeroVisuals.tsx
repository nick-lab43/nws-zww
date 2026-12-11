import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export function NetworkDiagram({ className = '' }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const nodes = svg.querySelectorAll('.network-node');
    const lines = svg.querySelectorAll('.network-line');

    gsap.fromTo(
      nodes,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.3 }
    );

    gsap.fromTo(
      lines,
      { opacity: 0, strokeDashoffset: 200 },
      { opacity: 0.4, strokeDashoffset: 0, duration: 1, stagger: 0.05, ease: 'power2.out', delay: 0.5 }
    );

    // Pulse animation for connection dots
    const dots = svg.querySelectorAll('.pulse-dot');
    dots.forEach((dot, i) => {
      gsap.to(dot, {
        opacity: 0.3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        delay: i * 0.4,
        ease: 'sine.inOut',
      });
    });
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 500 400"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Connection lines */}
      <g stroke="#00C26E" strokeWidth="1" strokeDasharray="4 4" opacity="0.4">
        <line className="network-line" x1="250" y1="80" x2="120" y2="160" />
        <line className="network-line" x1="250" y1="80" x2="380" y2="160" />
        <line className="network-line" x1="250" y1="80" x2="250" y2="200" />
        <line className="network-line" x1="120" y1="160" x2="80" y2="280" />
        <line className="network-line" x1="120" y1="160" x2="200" y2="280" />
        <line className="network-line" x1="380" y1="160" x2="300" y2="280" />
        <line className="network-line" x1="380" y1="160" x2="420" y2="280" />
        <line className="network-line" x1="250" y1="200" x2="250" y2="280" />
        <line className="network-line" x1="250" y1="200" x2="160" y2="320" />
        <line className="network-line" x1="250" y1="200" x2="340" y2="320" />
      </g>

      {/* Central node - Business */}
      <g className="network-node" transform="translate(250, 80)">
        <circle r="36" fill="#181818" stroke="#00C26E" strokeWidth="1.5" />
        <BuildingIcon x={-12} y={-12} />
        <text y="48" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontWeight="500">Business</text>
      </g>

      {/* Server node */}
      <g className="network-node" transform="translate(120, 160)">
        <circle r="28" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <ServerIcon x={-10} y={-10} />
        <text y="40" textAnchor="middle" fill="#7A7A7A" fontSize="9">Servers</text>
      </g>

      {/* Cloud node */}
      <g className="network-node" transform="translate(380, 160)">
        <circle r="28" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <CloudIcon x={-12} y={-10} />
        <text y="40" textAnchor="middle" fill="#7A7A7A" fontSize="9">Cloud</text>
      </g>

      {/* Database node */}
      <g className="network-node" transform="translate(250, 200)">
        <circle r="28" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <DatabaseIcon x={-10} y={-10} />
        <text y="40" textAnchor="middle" fill="#7A7A7A" fontSize="9">Database</text>
      </g>

      {/* Security node */}
      <g className="network-node" transform="translate(80, 280)">
        <circle r="24" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <ShieldIcon x={-9} y={-9} />
        <text y="36" textAnchor="middle" fill="#7A7A7A" fontSize="8">Security</text>
      </g>

      {/* Network node */}
      <g className="network-node" transform="translate(200, 280)">
        <circle r="24" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <WifiIcon x={-9} y={-9} />
        <text y="36" textAnchor="middle" fill="#7A7A7A" fontSize="8">Network</text>
      </g>

      {/* Analytics node */}
      <g className="network-node" transform="translate(300, 280)">
        <circle r="24" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <ChartIcon x={-9} y={-9} />
        <text y="36" textAnchor="middle" fill="#7A7A7A" fontSize="8">Analytics</text>
      </g>

      {/* Devices node */}
      <g className="network-node" transform="translate(420, 280)">
        <circle r="24" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <MonitorIcon x={-9} y={-9} />
        <text y="36" textAnchor="middle" fill="#7A7A7A" fontSize="8">Devices</text>
      </g>

      {/* Bottom row */}
      <g className="network-node" transform="translate(160, 320)">
        <circle r="20" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <text y="4" textAnchor="middle" fill="#7A7A7A" fontSize="8">App</text>
      </g>

      <g className="network-node" transform="translate(250, 340)">
        <circle r="20" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <text y="4" textAnchor="middle" fill="#7A7A7A" fontSize="8">Web</text>
      </g>

      <g className="network-node" transform="translate(340, 320)">
        <circle r="20" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
        <text y="4" textAnchor="middle" fill="#7A7A7A" fontSize="8">API</text>
      </g>

      {/* Pulse dots on lines */}
      <circle className="pulse-dot" cx="185" cy="120" r="3" fill="#00C26E" opacity="0.8" />
      <circle className="pulse-dot" cx="315" cy="120" r="3" fill="#00C26E" opacity="0.8" />
      <circle className="pulse-dot" cx="100" cy="220" r="2.5" fill="#00C26E" opacity="0.6" />
      <circle className="pulse-dot" cx="350" cy="220" r="2.5" fill="#00C26E" opacity="0.6" />
      <circle className="pulse-dot" cx="250" cy="240" r="2.5" fill="#00C26E" opacity="0.6" />
    </svg>
  );
}

export function ArchitectureDiagram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 350" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Layers */}
      <rect x="50" y="20" width="400" height="48" rx="12" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
      <text x="250" y="50" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontWeight="500">Business Strategy</text>

      <rect x="80" y="88" width="340" height="48" rx="12" fill="#181818" stroke="#00C26E" strokeWidth="1" opacity="0.8" />
      <text x="250" y="118" textAnchor="middle" fill="#00C26E" fontSize="12" fontWeight="500">IT Consulting</text>

      <rect x="110" y="156" width="280" height="48" rx="12" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
      <text x="250" y="186" textAnchor="middle" fill="#B5B5B5" fontSize="12" fontWeight="500">Infrastructure</text>

      <rect x="140" y="224" width="220" height="48" rx="12" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
      <text x="250" y="254" textAnchor="middle" fill="#B5B5B5" fontSize="12" fontWeight="500">Business Systems</text>

      <rect x="170" y="292" width="160" height="48" rx="12" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
      <text x="250" y="322" textAnchor="middle" fill="#7A7A7A" fontSize="12" fontWeight="500">Support</text>

      {/* Connection arrows */}
      <line x1="250" y1="68" x2="250" y2="88" stroke="#00C26E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="250" y1="136" x2="250" y2="156" stroke="#2B2B2B" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="250" y1="204" x2="250" y2="224" stroke="#2B2B2B" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="250" y1="272" x2="250" y2="292" stroke="#2B2B2B" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
}

export function EcosystemDiagram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 400" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Central hub */}
      <circle cx="250" cy="200" r="50" fill="#181818" stroke="#00C26E" strokeWidth="2" />
      <text x="250" y="195" textAnchor="middle" fill="#00C26E" fontSize="11" fontWeight="600">Next Web</text>
      <text x="250" y="210" textAnchor="middle" fill="#00C26E" fontSize="11" fontWeight="600">Solutions</text>

      {/* Industry nodes */}
      {[
        { x: 250, y: 60, label: 'Healthcare' },
        { x: 390, y: 120, label: 'Retail' },
        { x: 420, y: 280, label: 'Construction' },
        { x: 250, y: 340, label: 'Education' },
        { x: 80, y: 280, label: 'Hospitality' },
        { x: 110, y: 120, label: 'Property' },
      ].map((industry, i) => (
        <g key={i}>
          <line
            x1={250}
            y1={200}
            x2={industry.x}
            y2={industry.y}
            stroke="#2B2B2B"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx={industry.x} cy={industry.y} r="32" fill="#181818" stroke="#2B2B2B" strokeWidth="1" />
          <text x={industry.x} y={industry.y + 4} textAnchor="middle" fill="#B5B5B5" fontSize="9">{industry.label}</text>
        </g>
      ))}
    </svg>
  );
}

export function ProcessTimeline({ className = '', steps }: { className?: string; steps: string[] }) {
  return (
    <svg viewBox="0 0 700 120" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Main line */}
      <line x1="40" y1="40" x2="660" y2="40" stroke="#2B2B2B" strokeWidth="2" />
      {steps.map((step, i) => {
        const x = 40 + (i * (620 / (steps.length - 1)));
        return (
          <g key={i}>
            <circle cx={x} cy="40" r="12" fill="#181818" stroke="#00C26E" strokeWidth="1.5" />
            <text x={x} y="44" textAnchor="middle" fill="#00C26E" fontSize="10" fontWeight="600">{i + 1}</text>
            <text x={x} y="75" textAnchor="middle" fill="#B5B5B5" fontSize="10">{step}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* SVG Icons for nodes */
function BuildingIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22V2a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v20" /><path d="M18 22H4a2 2 0 0 1-2-2v-8h18v8a2 2 0 0 1-2 2Z" /><path d="M14 22v-4h-4v4" /><path d="M10 9h1" /><path d="M14 9h1" /><path d="M10 13h1" /><path d="M14 13h1" />
    </svg>
  );
}
function ServerIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="8" x="2" y="2" rx="2" /><path d="M6 6h.01" /><rect width="20" height="8" x="2" y="14" rx="2" /><path d="M6 18h.01" />
    </svg>
  );
}
function CloudIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19c0-1.7-1.3-3-3-3h-11a3 3 0 0 1-3-3c0-1.8 1.4-3.2 3.2-3.2.4 0 .7.1 1.1.2.5-1.8 2.2-3.2 4.2-3.2 2.5 0 4.5 2 4.5 4.5v.3c1.2.2 2.1 1.3 2.1 2.5" /><path d="M17.5 19H9a3 3 0 0 1-3-3" />
    </svg>
  );
}
function DatabaseIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}
function ShieldIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </svg>
  );
}
function WifiIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h.01" /><path d="M2 8.82a15 15 0 0 1 20 0" /><path d="M5 12.859a10 10 0 0 1 14 0" /><path d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
  );
}
function ChartIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}
function MonitorIcon({ x, y }: { x: number; y: number }) {
  return (
    <svg x={x} y={y} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5B5B5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  );
}
