
export interface DailyMetric {
  date: string;
  pulse?: number;
  hrv?: number;
  steps?: number;
  weight?: number;
  bmi?: number;
  notes?: string;
  sleepHours?: number;
}

// Manually extracted and structured data from the provided metrics.csv
export const dailyMetrics: DailyMetric[] = [
  { date: '2025-08-25', pulse: 54, hrv: 25, steps: 2354, weight: 117.5, notes: 'Mounjaro 2.5mg' },
  { date: '2025-08-26', pulse: 53, hrv: 27, steps: 2137, weight: 115.0 },
  { date: '2025-08-27', pulse: 55, hrv: 24, steps: 4428, weight: 117.0 },
  { date: '2025-08-28', pulse: 63, hrv: 25, steps: 6107, weight: 116.0 },
  { date: '2025-08-29', pulse: 54, hrv: 28, steps: 2263, weight: 117.0 },
  { date: '2025-08-30', pulse: 52, hrv: 30, steps: 6022, weight: 116.0 },
  { date: '2025-08-31', pulse: 52, hrv: 25, steps: 4787, weight: 116.0 },
  { date: '2025-09-01', pulse: 60, hrv: 18, steps: 9588, weight: 115.0, notes: 'Madrid' },
  { date: '2025-09-02', pulse: 56, hrv: 24, steps: 6793, notes: 'Madrid' },
  { date: '2025-09-03', pulse: 51, hrv: 27, steps: 3491, weight: 115.0 },
  { date: '2025-09-04', pulse: 52, hrv: 21, steps: 2170, weight: 115.0 },
  { date: '2025-09-05', pulse: 53, hrv: 29, steps: 2018, weight: 116.0 },
  { date: '2025-09-06', pulse: 52, hrv: 26, steps: 4876, weight: 115.0 },
  { date: '2025-09-07', pulse: 52, hrv: 25, steps: 4686, weight: 115.0 },
  { date: '2025-09-08', pulse: 52, hrv: 27, steps: 1925, weight: 115.0 },
  { date: '2025-09-09', pulse: 49, hrv: 23, steps: 5358, weight: 114.0 },
  { date: '2025-09-26', pulse: 52, hrv: 29, steps: 4046, weight: 113.8, notes: 'Mounjaro 5.0mg' },
  { date: '2025-10-31', pulse: 55, hrv: 25, steps: 3750, weight: 111.8, notes: 'Mounjaro 7.5mg' },
  { date: '2025-11-20', pulse: 55, hrv: 24, steps: 4110, weight: 109.9 },
  { date: '2025-12-05', pulse: 60, hrv: 19, steps: 3350, weight: 108.5, notes: 'Mounjaro 10.0mg' },
  { date: '2026-01-10', pulse: 62, hrv: 22, steps: 3080, weight: 108.6, notes: 'Mounjaro 12.5mg' },
  { date: '2026-02-13', pulse: 63, hrv: 17, steps: 2090, weight: 105.4, notes: 'Mounjaro 15.0mg' },
  { date: '2026-03-13', pulse: 60, hrv: 16, steps: 5782, weight: 104.1, notes: 'Mounjaro 7.5mg' },
  { date: '2026-04-13', pulse: 59, hrv: 21, steps: 2374, weight: 105.3 },
];

export const hrvPulseTrend = [
  { date: 'Aug 25', hrv: 26, pulse: 54 },
  { date: 'Sep 25', hrv: 25, pulse: 53 },
  { date: 'Okt 25', hrv: 22, pulse: 57 },
  { date: 'Nov 25', hrv: 19, pulse: 59 },
  { date: 'Dez 25', hrv: 19, pulse: 61 },
  { date: 'Jan 26', hrv: 18, pulse: 63 },
  { date: 'Feb 26', hrv: 18, pulse: 64 },
  { date: 'Mar 26', hrv: 17, pulse: 61 },
  { date: 'Apr 26', hrv: 21, pulse: 58 },
];
