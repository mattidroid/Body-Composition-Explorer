# Mounjaro Analytics Model Parameters

This file stores persistent physiological markers and model logic for Matt's body composition and training analytics.

## Physiological Baseline
- **Lean Mass (Fat-Free Mass):** ~81.2 kg (April 2026 Assessment)
- **Resting Pulse Baseline:** 52-54 bpm
- **HRV Baseline:** 25-30 ms

## Model Logic & Thresholds
- **Mounjaro Pulse Effect:** Anticipate +5-10 bpm shift when transitioning from 5.0mg to 15.0mg doses.
- **Travel Stress Factor:** Apply 5-8 bpm pulse "premium" during international travel periods.
- **Muscle Sparing Goal:** Maintain strength training volume at >10 hours/month when Fat % is < 22% to defend elite lean mass.
- **Target Weight Formula:** Achievable Weight = Lean Mass / (1 - Target Fat %). 
  - Athletic (15%): 95.5 kg
  - Fitness (18%): 99.0 kg
  - Healthy (20%): 101.5 kg

## Preferred Visual Aesthetic
- **Theme:** Clean Minimalism
- **Pallets:** Blue (Weight), Emerald (Muscle/Strength), Rose (Pulse), Indigo (HRV), Amber (TSS)
- **Chart Priority:** Dual-axis trends showing composition vs. physiological response.

## Integration Notes
- **Data Sources:** TrainingPeaks (Metrics + Workouts), Withings/Scale (Body Comp).
- **Processing:** Direct CSV parsing for weight, pulse, HRV, and TSS.
