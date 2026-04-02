"use client";

import { motion } from "framer-motion";
import { featuredContributions } from "@/data/contributions";

const categoryColors = {
  work: { label: "업무 성과" },
  people: { label: "사람 영향" },
  growth: { label: "개인 성장" },
};

const companyBadge = {
  futurism: { className: "bg-people-gold text-white", label: "퓨쳐리즘랩스" },
  opendoctor: { className: "bg-accent-strong text-white", label: "오픈닥터" },
};

export default function FeaturedCards() {
  return (
    <section className="min-h-dvh snap-start flex flex-col justify-center py-20 px-6 bg-white relative overflow-hidden" id="featured">
      {/* 대격자 그리드 */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">핵심 기여</h2>
          <p className="text-text-secondary">숫자 뒤에 숨겨진 이야기들</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {featuredContributions.map((item, i) => {
            const category = categoryColors[item.category];
            const company = companyBadge[item.company];
            return (
              <motion.div
                key={i}
                className="bg-white rounded-lg border border-card-border p-4 hover:shadow-[0px_2px_4px_0px_rgba(0,0,0,0.08)] transition-shadow duration-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {/* 뱃지 */}
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex items-center justify-center rounded-md text-[10px] leading-[1.4] font-medium px-[6px] py-[2px] ${company.className}`}>
                    {company.label}
                  </span>
                  <span className="inline-flex items-center justify-center rounded-md text-[10px] leading-[1.4] font-medium px-[6px] py-[2px] bg-text-secondary text-white">
                    {category.label}
                  </span>
                </div>

                {/* 제목 */}
                <h3 className="font-bold text-text-primary mb-2">{item.title}</h3>

                {/* Before → After */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-text-secondary line-through">{item.before}</span>
                  <span className="text-text-secondary">→</span>
                  <span className="text-sm font-bold text-text-primary">{item.after}</span>
                  <span className="ml-auto font-mono text-xs font-bold text-accent-strong bg-accent-light px-2 py-0.5 rounded-md">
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
