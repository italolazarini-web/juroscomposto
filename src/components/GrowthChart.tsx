import { useCallback, useId, useMemo, useRef, useState } from 'react';
import { formatCompactCurrency, Language, translations } from '../i18n/translations';
import { TimelinePoint } from '../utils/compoundInterest';

interface GrowthChartProps {
  points: TimelinePoint[];
  lang: Language;
  isDark: boolean;
}

export function GrowthChart({ points, lang, isDark }: GrowthChartProps) {
  const t = translations[lang];
  const gradientId = useId();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const width = 640;
  const height = 210;
  const padX = 12;
  const padTop = 18;
  const padBottom = 14;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const { totalPath, areaPath, investedPath, coords, maxVal, minVal } = useMemo(() => {
    if (points.length === 0) {
      return {
        totalPath: '',
        areaPath: '',
        investedPath: '',
        coords: [] as Array<{ x: number; yTotal: number; yInvested: number; point: TimelinePoint }>,
        maxVal: 100,
        minVal: 0,
      };
    }

    const max = Math.max(...points.map((p) => p.total), 1);
    const min = Math.min(...points.map((p) => p.invested), 0);
    const span = Math.max(max - min, 1);

    const mapped = points.map((p, idx) => {
      const ratioX = points.length === 1 ? 1 : idx / (points.length - 1);
      const x = padX + ratioX * innerW;
      const yTotal = padTop + innerH - ((p.total - min) / span) * innerH;
      const yInvested = padTop + innerH - ((p.invested - min) / span) * innerH;
      return { x, yTotal, yInvested, point: p };
    });

    const buildLine = (pts: Array<{ x: number; y: number }>) =>
      pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(' ');

    const tPath = buildLine(mapped.map((m) => ({ x: m.x, y: m.yTotal })));
    const iPath = buildLine(mapped.map((m) => ({ x: m.x, y: m.yInvested })));
    const baselineY = padTop + innerH;
    const aPath =
      mapped.length > 0
        ? `${tPath} L ${mapped[mapped.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${mapped[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`
        : '';

    return {
      totalPath: tPath,
      areaPath: aPath,
      investedPath: iPath,
      coords: mapped,
      maxVal: max,
      minVal: min,
    };
  }, [points, innerW, innerH]);

  const handlePointerMove = useCallback(
    (clientX: number) => {
      const el = svgRef.current;
      if (!el || coords.length === 0) return;
      const rect = el.getBoundingClientRect();
      const relX = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const ratio = rect.width > 0 ? relX / rect.width : 0;
      const idx = Math.round(ratio * (coords.length - 1));
      setActiveIndex(Math.max(0, Math.min(coords.length - 1, idx)));
    },
    [coords.length]
  );

  const inspectedCoord =
    activeIndex !== null && coords[activeIndex]
      ? coords[activeIndex]
      : coords[coords.length - 1];

  const limeStroke = isDark ? '#A3FF12' : '#5EA800';
  const principalStroke = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(13,20,10,0.24)';

  return (
    <div className="w-full select-none">
      {/* Header / Scrubbing readout */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 text-black/55 dark:text-white/55">
          <span className="font-medium text-black/75 dark:text-white/80">
            {t.growthProjection}
          </span>
          {inspectedCoord && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#3E7B00] dark:text-[#A3FF12] font-medium">
                {t.atStep(inspectedCoord.point.step, inspectedCoord.point.unitType)}:{' '}
                {formatCompactCurrency(inspectedCoord.point.total, lang)}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-4 text-[11px] text-black/50 dark:text-white/50">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[2px] w-3.5 rounded-full bg-[#5EA800] dark:bg-[#A3FF12]" />
            {t.totalLine}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[1.5px] w-3.5 border-b border-dashed border-black/35 dark:border-white/40" />
            {t.principalLine}
          </span>
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="relative w-full">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="h-44 w-full touch-none overflow-visible sm:h-52"
          onPointerDown={(e) => handlePointerMove(e.clientX)}
          onPointerMove={(e) => {
            if (e.buttons > 0 || e.pointerType === 'mouse') {
              handlePointerMove(e.clientX);
            }
          }}
          onPointerLeave={() => setActiveIndex(null)}
          role="img"
          aria-label={t.growthProjection}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isDark ? '#A3FF12' : '#76C802'}
                stopOpacity={isDark ? 0.28 : 0.24}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#A3FF12' : '#76C802'}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* Subtle horizontal hairline guides */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padTop + innerH * frac;
            return (
              <line
                key={frac}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(13,20,10,0.06)'}
                strokeWidth="1"
              />
            );
          })}

          {/* Area fill */}
          {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}

          {/* Principal line (dashed hairline) */}
          {investedPath && (
            <path
              d={investedPath}
              fill="none"
              stroke={principalStroke}
              strokeWidth="1.35"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          )}

          {/* Total wealth curve */}
          {totalPath && (
            <path
              d={totalPath}
              fill="none"
              stroke={limeStroke}
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: isDark ? 'drop-shadow(0 0 8px rgba(163, 255, 18, 0.45))' : 'none',
              }}
            />
          )}

          {/* Active inspection vertical hairline & point */}
          {inspectedCoord && activeIndex !== null && (
            <g>
              <line
                x1={inspectedCoord.x}
                y1={padTop}
                x2={inspectedCoord.x}
                y2={padTop + innerH}
                stroke={isDark ? 'rgba(163,255,18,0.35)' : 'rgba(77,139,0,0.3)'}
                strokeWidth="1"
              />
              <circle
                cx={inspectedCoord.x}
                cy={inspectedCoord.yInvested}
                r="3.5"
                fill={isDark ? '#0B0F0A' : '#FFFFFF'}
                stroke={principalStroke}
                strokeWidth="1.5"
              />
              <circle
                cx={inspectedCoord.x}
                cy={inspectedCoord.yTotal}
                r="5.5"
                fill={limeStroke}
                stroke={isDark ? '#060906' : '#FFFFFF'}
                strokeWidth="2"
              />
            </g>
          )}

          {/* End point anchor when idle */}
          {coords.length > 0 && activeIndex === null && (
            <circle
              cx={coords[coords.length - 1].x}
              cy={coords[coords.length - 1].yTotal}
              r="4.5"
              fill={limeStroke}
              stroke={isDark ? '#060906' : '#FFFFFF'}
              strokeWidth="2"
            />
          )}
        </svg>

        {/* Subtle min/max axis labels */}
        <div className="mt-1 flex items-center justify-between text-[11px] tabular-nums text-black/40 dark:text-white/35">
          <span>{formatCompactCurrency(minVal, lang)}</span>
          <span>{formatCompactCurrency(maxVal, lang)}</span>
        </div>
      </div>
    </div>
  );
}
