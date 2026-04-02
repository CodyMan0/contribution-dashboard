"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function AnimatedCounter({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span className="font-mono text-4xl md:text-5xl font-bold text-accent-strong">
      {count}
      <span className="text-lg md:text-xl text-accent-medium">{suffix}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="min-h-dvh snap-start flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* 위도/경도 좌표 그리드 오버레이 */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="geo-grid" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="120" stroke="var(--accent-deep)" strokeWidth="0.5" />
              <line x1="0" y1="0" x2="120" y2="0" stroke="var(--accent-deep)" strokeWidth="0.5" />
            </pattern>
            <pattern id="geo-grid-major" x="0" y="0" width="360" height="360" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="360" stroke="var(--accent-deep)" strokeWidth="1" />
              <line x1="0" y1="0" x2="360" y2="0" stroke="var(--accent-deep)" strokeWidth="1" />
              {/* 교차점 십자 마커 */}
              <circle cx="0" cy="0" r="2" fill="var(--accent-deep)" />
              <circle cx="360" cy="0" r="2" fill="var(--accent-deep)" />
              <circle cx="0" cy="360" r="2" fill="var(--accent-deep)" />
              <circle cx="360" cy="360" r="2" fill="var(--accent-deep)" />
              {/* 좌표 눈금 */}
              <line x1="120" y1="0" x2="120" y2="6" stroke="var(--accent-deep)" strokeWidth="0.8" />
              <line x1="240" y1="0" x2="240" y2="6" stroke="var(--accent-deep)" strokeWidth="0.8" />
              <line x1="0" y1="120" x2="6" y2="120" stroke="var(--accent-deep)" strokeWidth="0.8" />
              <line x1="0" y1="240" x2="6" y2="240" stroke="var(--accent-deep)" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geo-grid)" />
          <rect width="100%" height="100%" fill="url(#geo-grid-major)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 text-center max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* 소개 라벨 */}
        <motion.div
          className="inline-block mb-6 px-4 py-1.5 bg-accent-strong rounded-full"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-sm font-medium text-white">Contribution Driven FE</span>
        </motion.div>

        {/* 이름 */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-text-primary mb-4 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          이주영의{" "}
          <span className="relative">
            <span className="relative z-10 text-accent-strong">기여 지도</span>
            <span className="absolute bottom-1 left-0 w-full h-3 bg-accent-medium -z-0" />
          </span>
        </motion.h1>

        {/* 부제 */}
        <motion.p
          className="text-xl md:text-2xl text-text-secondary mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          기술이 아닌 <strong className="text-text-primary">기여</strong>로 말하는 개발자.
          <br />
          코드 너머, 사람에게 닿은 순간들을 기록합니다.
        </motion.p>

        {/* 핵심 수치 */}
        <motion.div
          className="grid grid-cols-3 gap-6 md:gap-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex flex-col items-center">
            <AnimatedCounter end={17} suffix="개월" />
            <span className="text-sm text-text-secondary mt-1">꾸준한 회고</span>
          </div>
          <div className="flex flex-col items-center">
            <AnimatedCounter end={32} suffix="개" />
            <span className="text-sm text-text-secondary mt-1">기능 배포</span>
          </div>
          <div className="flex flex-col items-center">
            <AnimatedCounter end={7} suffix=".5x" />
            <span className="text-sm text-text-secondary mt-1">SEO 클릭 증가</span>
          </div>
        </motion.div>

        {/* 스크롤 유도 */}
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-sm text-text-secondary/60">스크롤하여 기여 여정 보기</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-accent-medium">
              <path d="M12 5v14M19 12l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
