import { Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

interface GiantNumberInputProps {
  id: string;
  label: string;
  hideLabel?: boolean;
  value: number;
  onChange: (val: number) => void;
  min: number;
  max: number;
  sliderMax?: number;
  step: number;
  prefix?: string;
  suffix?: string;
  allowDecimal?: boolean;
  isDark: boolean;
  helperText?: string;
  rightSlot?: React.ReactNode;
}

export function GiantNumberInput({
  id,
  label,
  hideLabel = false,
  value,
  onChange,
  min,
  max,
  sliderMax,
  step,
  prefix,
  suffix,
  allowDecimal = false,
  isDark,
  helperText,
  rightSlot,
}: GiantNumberInputProps) {
  const [rawText, setRawText] = useState<string>(String(value));
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      setRawText(allowDecimal ? String(Number(value.toFixed(2))) : String(Math.round(value)));
    }
  }, [value, isFocused, allowDecimal]);

  const effectiveSliderMax = sliderMax ?? max;
  const clampedForSlider = Math.min(effectiveSliderMax, Math.max(min, value));
  const progressPct =
    effectiveSliderMax > min
      ? ((clampedForSlider - min) / (effectiveSliderMax - min)) * 100
      : 0;

  const trackBg = isDark
    ? `linear-gradient(to right, #A3FF12 0%, #A3FF12 ${progressPct}%, rgba(255,255,255,0.12) ${progressPct}%, rgba(255,255,255,0.12) 100%)`
    : `linear-gradient(to right, #72C400 0%, #72C400 ${progressPct}%, rgba(13,20,10,0.12) ${progressPct}%, rgba(13,20,10,0.12) 100%)`;

  const handleTextChange = (text: string) => {
    const normalized = text.replace(',', '.');
    setRawText(text);
    if (normalized === '' || normalized === '.') {
      onChange(min);
      return;
    }
    const parsed = Number(normalized);
    if (!Number.isNaN(parsed)) {
      onChange(Math.min(max, Math.max(min, parsed)));
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    const parsed = Number(rawText.replace(',', '.'));
    if (Number.isNaN(parsed) || rawText.trim() === '') {
      onChange(min);
      setRawText(String(min));
    } else {
      const clamped = Math.min(max, Math.max(min, parsed));
      onChange(clamped);
      setRawText(allowDecimal ? String(Number(clamped.toFixed(2))) : String(Math.round(clamped)));
    }
  };

  const nudge = (delta: number) => {
    const next = Math.min(max, Math.max(min, Number((value + delta).toFixed(2))));
    onChange(next);
  };

  return (
    <div className={hideLabel ? 'pt-1 pb-4 sm:pb-5' : 'py-4 sm:py-5'}>
      {/* Top row: thin label + optional segmented unit slot */}
      {!hideLabel && (
        <div className="mb-2 flex items-center justify-between gap-3">
          <label
            htmlFor={id}
            className="text-[13px] font-medium tracking-tight text-black/60 dark:text-white/60"
          >
            {label}
          </label>
          {rightSlot}
        </div>
      )}

      {/* Main Giant Value Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-baseline gap-1.5">
          {prefix && (
            <span className="font-display text-xl font-light text-black/45 dark:text-white/45 sm:text-2xl">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode={allowDecimal ? 'decimal' : 'numeric'}
            value={rawText}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            onChange={(e) => handleTextChange(e.target.value)}
            aria-label={label}
            className="font-display w-full min-w-0 bg-transparent text-[30px] font-normal leading-none tracking-tight text-[#0D140A] tabular-nums focus:outline-none dark:text-[#F4F9F1] sm:text-[34px]"
          />
          {suffix && (
            <span className="shrink-0 font-display text-lg font-light text-black/45 dark:text-white/45 sm:text-xl">
              {suffix}
            </span>
          )}
        </div>

        {/* Thumb-friendly +/- Steppers (>=44px hitbox) */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => nudge(-step)}
            disabled={value <= min}
            aria-label={`${label} -`}
            className="liquid-glass-subtle flex h-11 w-11 items-center justify-center rounded-full text-black/70 transition-all duration-150 hover:border-[#6BB800]/50 hover:text-black active:scale-95 disabled:opacity-30 dark:text-white/75 dark:hover:border-[#A3FF12]/50 dark:hover:text-[#A3FF12]"
          >
            <Minus className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => nudge(step)}
            disabled={value >= max}
            aria-label={`${label} +`}
            className="liquid-glass-subtle flex h-11 w-11 items-center justify-center rounded-full text-black/70 transition-all duration-150 hover:border-[#6BB800]/50 hover:text-black active:scale-95 disabled:opacity-30 dark:text-white/75 dark:hover:border-[#A3FF12]/50 dark:hover:text-[#A3FF12]"
          >
            <Plus className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Ultra-thin neon lime slider */}
      <div className="relative mt-2 flex h-7 items-center">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full">
          <div className="h-full w-full" style={{ background: trackBg }} />
        </div>
        <input
          type="range"
          min={min}
          max={effectiveSliderMax}
          step={step}
          value={clampedForSlider}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={`${label} slider`}
          className="lime-slider relative z-10"
        />
      </div>

      {helperText && (
        <p className="mt-0.5 text-xs text-black/50 dark:text-white/50 tabular-nums">
          {helperText}
        </p>
      )}
    </div>
  );
}
