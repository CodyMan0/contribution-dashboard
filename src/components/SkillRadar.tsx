"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { skillRadar } from "@/data/contributions";

function RadarChart() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const size = 320;
  const center = size / 2;
  const maxRadius = 120;
  const maxValue = 5;
  const levels = 5;
  const axes = skillRadar.length;
  const angleSlice = (Math.PI * 2) / axes;

  const getPoint = (angle: number, radius: number) => ({
    x: center + radius * Math.cos(angle - Math.PI / 2),
    y: center + radius * Math.sin(angle - Math.PI / 2),
  });

  const gridLevels = Array.from({ length: levels }, (_, i) => {
    const r = (maxRadius / levels) * (i + 1);
    const points = Array.from({ length: axes }, (_, j) => {
      const p = getPoint(j * angleSlice, r);
      return `${p.x},${p.y}`;
    }).join(" ");
    return points;
  });

  const dataPoints = skillRadar.map((d, i) => {
    const r = (d.value / maxValue) * maxRadius;
    return getPoint(i * angleSlice, r);
  });

  const dataPath = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const active = activeIdx !== null ? skillRadar[activeIdx] : null;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[320px] mx-auto">
        {/* 그리드 */}
        {gridLevels.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="var(--card-border)"
            strokeWidth="1"
            opacity={0.6}
          />
        ))}

        {/* 축 선 */}
        {skillRadar.map((_, i) => {
          const p = getPoint(i * angleSlice, maxRadius);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={p.x}
              y2={p.y}
              stroke="var(--card-border)"
              strokeWidth="1"
              opacity={0.4}
            />
          );
        })}

        {/* 데이터 영역 */}
        <motion.polygon
          points={dataPath}
          fill="var(--accent-medium)"
          fillOpacity={0.15}
          stroke="var(--accent-strong)"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: `${center}px ${center}px` }}
        />

        {/* 데이터 포인트 (호버 영역) */}
        {dataPoints.map((p, i) => (
          <g key={i} onMouseEnter={() => setActiveIdx(i)} onMouseLeave={() => setActiveIdx(null)}>
            {/* 투명한 넓은 히트 영역 */}
            <circle cx={p.x} cy={p.y} r="16" fill="transparent" className="cursor-pointer" />
            <motion.circle
              cx={p.x}
              cy={p.y}
              r={activeIdx === i ? 6 : 4}
              fill="var(--accent-strong)"
              stroke="white"
              strokeWidth="2"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            />
          </g>
        ))}

        {/* 라벨 */}
        {skillRadar.map((d, i) => {
          const p = getPoint(i * angleSlice, maxRadius + 24);
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-[11px] fill-text-secondary cursor-pointer"
              onMouseEnter={() => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              {d.axis}
            </text>
          );
        })}

        {/* 값 표시 */}
        {skillRadar.map((d, i) => {
          const r = (d.value / maxValue) * maxRadius;
          const p = getPoint(i * angleSlice, r + 14);
          return (
            <text
              key={`val-${i}`}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-[10px] font-mono font-bold fill-accent-strong"
            >
              {d.value}
            </text>
          );
        })}
      </svg>

      {/* 호버 툴팁 - 플로팅 카드 */}
      {active && activeIdx !== null && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-72 bg-white rounded-xl shadow-lg border border-card-border p-4 z-20"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-bold text-sm text-text-primary">{active.axis}</span>
            <span className="font-mono text-xs font-bold text-white bg-accent-strong px-2 py-0.5 rounded-full">{active.value}/5</span>
          </div>
          <div className="space-y-1.5">
            {active.rationale.map((r, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className={`inline-flex items-center justify-center rounded-md text-[10px] leading-[1.4] font-medium px-[6px] py-[2px] shrink-0 ${
                  r.company === "opendoctor"
                    ? "bg-accent-strong text-white"
                    : r.company === "futurism"
                    ? "bg-people-gold text-white"
                    : "bg-text-secondary text-white"
                }`}>
                  {r.company === "opendoctor" ? "오픈닥터" : r.company === "futurism" ? "퓨쳐리즘랩스" : "개인"}
                </span>
                <span className="text-xs text-text-secondary">{r.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

// 성장 곡선 데이터 (1~5점 기준)
type Company = "futurism" | "opendoctor" | "personal";
const growthData: { month: string; value: number; highlights: { text: string; company: Company }[] }[] = [
  { month: "24.07", value: 3, highlights: [{ text: "테더가이 플랫폼 출시", company: "futurism" }, { text: "첫 팀 협업 경험", company: "futurism" }] },
  { month: "24.08", value: 2, highlights: [{ text: "비전 시스템 기획 시작", company: "futurism" }, { text: "실무 코드 학습", company: "futurism" }] },
  { month: "24.09", value: 3, highlights: [{ text: "비전 시스템 MVP 완성", company: "futurism" }] },
  { month: "24.10", value: 2, highlights: [{ text: "비전 시스템 고도화", company: "futurism" }, { text: "기술 블로그 시작", company: "personal" }] },
  { month: "24.11", value: 2, highlights: [{ text: "크로스 브라우징 이슈 해결", company: "futurism" }, { text: "DND 동아리", company: "personal" }] },
  { month: "24.12", value: 1, highlights: [{ text: "연말 안정화", company: "futurism" }, { text: "항해 플러스 준비", company: "personal" }] },
  { month: "25.01", value: 4, highlights: [{ text: "LCP 50% 단축", company: "futurism" }, { text: "FSD 아키텍처 도입", company: "futurism" }] },
  { month: "25.02", value: 2, highlights: [{ text: "Axios 리프레시 토큰 최적화", company: "futurism" }] },
  { month: "25.03", value: 3, highlights: [{ text: "테스트 코드 첫 도입", company: "futurism" }, { text: "항해 플러스 수료", company: "personal" }] },
  { month: "25.04", value: 2, highlights: [{ text: "그래프 성능 60% 개선", company: "futurism" }] },
  { month: "25.05", value: 4, highlights: [{ text: "RBAC 권한 시스템 구축", company: "futurism" }, { text: "백엔드 CI/CD 구축", company: "futurism" }] },
  { month: "25.06", value: 5, highlights: [{ text: "리포트 자동화 480분→2분", company: "futurism" }, { text: "4곳 합격", company: "personal" }] },
  { month: "25.07", value: 2, highlights: [{ text: "오픈닥터 온보딩", company: "opendoctor" }] },
  { month: "25.08", value: 3, highlights: [{ text: "Flutter→Next.js 마이그레이션 설계", company: "opendoctor" }, { text: "Git 교육 세션", company: "opendoctor" }] },
  { month: "25.09", value: 2, highlights: [{ text: "개발 스펙 회의 도입", company: "opendoctor" }, { text: "QA 프로세스 혁신", company: "opendoctor" }] },
  { month: "25.10", value: 3, highlights: [{ text: "OPN 디자인 시스템 시작", company: "opendoctor" }, { text: "CSS 피드백 세션", company: "opendoctor" }] },
  { month: "25.11", value: 4, highlights: [{ text: "SEO 노출 2.8배, 클릭 7.5배 달성", company: "opendoctor" }] },
  { month: "25.12", value: 3, highlights: [{ text: "CRM 마이그레이션 진행", company: "opendoctor" }, { text: "사용성 회의 제안", company: "opendoctor" }] },
  { month: "26.01", value: 5, highlights: [{ text: "CRM 32개 기능 완성", company: "opendoctor" }, { text: "외주 750만원 직접 구현", company: "opendoctor" }] },
  { month: "26.02", value: 2, highlights: [{ text: "마이그레이션 임팩트 정량화", company: "opendoctor" }, { text: "보안 학습 시작", company: "personal" }] },
  { month: "26.03", value: 2, highlights: [{ text: "디자인 시스템 고도화", company: "opendoctor" }, { text: "기여 대시보드 구상", company: "personal" }] },
];

function GrowthCurve() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const width = 600;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = 5;
  const points = growthData.map((d, i) => ({
    x: padding.left + (i / (growthData.length - 1)) * chartW,
    y: padding.top + chartH - (d.value / maxVal) * chartH,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${padding.top + chartH} L${points[0].x},${padding.top + chartH} Z`;

  const active = activeIdx !== null ? growthData[activeIdx] : null;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        {/* 그리드 라인 */}
        {[1, 2, 3, 4, 5].map((v) => {
          const y = padding.top + chartH - (v / maxVal) * chartH;
          return (
            <g key={v}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="var(--card-border)"
                strokeWidth="1"
                opacity="0.5"
              />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" className="text-[10px] fill-text-secondary/50">
                {v}
              </text>
            </g>
          );
        })}

        {/* 영역 */}
        <motion.path
          d={areaPath}
          fill="var(--accent-medium)"
          fillOpacity="0.08"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* 라인 */}
        <motion.path
          d={linePath}
          fill="none"
          stroke="var(--accent-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* 데이터 포인트 (호버 영역) */}
        {points.map((p, i) => (
          <g key={i} onMouseEnter={() => setActiveIdx(i)} onMouseLeave={() => setActiveIdx(null)}>
            <circle cx={p.x} cy={p.y} r="12" fill="transparent" className="cursor-pointer" />
            <circle
              cx={p.x}
              cy={p.y}
              r={activeIdx === i ? 6 : 4}
              fill="var(--accent-strong)"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* X축 라벨 */}
        {growthData.map((d, i) => {
          if (i % 3 !== 0) return null;
          return (
            <text
              key={i}
              x={points[i].x}
              y={height - 5}
              textAnchor="middle"
              className="text-[9px] fill-text-secondary/60"
            >
              {d.month}
            </text>
          );
        })}
      </svg>

      {/* 호버 툴팁 */}
      {active && activeIdx !== null && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-64 bg-white rounded-xl shadow-lg border border-card-border p-4 z-20"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-bold text-sm text-text-primary">20{active.month}</span>
            <span className="font-mono text-xs font-bold text-white bg-accent-strong px-2 py-0.5 rounded-full">{active.value}/5</span>
          </div>
          <div className="space-y-1.5">
            {active.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className={`inline-flex items-center justify-center rounded-md text-[10px] leading-[1.4] font-medium px-[6px] py-[2px] shrink-0 ${
                  h.company === "opendoctor"
                    ? "bg-accent-strong text-white"
                    : h.company === "futurism"
                    ? "bg-people-gold text-white"
                    : "bg-text-secondary text-white"
                }`}>
                  {h.company === "opendoctor" ? "오픈닥터" : h.company === "futurism" ? "퓨쳐리즘랩스" : "개인"}
                </span>
                <span className="text-xs text-text-secondary">{h.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function SkillRadar() {
  return (
    <section className="min-h-dvh snap-start flex flex-col justify-center py-20 px-6 bg-white relative overflow-hidden" id="skills">
      {/* 대격자 그리드 */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">역량 & 성장 곡선</h2>
          <p className="text-text-secondary">실무 경험을 통해 쌓아온 역량과, 지금도 주도적으로 성장하고 있습니다.</p>
          <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-full bg-accent-light/50 text-xs text-accent-deep">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            차트의 점에 마우스를 올리면 근거를 확인할 수 있어요
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* 레이더 */}
          <motion.div
            className="bg-card-bg rounded-2xl border border-card-border p-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4 text-center">현재 역량</h3>
            <RadarChart />
            {/* 점수 기준 */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {[
                { score: 1, label: "학습 중" },
                { score: 2, label: "실무 적용" },
                { score: 3, label: "독립 설계" },
                { score: 4, label: "팀 영향" },
                { score: 5, label: "조직 임팩트" },
              ].map(({ score, label }) => (
                <span key={score} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-bg-secondary text-xs">
                  <span className="font-mono font-bold text-accent-strong">{score}</span>
                  <span className="text-text-secondary">{label}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* 성장 곡선 */}
          <motion.div
            className="bg-card-bg rounded-2xl border border-card-border p-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4 text-center">월별 기여 밀도</h3>
            <GrowthCurve />
            {/* 점수 기준 */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {[
                { score: 1, label: "학습 중" },
                { score: 2, label: "실무 적용" },
                { score: 3, label: "독립 설계" },
                { score: 4, label: "팀 영향" },
                { score: 5, label: "조직 임팩트" },
              ].map(({ score, label }) => (
                <span key={score} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-bg-secondary text-xs">
                  <span className="font-mono font-bold text-accent-strong">{score}</span>
                  <span className="text-text-secondary">{label}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
