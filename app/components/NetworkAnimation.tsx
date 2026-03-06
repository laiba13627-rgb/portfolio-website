'use client';

import { useEffect, useState } from 'react';

export default function NetworkAnimation() {
  const [nodes, setNodes] = useState<Array<{ x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate nodes on mount
    const generatedNodes = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setNodes(generatedNodes);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {/* SVG Network Lines */}
      <svg className="w-full h-full opacity-15" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {nodes.map((node, i) => {
          if (i === nodes.length - 1) return null;
          const nextNode = nodes[i + 1];
          return (
            <line
              key={`line-${i}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${nextNode.x}%`}
              y2={`${nextNode.y}%`}
              stroke="white"
              strokeWidth="1"
              opacity="0.4"
              className="animate-pulse"
              style={{ animationDelay: `${node.delay}s` }}
            />
          );
        })}
      </svg>
      
      {/* Animated Network Nodes */}
      <div className="absolute inset-0">
        {nodes.map((node, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/40 animate-pulse"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: '6px',
              height: '6px',
              transform: 'translate(-50%, -50%)',
              animationDelay: `${node.delay}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
            }}
          />
        ))}
      </div>
      
      {/* Additional floating dots */}
      <div className="absolute inset-0">
        {Array.from({ length: 15 }).map((_, i) => {
          // Use fixed values based on index to avoid hydration mismatch
          const left = ((i * 7) % 100);
          const top = ((i * 11) % 100);
          const delay = (i * 0.3) % 4;
          const size = 2 + (i % 3);
          
          return (
            <div
              key={`dot-${i}`}
              className="absolute rounded-full bg-white/20 animate-pulse"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${3 + (i % 2)}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

