"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { skillRadar } from "@/data/contributions";

function RadarChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const size = 320;
  const center = size / 2;
  const maxRadius = 120;
  const levels = 4;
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
    const r = (d.value / 100) * maxRadius;
    return getPoint(i * angleSlice, r);
  });

  const dataPath = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg ref={svgRef} viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[320px] mx-auto">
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

      {/* 데이터 포인트 */}
      {dataPoints.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="4"
          fill="var(--accent-strong)"
          stroke="white"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.1 }}
        />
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
            className="text-[11px] fill-text-secondary"
          >
            {d.axis}
          </text>
        );
      })}

      {/* 값 표시 */}
      {skillRadar.map((d, i) => {
        const r = (d.value / 100) * maxRadius;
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
  );
}

// 성장 곡선 데이터 (월별 종합 기여도)
const growthData = [
  { month: "24.07", value: 70 },
  { month: "24.08", value: 45 },
  { month: "24.09", value: 55 },
  { month: "24.10", value: 40 },
  { month: "24.11", value: 40 },
  { month: "24.12", value: 35 },
  { month: "25.01", value: 85 },
  { month: "25.02", value: 55 },
  { month: "25.03", value: 75 },
  { month: "25.04", value: 55 },
  { month: "25.05", value: 90 },
  { month: "25.06", value: 95 },
  { month: "25.07", value: 50 },
  { month: "25.08", value: 60 },
  { month: "25.09", value: 55 },
  { month: "25.10", value: 65 },
  { month: "25.11", value: 80 },
  { month: "25.12", value: 65 },
  { month: "26.01", value: 95 },
  { month: "26.02", value: 55 },
  { month: "26.03", value: 50 },
];

function GrowthCurve() {
  const width = 600;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = 100;
  const points = growthData.map((d, i) => ({
    x: padding.left + (i / (growthData.length - 1)) * chartW,
    y: padding.top + chartH - (d.value / maxVal) * chartH,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${padding.top + chartH} L${points[0].x},${padding.top + chartH} Z`;

  // 피크 포인트 표시
  const peaks = [
    { idx: 6, label: "LCP 50%↓" },
    { idx: 11, label: "리포트 자동화" },
    { idx: 18, label: "CRM 완성" },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
      {/* 그리드 라인 */}
      {[0, 25, 50, 75, 100].map((v) => {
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

      {/* 피크 포인트 */}
      {peaks.map(({ idx, label }) => (
        <g key={idx}>
          <motion.circle
            cx={points[idx].x}
            cy={points[idx].y}
            r="5"
            fill="var(--accent-strong)"
            stroke="white"
            strokeWidth="2"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
          />
          <text
            x={points[idx].x}
            y={points[idx].y - 12}
            textAnchor="middle"
            className="text-[9px] font-mono font-bold fill-accent-deep"
          >
            {label}
          </text>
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
  );
}

export default function SkillRadar() {
  return (
    <section className="py-20 px-6 bg-white relative overflow-hidden" id="skills">
      {/* 대격자 그리드 */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(var(--accent-deep) 1px, transparent 1px), linear-gradient(90deg, var(--accent-deep) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">역량 & 성장 곡선</h2>
          <p className="text-text-secondary">프론트엔드에 뿌리를 두되, 필요하면 뭐든 합니다.</p>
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
            <p className="text-xs text-text-secondary/60 text-center mt-2">
              * 회고 기반 종합 기여도 (업무 + 사람 + 성장)
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
