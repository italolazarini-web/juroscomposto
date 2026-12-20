export type Language = 'pt' | 'en';

export interface TranslationCopy {
  brand: string;
  subtitle: string;
  projectedTotal: string;
  monthlyApplications: string;
  applicationsSingular: string;
  applicationsPlural: string;
  totalInvested: string;
  compoundYield: string;
  initialDeposit: string;
  monthlyDeposit: string;
  interestRate: string;
  rateMonthlyShort: string;
  rateAnnualShort: string;
  rateMonthlyLabel: string;
  rateAnnualLabel: string;
  duration: string;
  unitWeeks: string;
  unitMonths: string;
  unitYears: string;
  weekSingular: string;
  weekPlural: string;
  monthSingular: string;
  monthPlural: string;
  yearSingular: string;
  yearPlural: string;
  equivalentTo: string;
  effectiveRate: string;
  growthProjection: string;
  principalLine: string;
  totalLine: string;
  reset: string;
  currencySymbol: string;
  locale: string;
  currencyCode: 'BRL' | 'USD';
  darkModeLabel: string;
  lightModeLabel: string;
  switchLanguageLabel: string;
  liquidGlass: string;
  liquidGlassOnLabel: string;
  liquidGlassOffLabel: string;
  installDesktop: string;
  installModalTitle: string;
  installModalSubtitle: string;
  installNow: string;
  alreadyInstalled: string;
  macTitle: string;
  macSteps: string[];
  winTitle: string;
  winSteps: string[];
  iosTitle: string;
  iosSteps: string[];
  shareLinkLabel: string;
  copyLink: string;
  copied: string;
  close: string;
  offlineBanner: string;
  atStep: (step: number, unitType: 'week' | 'month') => string;
}

