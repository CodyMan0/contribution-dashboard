"use client";

import { motion } from "framer-motion";

const principles = [
  {
    keyword: "기여 중심적 사고",
    description: "기술이 아니라 사람을 돕기 위해 개발합니다",
  },
  {
    keyword: "고객의 불편을 해결하는 과정",
    description: "문제를 발견하고 해결하는 그 과정 자체를 좋아합니다",
  },
  {
    keyword: "넘어져도 다시 일어나는 회복력",
    description: "200곳 탈락에서 4곳 합격까지, 포기하지 않는 사람입니다",
  },
];

export default function Footer() {
  return (
    <>
      {/* 나의 원칙 섹션 */}
      <section className="py-20 px-6 bg-white relative overflow-hidden" id="principles">
        {/* 대격자 그리드 */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">나의 원칙</h2>
            <p className="text-text-secondary">코드 너머, 제가 믿는 가치들</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                className="text-center p-6 rounded-2xl border border-card-border bg-card-bg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent-light/30 flex items-center justify-center">
                  <span className="text-xl font-bold text-accent-strong">{i + 1}</span>
                </div>
                <h3 className="font-bold text-text-primary text-lg mb-2">
                  &ldquo;{p.keyword}&rdquo;
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="py-12 px-6 bg-accent-strong">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-white font-medium leading-relaxed">
            적재적소에 필요한 공동체가 있다고 생각합니다.
            <br />
            함께 일하고 싶다면, 아래 플랫폼으로 연락 주세요.
          </p>

          <div className="flex justify-center gap-3">
            <a
              href="https://github.com/CodyMan0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-accent-strong font-medium hover:bg-white/90 transition-colors text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/brian0/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-accent-strong font-medium hover:bg-white/90 transition-colors text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="mailto:hys83751952@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-accent-strong font-medium hover:bg-white/90 transition-colors text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
              </svg>
              Email
            </a>
          </div>

          <p className="text-sm text-white/70 mt-8">
            이주영의 기여 지도 &copy; 2026 &mdash; 기여로 말하는 개발자
          </p>
        </motion.div>
      </footer>
    </>
  );
}
