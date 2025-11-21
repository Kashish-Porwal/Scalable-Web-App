import React from "react";
import { motion } from "framer-motion";

export const BackgroundBeams = ({ className }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
    </div>
  );
};

export const BackgroundGradient = ({ className, children }) => {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export const ShimmerButton = ({ children, className, ...props }) => {
  return (
    <button
      className={`relative inline-flex h-12 overflow-hidden rounded-lg p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 ${className}`}
      {...props}
    >
      <span className="absolute inset-[-1000%] animate-[shimmer_2s_linear_infinite] bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%]" />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-8 py-1 text-sm font-medium text-white backdrop-blur-xl">
        {children}
      </span>
    </button>
  );
};

export const AnimatedShinyText = ({ children, className }) => {
  return (
    <p
      className={`inline-flex animate-shimmer bg-[linear-gradient(110deg,#939393,45%,#1e293b,55%,#939393)] bg-[length:200%_100%] bg-clip-text text-4xl font-bold text-transparent ${className}`}
    >
      {children}
    </p>
  );
};

export const BorderBeam = ({ className, size = 200, duration = 15, anchor = 90, borderWidth = 1.5, colorFrom = "#ffaa40", colorTo = "#9c40ff" }) => {
  return (
    <div
      style={
        {
          "--size": size,
          "--duration": duration,
          "--anchor": anchor,
          "--border-width": borderWidth,
          "--color-from": colorFrom,
          "--color-to": colorTo,
        }
      }
      className={`pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent] ${className}`}
    >
      <div
        className={`absolute -top-[calc(var(--border-width)*1px)] -left-[calc(var(--border-width)*1px)] h-[calc(var(--size)*1px)] w-[calc(var(--size)*1px)] animate-border-beam rounded-[inherit] bg-[linear-gradient(to_right,var(--color-from),var(--color-to),transparent),linear-gradient(to_bottom,var(--color-to),var(--color-from))] bg-[length:50%_50%] [border:calc(var(--border-width)*1px)_solid_transparent] [mask-clip:padding-box,border-box] [mask-composite:intersect] [padding:calc(var(--border-width)*1px)]`}
      />
    </div>
  );
};

export const CardSpotlight = ({ children, className }) => {
  return (
    <motion.div
      className={`group relative overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 opacity-0 transition-opacity duration-500 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 group-hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export const Meteors = ({ number = 20 }) => {
  const meteors = new Array(number || 20).fill(true);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {meteors.map((el, idx) => {
        const left = Math.floor(Math.random() * (100 - -10) + -10);
        const delay = Math.random() * (0.8 - 0.2) + 0.2;
        const duration = Math.floor(Math.random() * (15 - 8) + 8); // Slower: 8-15 seconds
        const size = Math.random() * (8 - 4) + 4; // Random size between 4-8px
        return (
          <div
            key={"meteor" + idx}
            className="absolute animate-meteor-drop"
            style={{
              left: left + "%",
              top: "-20px",
              animationDelay: delay + "s",
              animationDuration: duration + "s",
              width: size * 2 + "px",
              height: size * 2 + "px",
            }}
          >
            {/* Drop shape with shine effect */}
            <div
              className="relative w-full h-full"
              style={{
                clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, hsl(var(--brand-from) / 0.85) 50%, hsl(var(--brand-to) / 0.7) 100%)",
                boxShadow: `
                  0 0 ${size * 2}px hsl(var(--brand-from) / 0.9),
                  0 0 ${size * 4}px hsl(var(--brand-to) / 0.7),
                  0 0 ${size * 6}px hsl(var(--brand-to) / 0.5),
                  inset 0 0 ${size}px rgba(255,255,255,0.6)
                `,
                filter: "blur(0.4px)",
              }}
          >
              {/* Shine overlay */}
              <div
                className="absolute top-0 left-0 w-full h-1/2"
                style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, transparent 100%)",
                  clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                }}
              />
            </div>
            {/* Glowing tail */}
            <div
              className="absolute top-full left-1/2 transform -translate-x-1/2"
              style={{
                width: "2px",
                height: size * 3 + "px",
                background: "linear-gradient(180deg, hsl(var(--brand-to) / 0.8) 0%, transparent 100%)",
                boxShadow: `0 0 ${size * 2}px hsl(var(--brand-to) / 0.6)`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

