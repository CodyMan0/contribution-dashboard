"use client";

import { motion } from "framer-motion";
import { featuredContributions } from "@/data/contributions";

const categoryColors = {
  work: { bg: "bg-accent-light/20", text: "text-accent-deep", label: "업무 성과" },
  people: { bg: "bg-people-gold/10", text: "text-people-gold", label: "사람 영향" },
  growth: { bg: "bg-growth-green/10", text: "text-growth-green", label: "개인 성장" },
};

const icons: Record<string, React.ReactNode> = {
  clock: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  search: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  users: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  layout: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  ),
  heart: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
};

export default function FeaturedCards() {
  return (
    <section className="py-20 px-6 bg-white relative overflow-hidden" id="featured">
      {/* 대격자 그리드 */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">핵심 기여</h2>
          <p className="text-text-secondary">숫자 뒤에 숨겨진 이야기들</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredContributions.map((item, i) => {
            const colors = categoryColors[item.category];
            return (
              <motion.div
                key={i}
                className="bg-card-bg rounded-2xl border border-card-border p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {/* 헤더 */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-xl ${colors.bg} ${colors.text}`}>
                    {icons[item.icon]}
                  </div>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${colors.bg} ${colors.text}`}>
                    {colors.label}
                  </span>
                </div>

                {/* 제목 */}
                <h3 className="font-bold text-text-primary text-lg mb-2">{item.title}</h3>

                {/* Before → After */}
                <div className="flex items-center gap-2 mb-3 py-2.5 px-3 bg-bg-primary rounded-xl">
                  <span className="text-sm text-text-secondary line-through">{item.before}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-accent-medium shrink-0">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm font-bold text-text-primary">{item.after}</span>
                  <span className="ml-auto font-mono text-xs font-bold text-accent-strong bg-accent-light/30 px-1.5 py-0.5 rounded">
                    {item.improvement}
                  </span>
                </div>

                {/* 설명 */}
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
