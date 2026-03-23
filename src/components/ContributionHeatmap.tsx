"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  months,
  getHeatmapData,
  getContributionsByMonth,
  categoryLabels,
  type Contribution,
} from "@/data/contributions";

const categories = ["work", "people", "growth"] as const;

const intensityColors: Record<string, string[]> = {
  work: ["#F0E8DC", "#F5D5A0", "#E8A849", "#C4622D", "#8B3A1F"],
  people: ["#F0E8DC", "#F5EDCF", "#E8D584", "#D4A84B", "#A67B2E"],
  growth: ["#F0E8DC", "#DEE8D5", "#B5D4A0", "#7A9E6D", "#4F7342"],
};

const categoryIcons: Record<string, string> = {
  work: "briefcase",
  people: "users",
  growth: "sprout",
};

function ContributionModal({
  month,
  items,
  onClose,
}: {
  month: string;
  items: Contribution[];
  onClose: () => void;
}) {
  const [y, m] = month.split("-");
  const label = `${y}년 ${parseInt(m)}월`;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-card-bg rounded-2xl shadow-xl border border-card-border max-w-lg w-full max-h-[80vh] overflow-y-auto p-6"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-text-primary">{label}의 기여</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-bg-secondary rounded-lg transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-text-secondary text-sm">이 달의 기록이 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-card-border bg-bg-primary"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="px-2 py-0.5 text-xs rounded-full font-medium"
                    style={{
                      backgroundColor: intensityColors[item.category][1],
                      color: intensityColors[item.category][4],
                    }}
                  >
                    {categoryLabels[item.category]}
                  </span>
                  {item.company && (
                    <span className="text-xs text-text-secondary">
                      {item.company === "futurism" ? "퓨쳐리즘랩스" : "오픈닥터"}
                    </span>
                  )}
                </div>
                <h4 className="font-semibold text-text-primary">{item.title}</h4>
                <p className="text-sm text-text-secondary mt-1">{item.description}</p>
                {item.metrics && (
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="text-text-secondary line-through">{item.metrics.before}</span>
                    <span className="text-accent-medium">→</span>
                    <span className="font-mono font-bold text-accent-strong">{item.metrics.after}</span>
                    {item.metrics.improvement && (
                      <span className="px-1.5 py-0.5 bg-accent-light/50 rounded text-xs font-mono font-bold text-accent-deep">
                        {item.metrics.improvement}
                      </span>
                    )}
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-1">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-bg-secondary rounded-full text-text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function ContributionHeatmap() {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const heatmapData = getHeatmapData();

  return (
    <section className="py-20 px-6" id="heatmap">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">기여 히트맵</h2>
          <p className="text-text-secondary">
            매달 쌓아온 기여의 밀도. 셀을 클릭하면 상세 내용을 볼 수 있어요.
          </p>
        </motion.div>

        {/* 범례 */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {categories.map((cat) => (
            <div key={cat} className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: intensityColors[cat][i] }}
                  />
                ))}
              </div>
              <span className="text-sm text-text-secondary">{categoryLabels[cat]}</span>
            </div>
          ))}
        </div>

        {/* 히트맵 그리드 */}
        <motion.div
          className="overflow-x-auto pb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="min-w-[700px]">
            {/* 월 헤더 */}
            <div className="flex mb-1">
              <div className="w-20 shrink-0" />
              {months.map((month) => {
                const m = parseInt(month.split("-")[1]);
                const y = month.split("-")[0].slice(2);
                return (
                  <div key={month} className="flex-1 text-center">
                    <span className="text-[10px] text-text-secondary/70">
                      {m === 1 ? `'${y}` : m % 2 === 1 ? `${m}` : ""}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* 카테고리 행 */}
            {categories.map((cat) => (
              <div key={cat} className="flex items-center mb-1">
                <div className="w-20 shrink-0 text-right pr-3">
                  <span className="text-xs text-text-secondary">{categoryLabels[cat]}</span>
                </div>
                {heatmapData.map((data) => {
                  const intensity = (data as unknown as Record<string, number>)[cat] || 0;
                  return (
                    <div key={data.month} className="flex-1 px-0.5">
                      <motion.button
                        className="w-full aspect-square rounded-[3px] cursor-pointer border border-transparent transition-all"
                        style={{
                          backgroundColor: intensityColors[cat][intensity],
                        }}
                        whileHover={{
                          scale: 1.3,
                          borderColor: intensityColors[cat][4],
                          zIndex: 10,
                        }}
                        onClick={() => setSelectedMonth(data.month)}
                        title={`${data.month} - ${categoryLabels[cat]}`}
                      />
                    </div>
                  );
                })}
              </div>
            ))}

            {/* 회사 구간 표시 */}
            <div className="flex mt-3">
              <div className="w-20 shrink-0" />
              <div className="flex flex-1">
                <div
                  className="border-t-2 border-accent-light pt-1 text-center"
                  style={{ width: `${(12 / 21) * 100}%` }}
                >
                  <span className="text-[10px] text-text-secondary">퓨쳐리즘랩스</span>
                </div>
                <div
                  className="border-t-2 border-accent-strong pt-1 text-center"
                  style={{ width: `${(9 / 21) * 100}%` }}
                >
                  <span className="text-[10px] text-text-secondary">오픈닥터</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 모달 */}
      {selectedMonth && (
        <ContributionModal
          month={selectedMonth}
          items={getContributionsByMonth(selectedMonth)}
          onClose={() => setSelectedMonth(null)}
        />
      )}
    </section>
  );
}
