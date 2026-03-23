"use client";

import { motion } from "framer-motion";
import { milestones } from "@/data/contributions";

const typeStyles = {
  struggle: {
    bg: "bg-bg-secondary",
    border: "border-text-secondary/30",
    dot: "bg-text-secondary/50",
    label: "어려움",
  },
  breakthrough: {
    bg: "bg-people-gold/10",
    border: "border-people-gold/40",
    dot: "bg-people-gold",
    label: "전환점",
  },
  achievement: {
    bg: "bg-accent-light/20",
    border: "border-accent-medium/40",
    dot: "bg-accent-strong",
    label: "성과",
  },
};

export default function Timeline() {
  return (
    <section className="py-20 px-6 bg-bg-secondary/50" id="timeline">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">임팩트 타임라인</h2>
          <p className="text-text-secondary">
            광야에서 시작해, 한 걸음씩 기여의 여정을 걸어왔습니다.
          </p>
        </motion.div>

        {/* 범례 */}
        <div className="flex justify-center gap-6 mb-12">
          {(["struggle", "breakthrough", "achievement"] as const).map((type) => (
            <div key={type} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${typeStyles[type].dot}`} />
              <span className="text-sm text-text-secondary">{typeStyles[type].label}</span>
            </div>
          ))}
        </div>

        {/* 타임라인 */}
        <div className="relative">
          {/* 중앙 선 */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-card-border" />

          {milestones.map((milestone, i) => {
            const style = typeStyles[milestone.type];
            const isLeft = i % 2 === 0;
            const [y, m] = milestone.date.split("-");
            const dateLabel = `${y}.${m}`;

            return (
              <motion.div
                key={milestone.date}
                className={`relative flex items-start mb-8 md:mb-12 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.1 }}
              >
                {/* 도트 */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className={`w-4 h-4 rounded-full ${style.dot} ring-4 ring-bg-primary`} />
                </div>

                {/* 카드 */}
                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isLeft ? "md:pr-8 md:text-right" : "md:pl-8"
                  }`}
                >
                  <div className={`p-4 rounded-xl border ${style.border} ${style.bg}`}>
                    <div className={`flex items-center gap-2 mb-1 ${isLeft ? "md:justify-end" : ""}`}>
                      <span className="font-mono text-sm text-text-secondary">{dateLabel}</span>
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                        style={{
                          backgroundColor: `${style.dot.replace("bg-", "")}20`,
                        }}
                      >
                        {style.label}
                      </span>
                    </div>
                    <h3 className="font-bold text-text-primary text-lg">{milestone.title}</h3>
                    <p className="text-sm text-text-secondary mt-1">{milestone.description}</p>
                  </div>
                </div>

                {/* 반대편 빈 공간 (데스크탑) */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
