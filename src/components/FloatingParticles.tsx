import React, { useMemo } from 'react';

export const FloatingParticles: React.FC = () => {
  const particles = useMemo(() => {
    const shapes = ['♥', '★', '●', '✿', '✦', '✧'];
    const colors = ['text-[#FFB7C5]', 'text-[#FFF4BD]', 'text-[#E6E6FA]', 'text-[#C1E1C1]'];
    
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      shape: shapes[i % shapes.length],
      color: colors[i % colors.length],
      size: 0.75 + (i * 0.13) % 1.5, // 0.75rem - 2.2rem
      left: `${(i * 17 + 7) % 96}%`,
      top: `${(i * 23 + 11) % 92}%`,
      delay: `${(i * 0.4) % 4}s`,
      duration: `${6 + ((i * 1.3) % 5)}s`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`particle ${p.color} font-bold opacity-60 select-none`}
          style={{
            fontSize: `${p.size}rem`,
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {p.shape}
        </span>
      ))}
    </div>
  );
};
