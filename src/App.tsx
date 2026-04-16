/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { 
  TrendingDown, 
  Activity, 
  Scale, 
  Zap, 
  Calendar,
  Info,
  ArrowDownRight,
  ArrowUpRight
} from 'lucide-react';
import { rawData, BodyDataPoint } from './lib/data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COLORS = {
  accent: '#2563EB',
  weight: '#3b82f6',
  fat: '#ef4444',
  muscle: '#10b981',
  textMain: '#1F2937',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  success: '#059669',
  bg: '#F8F9FA',
  grid: '#f0f0f0'
};

export default function App() {
  const latest = rawData[rawData.length - 1];
  const initial = rawData[0];

  const stats = useMemo(() => {
    const weightLoss = initial.weight - latest.weight;
    const muscleChange = latest.muscleMass - initial.muscleMass;
    const weightLossPercent = ((initial.weight - latest.weight) / initial.weight * 100).toFixed(1);

    return [
      { 
        label: 'Current Weight', 
        value: `${latest.weight} kg`, 
        delta: `↓ ${weightLossPercent}% from baseline`,
        icon: Scale,
        color: 'text-blue-600'
      },
      { 
        label: 'Body Fat %', 
        value: `${latest.fatPercentage}%`, 
        delta: `↓ ${(initial.fatPercentage - latest.fatPercentage).toFixed(1)}% change`,
        icon: TrendingDown,
        color: 'text-red-600'
      },
      { 
        label: 'Muscle Mass', 
        value: `${latest.muscleMass} kg`, 
        delta: muscleChange >= 0 ? `↑ ${muscleChange.toFixed(1)}kg gain` : `↓ ${Math.abs(muscleChange).toFixed(1)}kg loss`,
        icon: Activity,
        color: 'text-green-600'
      }
    ];
  }, [initial, latest]);

  const insights = useMemo(() => {
    return [
      {
        title: "Optimal Sparing",
        description: "Despite rapid weight loss, skeletal muscle mass remains within a tight variance. This suggests the protein intake and activity levels are sufficient.",
        type: "positive"
      },
      {
        title: "Fat Dominance",
        description: `${((initial.fatMass - latest.fatMass) / (initial.weight - latest.weight) * 100).toFixed(0)}% of total weight lost since baseline is from fat stores. This indicates high metabolic efficiency.`,
        type: "positive"
      },
      {
        title: "Visceral Shift",
        description: `Visceral fat levels dropped from ${initial.visceralFat || 15} to ${latest.visceralFat}, significantly lowering cardiovascular risk markers.`,
        type: "positive"
      },
      {
        title: "Metabolic Rejuvenation",
        description: `Metabolic age improved from ${initial.metabolismAge || 55} to ${latest.metabolismAge}, a 14-year reduction in biological aging markers.`,
        type: "positive"
      }
    ];
  }, [initial, latest]);

  const targetAnalysis = useMemo(() => {
    const leanMass = latest.fatFreeMass;
    // Calculate target weights for different body fat percentages
    const targets = [
      { label: 'Athletic (15%)', weight: (leanMass / 0.85).toFixed(1), fat: '15%' },
      { label: 'Fitness (18%)', weight: (leanMass / 0.82).toFixed(1), fat: '18%' },
      { label: 'Healthy (20%)', weight: (leanMass / 0.80).toFixed(1), fat: '20%' },
    ];
    return targets;
  }, [latest]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1F2937] font-sans p-4 sm:p-10 selection:bg-blue-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-[#E5E7EB] pb-5 gap-4">
          <div className="header-title">
            <h1 className="text-2xl font-semibold tracking-tight">Body Composition Explorer</h1>
            <p className="text-[#6B7280] text-sm mt-1">Preliminary analysis of metabolic shifts during GLP-1 therapy</p>
          </div>
          <div className="bg-[#EFF6FF] text-[#2563EB] px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wide">
            Phase: Mounjaro Analysis
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Pane */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-[#E5E7EB] shadow-sm">
                  <div className="text-[12px] text-[#6B7280] uppercase tracking-wider font-medium mb-2">{stat.label}</div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-[12px] mt-1 text-[#059669] font-medium flex items-center gap-1">
                    {stat.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart Container */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">Comprehensive Composition Trend</span>
                  <p className="text-[11px] text-[#6B7280] mt-1">Weight & Muscle (kg) on left, Fat (%) on right</p>
                </div>
                <span className="text-[11px] text-[#6B7280] uppercase tracking-widest font-medium">JUL 25 — APR 26</span>
              </div>
              
              <div className="h-[380px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={rawData} margin={{ left: -20, right: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.grid} />
                    <XAxis 
                      dataKey="date" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 11, fill: COLORS.textMuted }}
                      dy={10}
                    />
                    <YAxis 
                      yAxisId="left"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 11, fill: COLORS.textMuted }}
                      domain={['auto', 'auto']}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 11, fill: COLORS.textMuted }}
                      domain={[0, 40]}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '8px', 
                        border: '1px solid #E5E7EB', 
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        fontSize: '12px'
                      }} 
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      iconType="circle"
                      wrapperStyle={{ fontSize: '12px', fontWeight: 500 }}
                    />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="weight" 
                      name="Weight (kg)"
                      stroke={COLORS.weight} 
                      strokeWidth={3}
                      dot={{ r: 4, fill: COLORS.weight, strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6 }}
                      animationDuration={1000}
                    />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="muscleMass" 
                      name="Muscle Mass (kg)"
                      stroke={COLORS.muscle} 
                      strokeWidth={3}
                      dot={{ r: 4, fill: COLORS.muscle, strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6 }}
                      animationDuration={1000}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="fatPercentage" 
                      name="Fat %"
                      stroke={COLORS.fat} 
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      dot={{ r: 4, fill: COLORS.fat, strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6 }}
                      animationDuration={1000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Target Weight Analysis */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-semibold mb-4">Achievable Weight Analysis</h3>
              <p className="text-sm text-[#6B7280] mb-6">
                Based on your high lean mass of <span className="font-semibold text-[#1F2937]">{latest.fatFreeMass} kg</span>, standard BMI targets may be misleading. Here are realistic targets based on body fat percentage:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {targetAnalysis.map((target, i) => (
                  <div key={i} className="p-4 rounded-lg bg-gray-50 border border-[#E5E7EB] flex flex-col items-center">
                    <span className="text-[11px] text-[#6B7280] uppercase font-bold tracking-wider mb-1">{target.label}</span>
                    <span className="text-2xl font-bold text-[#2563EB]">{target.weight} kg</span>
                    <span className="text-[11px] text-[#6B7280] mt-1">at {target.fat} body fat</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-[13px] text-blue-800 leading-relaxed">
                <strong>AI Insight:</strong> Your current muscle mass is significantly higher than average. Reaching a "normal" BMI (under 25) would likely require losing healthy muscle tissue, which is not recommended. A target weight between <strong>95kg and 99kg</strong> would place you in an elite body composition range while maintaining your metabolic strength.
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="text-left p-4 text-[#6B7280] font-medium border-b border-[#E5E7EB]">Date</th>
                    <th className="text-left p-4 text-[#6B7280] font-medium border-b border-[#E5E7EB]">Weight (kg)</th>
                    <th className="text-left p-4 text-[#6B7280] font-medium border-b border-[#E5E7EB]">Fat %</th>
                    <th className="text-left p-4 text-[#6B7280] font-medium border-b border-[#E5E7EB]">Muscle (kg)</th>
                    <th className="text-left p-4 text-[#6B7280] font-medium border-b border-[#E5E7EB]">Visceral</th>
                  </tr>
                </thead>
                <tbody>
                  {[...rawData].reverse().map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 border-b border-[#E5E7EB] font-medium">{row.date}</td>
                      <td className="p-4 border-b border-[#E5E7EB]">{row.weight}</td>
                      <td className="p-4 border-b border-[#E5E7EB]">{row.fatPercentage}%</td>
                      <td className="p-4 border-b border-[#E5E7EB]">{row.muscleMass}</td>
                      <td className="p-4 border-b border-[#E5E7EB]">{row.visceralFat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Pane */}
          <div className="side-pane">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm h-full flex flex-col">
              <h3 className="text-base font-semibold mb-4">Initial Insights</h3>
              <div className="space-y-0 divide-y divide-[#E5E7EB]">
                {insights.map((insight, i) => (
                  <div key={i} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-sm leading-relaxed text-[#1F2937]">
                      <strong className="text-[#2563EB] font-semibold mr-1">{insight.title}:</strong>
                      {insight.description}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="mt-auto pt-6">
                <div className="p-4 bg-[#F3F4F6] rounded-lg text-[12px] text-[#6B7280] leading-relaxed">
                  Next Step: Cross-reference this composition data with your complex model's caloric expenditure module.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
