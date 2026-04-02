"use client";

import { motion } from "framer-motion";

const principles = [
  {
    keyword: "First Hand Up",
    subtitle: "먼저 손 든다",
    description: "기다리지 않고 먼저 움직인다",
  },
  {
    keyword: "Depth",
    subtitle: "깊이",
    description: "표면이 아니라 근본을 판다",
  },
  {
    keyword: "Daily Reflect",
    subtitle: "매일 회고한다",
    description: "어제보다 나은 오늘을 만든다",
  },
  {
    keyword: "Gratitude Loop",
    subtitle: "감사 루프",
    description: "부족함을 인정하고, 다시 달린다",
  },
  {
    keyword: "Resilience",
    subtitle: "회복력",
    description: "넘어져도 다시 일어난다",
  },
  {
    keyword: "Cross Borders",
    subtitle: "경계를 넘는다",
    description: "직무의 벽을 넘어 필요한 곳에 기여한다",
  },
];

export default function Footer() {
  return (
    <>
      {/* 나의 원칙 섹션 */}
      <section className="min-h-dvh snap-start flex flex-col justify-center py-20 px-6 bg-white relative overflow-hidden" id="principles">
        {/* 대격자 그리드 */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">Mission · Vision · DNA</h2>
            <p className="text-xl text-text-primary font-medium mb-1">기술로 사람을 돕는다</p>
            <p className="text-text-secondary">&ldquo;이 사람이랑 일하면 편하다&rdquo;고 느끼게 하는 개발자</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                className="p-5 rounded-lg border border-card-border bg-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex items-center justify-center rounded-md text-[10px] leading-[1.4] font-medium px-[6px] py-[2px] bg-accent-strong text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-bold text-text-primary">{p.keyword}</h3>
                </div>
                <p className="text-sm text-accent-strong font-medium mb-1">{p.subtitle}</p>
                <p className="text-sm text-text-secondary">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="min-h-dvh snap-start flex flex-col justify-center py-20 px-6 bg-white relative overflow-hidden" id="contact">
        {/* 대격자 그리드 */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-accent-strong text-sm font-medium mb-3 tracking-wider uppercase">Coffee Chat</p>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 leading-tight">
              적재적소에 제가 필요한
              <br />
              조직이 있다고 믿습니다
            </h2>
            <p className="text-xl text-text-primary font-bold mb-3 max-w-xl mx-auto">
              기여로 말하는 개발자, 이주영입니다.
            </p>
            <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-xl mx-auto leading-relaxed">
              30분이면 충분합니다. 편하게 이야기 나눠요.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="https://github.com/CodyMan0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-accent-strong text-white font-medium hover:bg-accent-deep transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/brian0/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-accent-strong text-white font-medium hover:bg-accent-deep transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="mailto:hys83751952@gmail.com"
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-accent-strong text-white font-medium hover:bg-accent-deep transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
              </svg>
              Email
            </a>
            <a
              href="https://calendar.app.google/unYX9MhoYPRYkpqa7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl border border-accent-strong text-accent-strong font-medium hover:bg-accent-light transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              커피챗 예약
            </a>
          </motion.div>

          <motion.p
            className="text-sm text-text-secondary/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            이주영의 기여 지도 &copy; 2026 &mdash; Contribution Driven FE
          </motion.p>
        </div>
      </section>
    </>
  );
}
