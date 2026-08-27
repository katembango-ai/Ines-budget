import React, { useState } from 'react';
import { ShieldCheck, HeartHandshake, PiggyBank, Plane, Plus, CheckCircle2, TrendingUp, Sparkles, AlertCircle, Edit2, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SavingsGoal, GoldenRule } from '../types';
import { formatEuro, formatEuroShort } from '../utils/formatters';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface TabObjectifsProps {
  goals: SavingsGoal[];
  rules: GoldenRule[];
  onUpdateGoals: (goals: SavingsGoal[]) => void;
}

export const TabObjectifs: React.FC<TabObjectifsProps> = ({
  goals,
  rules,
  onUpdateGoals,
}) => {
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [depositAmount, setDepositAmount] = useState<{ [id: string]: string }>({});

  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalCurrent = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalPercentage = Math.round((totalCurrent / totalTarget) * 100);

  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#274E13]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#8C6B00]" />;
      case 'PiggyBank':
        return <PiggyBank className="w-5 h-5 text-[#4A235A]" />;
      case 'Plane':
        return <Plane className="w-5 h-5 text-[#1C4587]" />;
      default:
        return <PiggyBank className="w-5 h-5 text-[#274E13]" />;
    }
  };

  const handleAddDeposit = (goalId: string) => {
    const val = parseFloat(depositAmount[goalId] || '0');
    if (isNaN(val) || val <= 0) return;

    const updated = goals.map((g) => {
      if (g.id === goalId) {
        const newAmt = g.currentAmount + val;
        if (newAmt >= g.targetAmount && g.currentAmount < g.targetAmount) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
        return { ...g, currentAmount: newAmt };
      }
      return g;
    });

    onUpdateGoals(updated);
    setDepositAmount({ ...depositAmount, [goalId]: '' });
  };

  // 11 Months Projection Data (from Sept 2026 to July 2027)
  const projectionMonths = [
    { month: 'Sept 26', total: 1245 },
    { month: 'Oct 26', total: 1245 + 400 },
    { month: 'Nov 26', total: 1245 + 800 },
    { month: 'Déc 26', total: 1245 + 1200 },
    { month: 'Jan 27', total: 1245 + 1600 },
    { month: 'Fév 27', total: 1245 + 2000 },
    { month: 'Mar 27', total: 1245 + 2400 },
    { month: 'Avr 27', total: 1245 + 2800 },
    { month: 'Mai 27', total: 1245 + 3200 },
    { month: 'Juin 27', total: 1245 + 3600 },
    { month: 'Juil 27', total: 8300 }, // Cible finale
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#E1D5E7]/60 via-[#D9EAD3]/40 to-[#D0E0E3]/60 rounded-2xl p-5 border border-[#E1D5E7] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <h2 className="text-lg font-bold text-[#4A235A]">
                Suivi des Objectifs d'Épargne & Projets (Horizon Juillet 2027)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#4A235A] text-white">
                Cap 8 300 €
              </span>
            </div>
            <p className="text-xs text-[#4A5568] max-w-2xl leading-relaxed">
              En conservant l'effort mensuel programmé (<strong>400 € / mois</strong> répartis entre la garde maman, le livret SG et le livret secondaire),
              tu atteindras la totalité de tes objectifs d'ici <strong>Juillet 2027 (11 mois)</strong> tout en finançant ton voyage au Canada/Albanie.
            </p>
          </div>

          <div className="bg-white/95 rounded-xl p-3.5 border border-[#E2E8F0] shadow-xs min-w-[250px]">
            <div className="text-[11px] font-semibold text-[#64748B] flex items-center justify-between">
              <span>ÉPARGNE TOTALE CUMULÉE</span>
              <span className="text-[10px] bg-[#E1D5E7] text-[#4A235A] px-1.5 py-0.5 rounded font-bold">
                {totalPercentage}% de la cible
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-[#4A235A]">
                {formatEuro(totalCurrent)}
              </span>
              <span className="text-xs text-[#64748B]">
                / {formatEuro(totalTarget)}
              </span>
            </div>

            {/* Global Progress Bar */}
            <div className="w-full h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-[#E1D5E7] via-[#D0E0E3] to-[#D9EAD3] transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(totalPercentage, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Goal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const pct = Math.min(Math.round((goal.currentAmount / goal.targetAmount) * 100), 100);
          const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);

          let themeBg = 'bg-[#E1D5E7]/20 border-[#E1D5E7]';
          let barBg = 'bg-[#E1D5E7]';
          if (goal.category === 'security') {
            themeBg = 'bg-[#D9EAD3]/30 border-[#B7D7AB]';
            barBg = 'bg-[#D9EAD3]';
          } else if (goal.category === 'family') {
            themeBg = 'bg-[#FFF2CC]/30 border-[#FFE599]';
            barBg = 'bg-[#FFF2CC]';
          } else if (goal.category === 'project') {
            themeBg = 'bg-[#D0E0E3]/30 border-[#A2C4C9]';
            barBg = 'bg-[#D0E0E3]';
          }

          return (
            <div
              key={goal.id}
              className={`rounded-2xl border p-5 shadow-xs bg-white transition hover:shadow-md flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] flex items-center justify-center">
                      {getIcon(goal.iconName)}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#1E293B]">
                        {goal.title}
                      </h3>
                      <p className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3 text-[#94A3B8]" />
                        <span>Échéance : <strong>{goal.deadline}</strong></span>
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-black px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#1E293B]">
                    {pct}%
                  </span>
                </div>

                {/* Amounts display */}
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-[#64748B]">Actuel : </span>
                    <span className="text-lg font-extrabold text-[#1E293B]">
                      {formatEuro(goal.currentAmount)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#64748B]">Cible : </span>
                    <span className="text-sm font-bold text-[#475569]">
                      {formatEuro(goal.targetAmount)}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden mt-2">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      pct === 100 ? 'bg-emerald-500' : 'bg-[#1C4587]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] text-[#64748B] mt-1.5">
                  <span>
                    Effort :{' '}
                    <strong>
                      {typeof goal.monthlyContribution === 'number'
                        ? `${goal.monthlyContribution} € / mois`
                        : goal.monthlyContribution}
                    </strong>
                  </span>
                  <span>
                    Reste : <strong>{formatEuro(remaining)}</strong>
                  </span>
                </div>

                {goal.notes && (
                  <p className="text-[11px] text-[#64748B] bg-[#F8F9FA] p-2 rounded-lg mt-3 border border-[#F1F5F9]">
                    💡 {goal.notes}
                  </p>
                )}
              </div>

              {/* Quick deposit input */}
              <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center gap-2">
                <input
                  type="number"
                  placeholder="+ Montant (€)"
                  value={depositAmount[goal.id] || ''}
                  onChange={(e) => setDepositAmount({ ...depositAmount, [goal.id]: e.target.value })}
                  className="w-28 px-2.5 py-1.5 text-xs rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-1 focus:ring-[#1C4587]"
                />
                <button
                  onClick={() => handleAddDeposit(goal.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F1F5F9] text-[#1E293B] hover:bg-[#E2E8F0] transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Créditer</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Projection Chart & Golden Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#1E293B]">
                Trajectoire d'Épargne Cumulée (Sept. 2026 ➔ Juil. 2027)
              </h3>
              <p className="text-[11px] text-[#64748B]">
                Progression basée sur +400 € / mois épargnés (Maman 200€ + SG 100€ + Livret 100€).
              </p>
            </div>
            <span className="text-xs bg-[#D9EAD3] text-[#274E13] font-bold px-2 py-0.5 rounded-full">
              Objectif 8 300 €
            </span>
          </div>

          <div className="h-52 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionMonths} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D9EAD3" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#D9EAD3" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip formatter={(val: number) => [`${val.toLocaleString('fr-FR')} €`, 'Total Épargné']} />
                <Area type="monotone" dataKey="total" stroke="#274E13" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Golden Rules */}
        <div className="bg-white rounded-2xl p-5 border border-[#FCE5CD] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-[#A64D00]" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#A64D00]">
                Les 4 Règles d'Or
              </h3>
            </div>

            <div className="space-y-2.5">
              {rules.map((rule) => (
                <div key={rule.id} className="p-2.5 rounded-xl bg-[#FDFCFB] border border-[#FCE5CD]/60 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#1E293B]">
                    <span>{rule.id}.</span>
                    <span>{rule.title}</span>
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#F1F5F9] text-[10px] text-[#A64D00] font-semibold text-center">
            🌟 Engagement de sérénité financière d'Inès
          </div>
        </div>
      </div>
    </div>
  );
};
