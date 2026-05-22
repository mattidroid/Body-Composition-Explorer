export interface WorkoutSummary {
  month: string;
  tss: number;
  strengthHours: number;
  cardioHours: number;
  totalHours: number;
}

export const trainingHistory: WorkoutSummary[] = [
  { month: 'Aug 25', tss: 621, strengthHours: 1.0, cardioHours: 7.5, totalHours: 8.5 },
  { month: 'Sep 25', tss: 1354, strengthHours: 3.2, cardioHours: 18.2, totalHours: 21.4 },
  { month: 'Okt 25', tss: 1698, strengthHours: 4.5, cardioHours: 21.5, totalHours: 26.0 },
  { month: 'Nov 25', tss: 1480, strengthHours: 7.2, cardioHours: 16.8, totalHours: 24.0 },
  { month: 'Dez 25', tss: 1820, strengthHours: 6.8, cardioHours: 22.1, totalHours: 28.9 },
  { month: 'Jan 26', tss: 1540, strengthHours: 10.4, cardioHours: 15.2, totalHours: 25.6 },
  { month: 'Feb 26', tss: 1420, strengthHours: 11.2, cardioHours: 14.8, totalHours: 26.0 },
  { month: 'Mar 26', tss: 1680, strengthHours: 10.8, cardioHours: 18.2, totalHours: 29.0 },
  { month: 'Apr 26', tss: 820, strengthHours: 5.5, cardioHours: 9.2, totalHours: 14.7 },
];
