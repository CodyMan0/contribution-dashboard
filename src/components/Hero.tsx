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
    <span className="font-mono text-3xl md:text-4xl font-bold text-accent-strong">
      {count}
      <span className="text-lg md:text-xl text-accent-medium">{suffix}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent-light/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-growth-green/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-people-gold/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="relative z-10 text-center max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* 소개 라벨 */}
        <motion.div
          className="inline-block mb-6 px-4 py-1.5 bg-bg-secondary rounded-full border border-card-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-sm text-text-secondary">Frontend Developer</span>
        </motion.div>

        {/* 이름 */}
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-text-primary mb-4 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          이주영의{" "}
          <span className="relative">
            <span className="relative z-10 text-accent-strong">기여 지도</span>
            <span className="absolute bottom-1 left-0 w-full h-3 bg-accent-light/50 -z-0" />
          </span>
        </motion.h1>

        {/* 부제 */}
        <motion.p
          className="text-lg md:text-xl text-text-secondary mb-12 leading-relaxed"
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
