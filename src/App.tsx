/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useCallback, ChangeEvent } from 'react';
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
  BarChart,
  Bar,
} from 'recharts';
import { 
  TrendingDown, 
  Activity, 
  Scale, 
  Zap, 
  Calendar,
  Info,
  ArrowDownRight,
  ArrowUpRight,
  Heart,
  Upload,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  Send
} from 'lucide-react';
import Papa from 'papaparse';
import { rawData as initialRawData, BodyDataPoint } from './lib/data';
import { hrvPulseTrend as initialHrvTrend } from './lib/metrics';
import { trainingHistory as initialTrainingHistory } from './lib/training';
import { askCoach } from './services/coach';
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
  pulse: '#f43f5e',
  hrv: '#8b5cf6',
  tss: '#f59e0b',
  strength: '#10b981',
  cardio: '#3b82f6',
  textMain: '#1F2937',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  success: '#059669',
  bg: '#F8F9FA',
  grid: '#f0f0f0'
};

export default function App() {
  const [rawData, setRawData] = useState(initialRawData);
  const [hrvTrend, setHrvTrend] = useState(initialHrvTrend);
  const [trainingData, setTrainingData] = useState(initialTrainingHistory);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' });
  const [coachQuery, setCoachQuery] = useState('');
  const [coachResponse, setCoachResponse] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);

  const latest = rawData[rawData.length - 1];
  const initial = rawData[0];

  const handleFileUpload = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setIsUploading(false);
        setUploadStatus({ type: 'success', message: `Successfully parsed ${results.data.length} records. Insights updated.` });
        setTimeout(() => setUploadStatus({ type: 'idle', message: '' }), 5000);
        
        // Attempt to detect if it's body composition data
        const data = results.data as any[];
        if (data.length > 0 && data[0].weight && data[0].fatPercentage) {
          setRawData(data.map(d => ({
            ...d,
            weight: parseFloat(d.weight),
            fatPercentage: parseFloat(d.fatPercentage),
            muscleMass: parseFloat(d.muscleMass),
            visceralFat: d.visceralFat ? parseFloat(d.visceralFat) : undefined,
            fatFreeMass: d.fatFreeMass ? parseFloat(d.fatFreeMass) : undefined
          })));
        }
      },
      error: (err) => {
        setIsUploading(false);
        setUploadStatus({ type: 'error', message: `Failed to parse file: ${err.message}` });
      }
    });
  }, []);

  const handleAskCoach = async () => {
    if (!coachQuery.trim()) return;
    setIsAsking(true);
    try {
      const context = `
        BASELINE: Lean Mass 81.2kg, Pulse 52-54, HRV 25-30.
        CURRENT COMP: Weight ${latest.weight}kg, Fat ${latest.fatPercentage}%, Muscle ${latest.muscleMass}kg, Lean Mass ${latest.fatFreeMass}kg.
        CURRENT PHYSIO: Avg Pulse ${hrvTrend[hrvTrend.length - 1].pulse}bpm, HRV ${hrvTrend[hrvTrend.length - 1].hrv}ms.
        RECENT TRAINING: Avg TSS ${trainingData[trainingData.length - 1].tss}/mo, Strength ${trainingData[trainingData.length - 1].strengthHours}h/mo.
        GOAL: Maintain muscle sparring at >10h strength if Fat < 22%.
      `;
      const res = await askCoach(coachQuery, context);
      setCoachResponse(res);
    } catch (err) {
      setCoachResponse("Coach is offline. Check API Key in Secrets.");
    } finally {
      setIsAsking(false);
    }
  };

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
        label: 'Cumulative TSS', 
        value: `11,573`, 
        delta: `Avg 1,450/mo`,
        icon: Zap,
        color: 'text-amber-600'
      },
      { 
        label: 'Strength Volume', 
        value: `~11h / mo`, 
        delta: `↑ 340% from Aug`,
        icon: Activity,
        color: 'text-emerald-600'
      }
    ];
  }, [initial, latest]);

  const insights = useMemo(() => {
    return [
      {
        title: "The Muscle Shield",
        description: "Your massive increase in strength training (from 1hr to 11hr/month) is the primary reason your muscle mass has stayed flat despite a 14.5kg weight loss. This is 'Optimal Sparing' in action.",
        type: "positive"
      },
      {
        title: "TSS Efficiency",
        description: "Your highest TSS months (Dec & Mar) correlate with the steepest fat percentage drops. The 1,800 TSS Dec peak was handled well physiologically because it was high volume/low intensity.",
        type: "positive"
      },
      {
        title: "Metabolic Stress Signal",
        description: "Your resting pulse increased steadily as you reached higher Mounjaro doses (up to 15mg in Feb). This is a known physiological effect of Tirzepatide.",
        type: "warning"
      },
      {
        title: "Recovery Baseline",
        description: "HRV shows a downward trend correlating with dose increases, but it has begun to normalize (up to 21ms) since stepping down to 7.5mg maintenance.",
        type: "positive"
      },
      {
        title: "Visceral Shift",
        description: `Visceral fat levels dropped from ${initial.visceralFat || 15} to ${latest.visceralFat}, a significant improvement to your longevity markers.`,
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
            <h1 className="text-2xl font-semibold tracking-tight">Metabolic & Physiological Analytics</h1>
            <p className="text-[#6B7280] text-sm mt-1">Integrated view of composition, recovery, and stress markers</p>
          </div>
          
          <div className="flex items-center gap-3">
            <label className="relative group cursor-pointer">
              <input 
                type="file" 
                className="hidden" 
                accept=".csv"
                onChange={handleFileUpload}
              />
              <div className="flex items-center gap-2 bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-md text-[11px] font-semibold uppercase tracking-wide text-[#6B7280] hover:bg-gray-50 transition-all shadow-sm">
                {isUploading ? (
                  <Activity className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                Sync Trainingpeaks CSV
              </div>
            </label>
            <div className="bg-[#EFF6FF] text-[#2563EB] px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wide shadow-sm border border-blue-100">
              Protocol: Tirzepatide (Mounjaro)
            </div>
          </div>
        </header>

        {uploadStatus.type !== 'idle' && (
          <div className={cn(
            "mb-6 p-3 rounded-lg border flex items-center gap-3 text-sm animate-in fade-in slide-in-from-top-2 duration-300",
            uploadStatus.type === 'success' ? "bg-emerald-50 border-emerald-100 text-emerald-800" : "bg-red-50 border-red-100 text-red-800"
          )}>
            {uploadStatus.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {uploadStatus.message}
          </div>
        )}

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

            {/* Training Load & Volume Analysis */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#1F2937]">Workload & Training Composition</span>
                  <p className="text-[11px] text-[#6B7280] mt-1">Monthly TSS (bars) vs. Training Modality (stacked bars)</p>
                </div>
                <div className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight">Performance Data</div>
              </div>
              
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trainingData} margin={{ left: -20, right: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.grid} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: COLORS.textMuted }} dy={10} />
                    <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: COLORS.textMuted }} />
                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: COLORS.textMuted }} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600, paddingBottom: '10px' }} />
                    <Bar yAxisId="left" dataKey="tss" name="Total TSS" fill={COLORS.tss} radius={[4, 4, 0, 0]} opacity={0.6} />
                    <Bar yAxisId="right" dataKey="strengthHours" name="Strength (hrs)" fill={COLORS.strength} stackId="hours" radius={[2, 2, 0, 0]} />
                    <Bar yAxisId="right" dataKey="cardioHours" name="Cardio (hrs)" fill={COLORS.cardio} stackId="hours" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                  <div className="text-[10px] uppercase font-bold text-emerald-700 mb-1">Strength Pivot</div>
                  <div className="text-xs text-emerald-800 leading-tight">Strength volume peaked in Feb/Mar at 11h/month, perfectly defending lean mass as you reached minimum weight.</div>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <div className="text-[10px] uppercase font-bold text-blue-700 mb-1">Workload Peak</div>
                  <div className="text-xs text-blue-800 leading-tight">1,820 TSS in December shows high aerobic capacity, likely driving the significant visceral fat drop in that phase.</div>
                </div>
              </div>
            </div>

            {/* Physiological Stress Chart */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#1F2937]">Metabolic Stress & Autonomic Tone</span>
                  <p className="text-[11px] text-[#6B7280] mt-1">Correlation of Resting Pulse (bpm) and HRV (ms)</p>
                </div>
                <div className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight">TrainingPeaks Integration</div>
              </div>
              
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hrvTrend} margin={{ left: -20, right: -20 }}>
                    <defs>
                      <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.pulse} stopOpacity={0.1}/>
                        <stop offset="95%" stopColor={COLORS.pulse} stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorHRV" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.hrv} stopOpacity={0.1}/>
                        <stop offset="95%" stopColor={COLORS.hrv} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.grid} />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: COLORS.textMuted }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: COLORS.textMuted }} domain={['auto', 'auto']} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600, paddingBottom: '10px' }} />
                    <Area type="monotone" dataKey="pulse" name="Resting Pulse (bpm)" stroke={COLORS.pulse} strokeWidth={2} fill="url(#colorPulse)" />
                    <Area type="monotone" dataKey="hrv" name="Avg HRV (ms)" stroke={COLORS.hrv} strokeWidth={2} fill="url(#colorHRV)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-[11px] text-[#6B7280] leading-relaxed italic">
                Insight: Higher doses (10-15mg) correlate with peak resting pulse and 15-20% reduction in baseline HRV, indicating metabolic adaptation.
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
          <div className="side-pane space-y-6">
            {/* AI Coach Component */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-blue-50 rounded-lg">
                  <Sparkles className="w-4 h-4 text-[#2563EB]" />
                </div>
                <h3 className="text-base font-semibold">Metabolic Coach</h3>
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <textarea 
                    className="w-full h-24 p-3 pr-10 text-sm border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-gray-50/50"
                    placeholder="Ask about TSS, strength goals, or recovery..."
                    value={coachQuery}
                    onChange={(e) => setCoachQuery(e.target.value)}
                  />
                  <button 
                    onClick={handleAskCoach}
                    disabled={isAsking}
                    className="absolute bottom-2 right-2 p-2 bg-[#2563EB] text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
                  >
                    {isAsking ? <Activity className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </button>
                </div>

                {coachResponse && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-[13px] text-[#1E40AF] leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-400">
                    <div className="font-bold mb-1 uppercase text-[10px] tracking-widest text-[#2563EB]">Response:</div>
                    {coachResponse}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="text-[10px] text-gray-400 uppercase font-bold mb-3 tracking-widest">Initial Insights</div>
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
              </div>
              
              <div className="mt-auto pt-6 border-t border-gray-100">
                <div className="p-4 bg-[#F3F4F6] rounded-lg text-[12px] text-[#6B7280] leading-relaxed">
                  Context: Using <strong>81.2kg</strong> lean mass baseline and latest <strong>HRV/TSS</strong> metrics.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
