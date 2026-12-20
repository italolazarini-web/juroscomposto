import { Moon, Sun } from 'lucide-react';

interface ThemeSwitchProps {
  isDark: boolean;
  onToggle: () => void;
  ariaLabel: string;
}

export function ThemeSwitch({ isDark, onToggle, ariaLabel }: ThemeSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={ariaLabel}
      onClick={onToggle}
      className={`group relative inline-flex h-11 w-[74px] shrink-0 items-center rounded-full p-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
        isDark
          ? 'bg-[#A3FF12]/16 border border-[#A3FF12]/45 shadow-[0_0_24px_-6px_rgba(163,255,18,0.45)]'
          : 'bg-black/[0.06] border border-black/[0.1] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* Track icons */}
      <span className="pointer-events-none flex w-full items-center justify-between px-2">
        <Sun
          className={`h-3.5 w-3.5 transition-opacity duration-200 ${
            isDark ? 'text-white/35 opacity-60' : 'text-[#447800] opacity-0'
          }`}
          strokeWidth={1.75}
        />
        <Moon
          className={`h-3.5 w-3.5 transition-opacity duration-200 ${
            isDark ? 'text-[#A3FF12] opacity-0' : 'text-black/40 opacity-70'
          }`}
          strokeWidth={1.75}
        />
      </span>

      {/* Sliding Thumb */}
      <span
        className={`absolute top-1 flex h-[34px] w-[34px] items-center justify-center rounded-full transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark
            ? 'translate-x-[30px] bg-[#A3FF12] text-[#070B05] shadow-[0_0_18px_rgba(163,255,18,0.75)]'
            : 'translate-x-0 bg-white text-[#10180D] shadow-[0_2px_8px_rgba(0,0,0,0.14)]'
        }`}
      >
        {isDark ? (
          <Moon className="h-4 w-4" strokeWidth={2} />
        ) : (
          <Sun className="h-4 w-4 text-[#4C8800]" strokeWidth={2} />
        )}
      </span>
    </button>
  );
}