export const translations: Record<Language, TranslationCopy> = {
  pt: {
    brand: 'Verto',
    subtitle: 'Simulador de Juros Compostos',
    projectedTotal: 'Total acumulado',
    monthlyApplications: 'Aplicações em meses',
    applicationsSingular: 'aplicação mensal',
    applicationsPlural: 'aplicações mensais',
    totalInvested: 'Valor aplicado',
    compoundYield: 'Rendimento em juros',
    initialDeposit: 'Valor inicial',
    monthlyDeposit: 'Aplicação mensal',
    interestRate: 'Taxa de juros',
    rateMonthlyShort: '% a.m.',
    rateAnnualShort: '% a.a.',
    rateMonthlyLabel: 'ao mês',
    rateAnnualLabel: 'ao ano',
    duration: 'Tempo de investimento',
    unitWeeks: 'Semanas',
    unitMonths: 'Meses',
    unitYears: 'Anos',
    weekSingular: 'semana',
    weekPlural: 'semanas',
    monthSingular: 'mês',
    monthPlural: 'meses',
    yearSingular: 'ano',
    yearPlural: 'anos',
    equivalentTo: 'equivale a',
    effectiveRate: 'Taxa equivalente',
    growthProjection: 'Evolução do patrimônio',
    principalLine: 'Aplicado',
    totalLine: 'Total',
    reset: 'Restaurar padrão',
    currencySymbol: 'R$',
    locale: 'pt-BR',
    currencyCode: 'BRL',
    darkModeLabel: 'Ativar modo claro',
    lightModeLabel: 'Ativar modo escuro',
    switchLanguageLabel: 'Alterar idioma',
    liquidGlass: 'Liquid Glass',
    liquidGlassOnLabel: 'Desativar modo Liquid Glass',
    liquidGlassOffLabel: 'Ativar modo Liquid Glass',
    installDesktop: 'Baixar App',
    installModalTitle: 'Usar no Mac ou Windows',
    installModalSubtitle:
      'Instale o Verto como aplicativo nativo no desktop ou compartilhe o link para outras pessoas baixarem.',
    installNow: 'Instalar neste computador',
    alreadyInstalled: 'App já instalado neste dispositivo',
    macTitle: 'macOS (Safari / Chrome)',
    macSteps: [
      'No Safari: Arquivo → Adicionar ao Dock.',
      'No Chrome/Edge: clique no ícone de instalar na barra de endereço.',
    ],
    winTitle: 'Windows (Chrome / Edge)',
    winSteps: [
      'Clique no ícone de instalar (computador) à direita da barra de endereço.',
      'Ou abra o menu ⋮ → Instalar Verto.',
    ],
    iosTitle: 'iPhone / iPad',
    iosSteps: [
      'Toque em Compartilhar na barra do Safari.',
      'Escolha Adicionar à Tela de Início.',
    ],
    shareLinkLabel: 'Link para enviar e baixar',
    copyLink: 'Copiar link',
    copied: 'Copiado',
    close: 'Fechar',
    offlineBanner: 'Modo offline — o simulador continua funcionando normalmente.',
    atStep: (step, unitType) =>
      step === 0
        ? 'Início'
        : unitType === 'week'
          ? `Semana ${step}`
          : `Mês ${step}`,
  },
  en: {
    brand: 'Verto',
    subtitle: 'Compound Interest Simulator',
    projectedTotal: 'Projected total',
    monthlyApplications: 'Monthly deposits',
    applicationsSingular: 'monthly deposit',
    applicationsPlural: 'monthly deposits',
    totalInvested: 'Total principal',
    compoundYield: 'Compound interest',
    initialDeposit: 'Initial deposit',
    monthlyDeposit: 'Monthly contribution',
    interestRate: 'Interest rate',
    rateMonthlyShort: '% / mo',
    rateAnnualShort: '% / yr',
    rateMonthlyLabel: 'monthly',
    rateAnnualLabel: 'annual',
    duration: 'Investment horizon',
    unitWeeks: 'Weeks',
    unitMonths: 'Months',
    unitYears: 'Years',
    weekSingular: 'week',
    weekPlural: 'weeks',
    monthSingular: 'month',
    monthPlural: 'months',
    yearSingular: 'year',
    yearPlural: 'years',
    equivalentTo: 'equals',
    effectiveRate: 'Effective rate',
    growthProjection: 'Wealth trajectory',
    principalLine: 'Principal',
    totalLine: 'Total',
    reset: 'Reset defaults',
    currencySymbol: '$',
    locale: 'en-US',
    currencyCode: 'USD',
    darkModeLabel: 'Switch to light mode',
    lightModeLabel: 'Switch to dark mode',
    switchLanguageLabel: 'Switch language',
    liquidGlass: 'Liquid Glass',
    liquidGlassOnLabel: 'Disable Liquid Glass mode',
    liquidGlassOffLabel: 'Enable Liquid Glass mode',
    installDesktop: 'Get App',
    installModalTitle: 'Use on Mac or Windows',
    installModalSubtitle:
      'Install Verto as a standalone desktop app or send the link so others can install and use it.',
    installNow: 'Install on this device',
    alreadyInstalled: 'App already installed on this device',
    macTitle: 'macOS (Safari / Chrome)',
    macSteps: [
      'In Safari: File → Add to Dock.',
      'In Chrome/Edge: click the install icon in the address bar.',
    ],
    winTitle: 'Windows (Chrome / Edge)',
    winSteps: [
      'Click the install icon at the right edge of the address bar.',
      'Or open the menu ⋮ → Install Verto.',
    ],
    iosTitle: 'iPhone / iPad',
    iosSteps: [
      'Tap Share in the Safari toolbar.',
      'Choose Add to Home Screen.',
    ],
    shareLinkLabel: 'Shareable download link',
    copyLink: 'Copy link',
    copied: 'Copied',
    close: 'Close',
    offlineBanner: 'Offline mode — the simulator keeps working normally.',
    atStep: (step, unitType) =>
      step === 0
        ? 'Start'
        : unitType === 'week'
          ? `Week ${step}`
          : `Month ${step}`,
  },
};

export function formatCurrency(value: number, lang: Language): string {
  const { locale, currencyCode } = translations[lang];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCompactCurrency(value: number, lang: Language): string {
  const { locale, currencyCode } = translations[lang];
  if (Math.abs(value) >= 1_000_000) {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(value);
  }
  return formatCurrency(value, lang);
}
