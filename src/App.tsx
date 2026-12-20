import { Download, Droplets, RotateCcw, WifiOff } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BrazilFlag, UsaFlag } from './components/Flags';
import { GiantNumberInput } from './components/GiantNumberInput';
import { GrowthChart } from './components/GrowthChart';
import { InstallAppModal } from './components/InstallAppModal';
import { ThemeSwitch } from './components/ThemeSwitch';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { usePWAInstall } from './hooks/usePWAInstall';
import { formatCurrency, Language, translations } from './i18n/translations';
import {
  calculateCompoundInterest,
  DurationUnit,
  RatePeriod,
} from './utils/compoundInterest';

const DEFAULT_STATE = {
  initialAmount: 1000,
  monthlyContribution: 500,
  ratePercent: 1.0,
  ratePeriod: 'monthly' as RatePeriod,
  durationValue: 24,
  durationUnit: 'months' as DurationUnit,
};

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verto_lang');
      if (saved === 'pt' || saved === 'en') return saved;
    }
    return 'pt';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verto_theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    }
    return true;
  });

  const [liquidGlass, setLiquidGlass] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('verto_liquid_glass') === 'true';
    }
    return false;
  });

  const [installModalOpen, setInstallModalOpen] = useState(false);

  const [initialAmount, setInitialAmount] = useState<number>(DEFAULT_STATE.initialAmount);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(
    DEFAULT_STATE.monthlyContribution
  );
  const [ratePercent, setRatePercent] = useState<number>(DEFAULT_STATE.ratePercent);
  const [ratePeriod, setRatePeriod] = useState<RatePeriod>(DEFAULT_STATE.ratePeriod);
  const [durationValue, setDurationValue] = useState<number>(DEFAULT_STATE.durationValue);
  const [durationUnit, setDurationUnit] = useState<DurationUnit>(DEFAULT_STATE.durationUnit);

  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('verto_theme', isDark ? 'dark' : 'light');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#060906' : '#F3F6F1');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle('ultra-glass', liquidGlass);
    localStorage.setItem('verto_liquid_glass', String(liquidGlass));
  }, [liquidGlass]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    localStorage.setItem('verto_lang', lang);
  }, [lang]);

  const t = translations[lang];

  const result = useMemo(
    () =>
      calculateCompoundInterest({
        initialAmount,
        monthlyContribution,
        ratePercent,
        ratePeriod,
        durationValue,
        durationUnit,
      }),
    [
      initialAmount,
      monthlyContribution,
      ratePercent,
      ratePeriod,
      durationValue,
      durationUnit,
    ]
  );

  const handleUnitChange = (nextUnit: DurationUnit) => {
    setDurationUnit(nextUnit);
    const maxMap: Record<DurationUnit, number> = {
      weeks: 520,
      months: 360,
      years: 50,
    };
    if (durationValue > maxMap[nextUnit]) {
      setDurationValue(maxMap[nextUnit]);
    }
  };

  const handleRatePeriodChange = (nextPeriod: RatePeriod) => {
    if (nextPeriod === ratePeriod) return;
    setRatePeriod(nextPeriod);
    if (nextPeriod === 'annual') {
      const annual = (Math.pow(1 + ratePercent / 100, 12) - 1) * 100;
      setRatePercent(Number(Math.min(200, annual).toFixed(2)));
    } else {
      const monthly = (Math.pow(1 + ratePercent / 100, 1 / 12) - 1) * 100;
      setRatePercent(Number(monthly.toFixed(2)));
    }
  };

  const handleReset = () => {
    setInitialAmount(DEFAULT_STATE.initialAmount);
    setMonthlyContribution(DEFAULT_STATE.monthlyContribution);
    setRatePercent(DEFAULT_STATE.ratePercent);
    setRatePeriod(DEFAULT_STATE.ratePeriod);
    setDurationValue(DEFAULT_STATE.durationValue);
    setDurationUnit(DEFAULT_STATE.durationUnit);
  };

  const durationSliderMax =
    durationUnit === 'weeks' ? 156 : durationUnit === 'months' ? 120 : 40;
  const durationMax =
    durationUnit === 'weeks' ? 520 : durationUnit === 'months' ? 360 : 50;

  const durationUnitLabel = (() => {
    const singular = durationValue === 1;
    if (durationUnit === 'weeks') return singular ? t.weekSingular : t.weekPlural;
    if (durationUnit === 'months') return singular ? t.monthSingular : t.monthPlural;
    return singular ? t.yearSingular : t.yearPlural;
  })();

  const applicationsLabel =
    result.monthlyApplicationsCount === 1
      ? t.applicationsSingular
      : t.applicationsPlural;

  const durationHelperText =
    durationUnit === 'weeks'
      ? `${t.equivalentTo} ${result.equivalentMonths.toFixed(1).replace('.', lang === 'pt' ? ',' : '.')} ${t.monthPlural} · ${result.monthlyApplicationsCount} ${applicationsLabel}`
      : `${result.monthlyApplicationsCount} ${applicationsLabel}`;

  const rateHelperText =
    ratePeriod === 'monthly'
      ? `${t.effectiveRate}: ${result.effectiveAnnualRatePercent.toFixed(2).replace('.', lang === 'pt' ? ',' : '.')}% ${t.rateAnnualLabel}`
      : `${t.effectiveRate}: ${result.effectiveMonthlyRatePercent.toFixed(2).replace('.', lang === 'pt' ? ',' : '.')}% ${t.rateMonthlyLabel}`;

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#F3F6F1] text-[#0D140A] transition-colors duration-200 dark:bg-[#060906] dark:text-[#F2F7EF]">
      {/* Ambient Liquid Lime Atmospheric Orbs + Ultra-Glass Refraction Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className={`absolute -left-28 -top-24 h-[380px] w-[380px] rounded-full blur-[110px] transition-all duration-500 sm:h-[520px] sm:w-[520px] ${
            liquidGlass
              ? 'animate-glass-drift bg-[#A3FF12]/38 dark:bg-[#A3FF12]/[0.22]'
              : 'bg-[#A3FF12]/20 dark:bg-[#A3FF12]/[0.11]'
          }`}
        />
        <div
          className={`absolute -bottom-36 -right-24 h-[360px] w-[360px] rounded-full blur-[120px] transition-all duration-500 sm:h-[480px] sm:w-[480px] ${
            liquidGlass
              ? 'animate-glass-drift bg-[#7CD900]/30 dark:bg-[#82EB00]/[0.18]'
              : 'bg-[#7CD900]/16 dark:bg-[#82EB00]/[0.09]'
          }`}
          style={{ animationDelay: '-6s' }}
        />
        {/* Crisp translucent caustic ribbon visible in Liquid Glass mode */}
        <div
          className={`absolute left-[18%] top-[28%] h-[260px] w-[64vw] max-w-[780px] -rotate-12 rounded-full blur-[72px] transition-opacity duration-500 ${
            liquidGlass ? 'opacity-100' : 'opacity-0'
          } bg-gradient-to-r from-[#A3FF12]/25 via-white/35 to-[#62D84E]/22 dark:from-[#A3FF12]/16 dark:via-emerald-300/10 dark:to-[#8CF014]/14`}
        />
        {/* Subtle hairline optical grid revealed in Liquid Glass mode */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            liquidGlass ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.06) 0, transparent 36%), radial-gradient(circle at 78% 72%, rgba(163,255,18,0.08) 0, transparent 40%), linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)'
              : 'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.65) 0, transparent 40%), radial-gradient(circle at 78% 72%, rgba(158,240,26,0.16) 0, transparent 42%), linear-gradient(to right, rgba(13,20,10,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,20,10,0.03) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 100% 100%, 64px 64px, 64px 64px',
          }}
        />
      </div>

      {/* Main Responsive Shell: Mobile-first ergonomics + spacious desktop presence */}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 pb-10 pt-3 sm:px-6 lg:px-10 lg:py-8">
        {/* Compact Top Bar (<=15% mobile height) */}
        <header className="mb-3 flex h-14 items-center justify-between gap-4 sm:mb-4">
          <div className="flex items-baseline gap-2.5 min-w-0">
            <span className="font-display text-2xl font-medium tracking-tight text-[#0D140A] whitespace-nowrap shrink-0 dark:text-[#F4F9F1]">
              {t.brand}
            </span>
            <span className="hidden text-xs text-black/45 whitespace-nowrap truncate dark:text-white/45 sm:inline">
              {t.subtitle}
            </span>
          </div>

          {/* Language Flags + On/Off Theme Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={t.switchLanguageLabel}
              className="liquid-glass-subtle inline-flex h-11 items-center rounded-full p-1"
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
                  lang === 'pt'
                    ? 'bg-[#0D140A] text-[#F4F9F1] shadow-sm dark:bg-[#A3FF12] dark:text-[#070B05]'
                    : 'text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white'
                }`}
              >
                <BrazilFlag className="h-4 w-4 shrink-0" />
                <span>PT</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
                  lang === 'en'
                    ? 'bg-[#0D140A] text-[#F4F9F1] shadow-sm dark:bg-[#A3FF12] dark:text-[#070B05]'
                    : 'text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white'
                }`}
              >
                <UsaFlag className="h-4 w-4 shrink-0" />
                <span>EN</span>
              </button>
            </div>

            <ThemeSwitch
              isDark={isDark}
              onToggle={() => setIsDark((prev) => !prev)}
              ariaLabel={isDark ? t.darkModeLabel : t.lightModeLabel}
            />
          </div>
        </header>

        {/* Compact Workspace Controls: Liquid Glass mode toggle + Desktop Download */}
        <div className="mb-4 flex flex-wrap items-center justify-end gap-2 sm:mb-6">
          <button
            type="button"
            onClick={() => setLiquidGlass((prev) => !prev)}
            aria-pressed={liquidGlass}
            aria-label={liquidGlass ? t.liquidGlassOnLabel : t.liquidGlassOffLabel}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
              liquidGlass
                ? 'border border-[#5EA800]/55 bg-[#A3FF12]/20 text-[#2E5E00] backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.75),0_0_24px_-6px_rgba(163,255,18,0.5)] dark:border-[#A3FF12]/50 dark:bg-[#A3FF12]/12 dark:text-[#C5FF66] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_0_28px_-6px_rgba(163,255,18,0.45)]'
                : 'liquid-glass-subtle text-black/70 hover:text-black dark:text-white/75 dark:hover:text-white'
            }`}
          >
            <Droplets
              className={`h-4 w-4 shrink-0 ${
                liquidGlass ? 'text-[#3E7B00] dark:text-[#A3FF12]' : ''
              }`}
              strokeWidth={1.75}
            />
            <span>{t.liquidGlass}</span>
          </button>

          <button
            type="button"
            onClick={() => setInstallModalOpen(true)}
            className="liquid-glass-subtle inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-medium text-black/75 transition-all duration-150 hover:border-[#6BB800]/50 hover:text-black whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] dark:text-white/80 dark:hover:border-[#A3FF12]/50 dark:hover:text-[#A3FF12]"
          >
            <Download className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{t.installDesktop}</span>
          </button>
        </div>

        {/* Main 2-Column Responsive Grid */}
        <main className="grid flex-1 grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-7">
          {/* LEFT / TOP ON MOBILE: Giant Total Focal Anchor + Breakdown + Curve */}
          <section
            aria-label={t.projectedTotal}
            className="liquid-glass relative overflow-hidden rounded-[28px] p-5 sm:p-8 lg:sticky lg:top-8 lg:col-span-7"
          >
            {/* Subtle diagonal caustic edge highlight revealed in ultra-glass mode */}
            <div
              aria-hidden="true"
              className="liquid-caustic-edge absolute inset-0 rounded-[28px] bg-[linear-gradient(125deg,rgba(255,255,255,0.22)_0%,transparent_28%,transparent_72%,rgba(163,255,18,0.12)_100%)] dark:bg-[linear-gradient(125deg,rgba(255,255,255,0.10)_0%,transparent_26%,transparent_74%,rgba(163,255,18,0.09)_100%)]"
            />
            {/* Specular inner lime aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#A3FF12]/18 blur-[65px] dark:bg-[#A3FF12]/14"
            />

            <div className="relative">
              <p className="text-[13px] font-medium tracking-tight text-black/55 dark:text-white/55">
                {t.projectedTotal}
              </p>

              {/* GIANT TOTAL DISPLAY */}
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="font-display break-all text-[38px] font-light leading-[1.04] tracking-[-0.03em] text-[#0D140A] tabular-nums dark:text-[#A3FF12] sm:text-[54px] xl:text-[62px]">
                  {formatCurrency(result.finalTotal, lang)}
                </h1>
              </div>

              {/* Clean Hairline 3-Metric Strip (frosted band in ultra-glass mode) */}
              <div className="liquid-frost-band -mx-5 mt-6 grid grid-cols-1 divide-y divide-black/[0.07] border-y border-black/[0.07] px-5 dark:divide-white/[0.08] dark:border-white/[0.08] sm:-mx-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
                <div className="py-3.5 sm:py-4 sm:pr-4">
                  <p className="text-xs text-black/50 dark:text-white/50">
                    {t.monthlyApplications}
                  </p>
                  <p className="font-display mt-1 text-xl font-normal tracking-tight text-[#0D140A] tabular-nums dark:text-[#F4F9F1] sm:text-2xl">
                    {result.monthlyApplicationsCount}{' '}
                    <span className="text-sm font-light text-black/55 dark:text-white/55">
                      {result.monthlyApplicationsCount === 1
                        ? t.monthSingular
                        : t.monthPlural}
                    </span>
                  </p>
                </div>

                <div className="py-3.5 sm:px-4 sm:py-4">
                  <p className="text-xs text-black/50 dark:text-white/50">
                    {t.totalInvested}
                  </p>
                  <p className="font-display mt-1 text-xl font-normal tracking-tight text-[#0D140A] tabular-nums dark:text-[#F4F9F1] sm:text-2xl">
                    {formatCurrency(result.totalInvested, lang)}
                  </p>
                </div>

                <div className="py-3.5 sm:py-4 sm:pl-4">
                  <p className="text-xs text-black/50 dark:text-white/50">
                    {t.compoundYield}
                  </p>
                  <p className="font-display mt-1 text-xl font-normal tracking-tight text-[#3E7B00] tabular-nums dark:text-[#A3FF12] sm:text-2xl">
                    +{formatCurrency(result.totalInterest, lang)}
                    <span className="ml-1.5 text-xs font-medium opacity-80">
                      ({result.yieldPercent.toFixed(1).replace('.', lang === 'pt' ? ',' : '.')}%)
                    </span>
                  </p>
                </div>
              </div>

              {/* Ultra-thin Liquid SVG Growth Chart */}
              <div className="mt-6">
                <GrowthChart points={result.points} lang={lang} isDark={isDark} />
              </div>
            </div>
          </section>

          {/* RIGHT / BOTTOM ON MOBILE: Giant Simple Input Controls */}
          <section
            aria-label={t.subtitle}
            className="liquid-glass relative overflow-hidden rounded-[28px] px-5 py-2 sm:px-8 sm:py-3 lg:col-span-5"
          >
            {/* Subtle diagonal caustic edge highlight revealed in ultra-glass mode */}
            <div
              aria-hidden="true"
              className="liquid-caustic-edge absolute inset-0 rounded-[28px] bg-[linear-gradient(145deg,rgba(255,255,255,0.20)_0%,transparent_30%,transparent_75%,rgba(163,255,18,0.11)_100%)] dark:bg-[linear-gradient(145deg,rgba(255,255,255,0.09)_0%,transparent_28%,transparent_76%,rgba(163,255,18,0.08)_100%)]"
            />
            <div className="relative divide-y divide-black/[0.065] dark:divide-white/[0.075]">
              {/* 1. Initial Deposit */}
              <GiantNumberInput
                id="initial-amount"
                label={t.initialDeposit}
                value={initialAmount}
                onChange={setInitialAmount}
                min={0}
                max={10000000}
                sliderMax={50000}
                step={100}
                prefix={t.currencySymbol}
                isDark={isDark}
              />

              {/* 2. Monthly Application */}
              <GiantNumberInput
                id="monthly-contribution"
                label={t.monthlyDeposit}
                value={monthlyContribution}
                onChange={setMonthlyContribution}
                min={0}
                max={1000000}
                sliderMax={10000}
                step={50}
                prefix={t.currencySymbol}
                isDark={isDark}
              />

              {/* 3. Interest Rate (% a.m. or % a.a.) */}
              <GiantNumberInput
                id="interest-rate"
                label={t.interestRate}
                value={ratePercent}
                onChange={setRatePercent}
                min={0}
                max={200}
                sliderMax={ratePeriod === 'monthly' ? 5 : 40}
                step={ratePeriod === 'monthly' ? 0.1 : 0.5}
                suffix="%"
                allowDecimal
                isDark={isDark}
                helperText={rateHelperText}
                rightSlot={
                  <div
                    role="group"
                    aria-label={t.interestRate}
                    className="liquid-glass-subtle inline-flex items-center rounded-full p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => handleRatePeriodChange('monthly')}
                      aria-pressed={ratePeriod === 'monthly'}
                      className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                        ratePeriod === 'monthly'
                          ? 'bg-[#0D140A] text-[#F4F9F1] dark:bg-[#A3FF12] dark:text-[#070B05]'
                          : 'text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white'
                      }`}
                    >
                      {t.rateMonthlyShort}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRatePeriodChange('annual')}
                      aria-pressed={ratePeriod === 'annual'}
                      className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                        ratePeriod === 'annual'
                          ? 'bg-[#0D140A] text-[#F4F9F1] dark:bg-[#A3FF12] dark:text-[#070B05]'
                          : 'text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white'
                      }`}
                    >
                      {t.rateAnnualShort}
                    </button>
                  </div>
                }
              />

              {/* 4. Time / Duration (Weeks | Months | Years) */}
              <div className="pt-4 sm:pt-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="duration-value"
                    className="text-[13px] font-medium tracking-tight text-black/60 dark:text-white/60"
                  >
                    {t.duration}
                  </label>

                  {/* Weeks | Months | Years segmented switch */}
                  <div
                    role="group"
                    aria-label={t.duration}
                    className="liquid-glass-subtle inline-flex items-center rounded-full p-0.5"
                  >
                    {(
                      [
                        { key: 'weeks', label: t.unitWeeks },
                        { key: 'months', label: t.unitMonths },
                        { key: 'years', label: t.unitYears },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => handleUnitChange(item.key)}
                        aria-pressed={durationUnit === item.key}
                        className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                          durationUnit === item.key
                            ? 'bg-[#0D140A] text-[#F4F9F1] dark:bg-[#A3FF12] dark:text-[#070B05]'
                            : 'text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <GiantNumberInput
                  id="duration-value"
                  label={t.duration}
                  hideLabel
                  value={durationValue}
                  onChange={(val) => setDurationValue(Math.max(1, Math.round(val)))}
                  min={1}
                  max={durationMax}
                  sliderMax={durationSliderMax}
                  step={1}
                  suffix={durationUnitLabel}
                  isDark={isDark}
                  helperText={durationHelperText}
                />
              </div>
            </div>

            {/* Subtle Reset Action Footer inside controls */}
            <div className="relative flex items-center justify-end border-t border-black/[0.065] py-3.5 dark:border-white/[0.075]">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-medium text-black/55 transition-colors hover:text-[#3E7B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] dark:text-white/55 dark:hover:text-[#A3FF12]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{t.reset}</span>
              </button>
            </div>
          </section>
        </main>
      </div>

      {/* Desktop Mac / Windows / Mobile Install & Share Modal */}
      <InstallAppModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        lang={lang}
        isInstallable={isInstallable}
        isInstalled={isInstalled}
        isIOS={isIOS}
        onInstall={install}
      />

      {/* Offline Status Toast */}
      {!isOnline && (
        <div
          role="status"
          className="liquid-glass fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-amber-800 dark:text-amber-300 whitespace-nowrap"
        >
          <WifiOff className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span>{t.offlineBanner}</span>
        </div>
      )}
    </div>
  );
}
