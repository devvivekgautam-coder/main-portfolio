import React from 'react';

export class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to non-WebGL visual without crashing the UI
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export function WebGLFallbackVisual({ title = 'Interactive 3D Core', subtitle = 'Spatial WebGL fallback active' }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl"
      aria-label={title}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,215,0,0.16),rgba(192,192,192,0.08)_45%,transparent_72%)]" />
      <div className="relative flex flex-col items-center gap-3 text-center">
        <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#FFD700]/35 bg-zinc-950/70 shadow-[0_0_50px_rgba(255,215,0,0.18)]">
          <div className="h-28 w-28 animate-spin rounded-full border border-dashed border-[#C0C0C0]/50 [animation-duration:18s]" />
          <div className="absolute h-16 w-16 rotate-45 rounded-xl border border-[#FFD700]/60 bg-gradient-to-br from-[#FFD700]/25 via-[#B8860B]/20 to-[#C0C0C0]/25 backdrop-blur-md" />
        </div>
        <span className="font-mono-code text-xs tracking-widest text-[#FFED9C]/80 uppercase">
          {subtitle}
        </span>
      </div>
    </div>
  );
}
