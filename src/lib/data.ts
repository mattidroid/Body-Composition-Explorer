
export interface BodyDataPoint {
  date: string;
  weight: number;
  fatMass: number;
  fatPercentage: number;
  visceralFat: number;
  fatFreeMass: number;
  fatFreeMassIndex: number;
  muscleMass: number;
  musclePercentage: number;
  skeletonMass: number;
  waterMass: number;
  waterPercentage: number;
  bmr: number;
  metabolismAge: number;
  sarcopeniaIndex: number;
  bmi: number;
}

export const rawData: BodyDataPoint[] = [
  {
    date: 'Jul 25',
    weight: 117.6,
    fatMass: 32.5,
    fatPercentage: 28,
    visceralFat: 0,
    fatFreeMass: 85.1,
    fatFreeMassIndex: 0,
    muscleMass: 81,
    musclePercentage: 69,
    skeletonMass: 45.3,
    waterMass: 58.4,
    waterPercentage: 50,
    bmr: 0,
    metabolismAge: 0,
    sarcopeniaIndex: 0,
    bmi: 35,
  },
  {
    date: 'Aug 25',
    weight: 115.3,
    fatMass: 31.2,
    fatPercentage: 27,
    visceralFat: 15,
    fatFreeMass: 84.1,
    fatFreeMassIndex: 24.5,
    muscleMass: 80,
    musclePercentage: 69,
    skeletonMass: 45.3,
    waterMass: 57.9,
    waterPercentage: 50,
    bmr: 2511,
    metabolismAge: 55,
    sarcopeniaIndex: 11.6,
    bmi: 34,
  },
  {
    date: 'Okt 25',
    weight: 112.1,
    fatMass: 30.7,
    fatPercentage: 27,
    visceralFat: 15,
    fatFreeMass: 81.4,
    fatFreeMassIndex: 23.7,
    muscleMass: 77.4,
    musclePercentage: 69,
    skeletonMass: 43.8,
    waterMass: 56.2,
    waterPercentage: 50,
    bmr: 2422,
    metabolismAge: 57,
    sarcopeniaIndex: 11,
    bmi: 33,
  },
  {
    date: 'Dez 25',
    weight: 108.4,
    fatMass: 27.2,
    fatPercentage: 25,
    visceralFat: 13,
    fatFreeMass: 81.2,
    fatFreeMassIndex: 23.7,
    muscleMass: 77.2,
    musclePercentage: 71,
    skeletonMass: 43.6,
    waterMass: 55.6,
    waterPercentage: 51,
    bmr: 2403,
    metabolismAge: 49,
    sarcopeniaIndex: 11,
    bmi: 32,
  },
  {
    date: 'Jan 26',
    weight: 107.7,
    fatMass: 27.7,
    fatPercentage: 26,
    visceralFat: 14,
    fatFreeMass: 80,
    fatFreeMassIndex: 23.3,
    muscleMass: 76.1,
    musclePercentage: 71,
    skeletonMass: 43.1,
    waterMass: 55,
    waterPercentage: 51,
    bmr: 2367,
    metabolismAge: 52,
    sarcopeniaIndex: 10.8,
    bmi: 32,
  },
  {
    date: 'Apr 26',
    weight: 103.8,
    fatMass: 22.6,
    fatPercentage: 22,
    visceralFat: 12,
    fatFreeMass: 81.2,
    fatFreeMassIndex: 23.7,
    muscleMass: 77.2,
    musclePercentage: 74,
    skeletonMass: 43.1,
    waterMass: 54.9,
    waterPercentage: 53,
    bmr: 2386,
    metabolismAge: 41,
    sarcopeniaIndex: 11,
    bmi: 31,
  },
];
