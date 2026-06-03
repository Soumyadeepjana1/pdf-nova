"use client";

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Primary gradient blob */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full animate-blob"
        style={{
          background: "radial-gradient(circle, rgba(79, 70, 229, 0.15) 0%, transparent 70%)",
        }}
      />
      {/* Secondary gradient blob */}
      <div
        className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full animate-blob"
        style={{
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, transparent 70%)",
          animationDelay: "2s",
        }}
      />
      {/* Accent gradient blob */}
      <div
        className="absolute bottom-20 right-1/4 w-[350px] h-[350px] rounded-full animate-blob"
        style={{
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)",
          animationDelay: "4s",
        }}
      />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Small floating particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-float" />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-secondary/30 rounded-full animate-float-slow" />
      <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-accent/40 rounded-full animate-float-fast" />
      <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-primary/20 rounded-full animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-accent/30 rounded-full animate-float-slow" style={{ animationDelay: "3s" }} />
    </div>
  );
}
