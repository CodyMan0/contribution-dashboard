"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

export default function FloatingPlane() {
  const [hovered, setHovered] = useState(false);
  const controls = useAnimationControls();

  const flyDiagonal = useCallback(async () => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    const h = typeof window !== "undefined" ? window.innerHeight : 800;

    const startX = w * 0.5 + Math.random() * w * 0.5;
    const startY = h + 60;
    const endX = startX - 250 - Math.random() * 350;
    const endY = -100;
    const duration = 10 + Math.random() * 6;

    controls.set({ x: startX, y: startY });
    await controls.start({
      x: endX,
      y: endY,
      transition: { duration, ease: "linear" },
    });

    flyDiagonal();
  }, [controls]);

  useEffect(() => {
    flyDiagonal();
  }, [flyDiagonal]);

  return (
    <motion.div
      className="fixed z-40 cursor-pointer"
      animate={controls}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ top: 0, left: 0 }}
    >
      {/* 툴팁 */}
      <motion.div
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap bg-white rounded-lg shadow-sm border border-card-border px-3 py-1.5 text-[11px] text-text-secondary"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
        transition={{ duration: 0.15 }}
      >
        블로그로 이동합니다
      </motion.div>

      <a
        href="https://www.lee2022.com/career/intro"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div style={{ transform: "rotate(-30deg)" }}>
        <motion.div
          className="opacity-60 hover:opacity-90 transition-opacity duration-300"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* 실제 종이비행기 - 삼각형 접기 형태 */}
          <svg width="52" height="52" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* 윗면 왼쪽 날개 (가장 밝은 큰 삼각형) */}
            <polygon points="50,5 5,50 50,45" fill="#f7f7f7" stroke="#d0d0d0" strokeWidth="0.4"/>
            {/* 윗면 오른쪽 날개 */}
            <polygon points="50,5 95,50 50,45" fill="#ededed" stroke="#c8c8c8" strokeWidth="0.4"/>
            {/* 아랫면 왼쪽 날개 (어두운 면) */}
            <polygon points="5,50 50,45 42,65" fill="#dcdcdc" stroke="#c0c0c0" strokeWidth="0.3"/>
            {/* 아랫면 오른쪽 날개 */}
            <polygon points="95,50 50,45 58,65" fill="#d0d0d0" stroke="#b8b8b8" strokeWidth="0.3"/>
            {/* 동체 (중앙 접힘) */}
            <polygon points="50,5 42,65 50,45 58,65" fill="#e4e4e4" stroke="#c0c0c0" strokeWidth="0.3"/>
            {/* 중심 접힘선 */}
            <line x1="50" y1="5" x2="50" y2="65" stroke="#b0b0b0" strokeWidth="0.6"/>
            {/* 왼쪽 날개 반사광 */}
            <polygon points="50,5 20,35 50,42" fill="white" fillOpacity="0.3"/>
            {/* 오른쪽 날개 미세 그림자 */}
            <polygon points="50,5 80,35 50,42" fill="#000000" fillOpacity="0.03"/>
          </svg>
        </motion.div>
        </div>
      </a>
    </motion.div>
  );
}
