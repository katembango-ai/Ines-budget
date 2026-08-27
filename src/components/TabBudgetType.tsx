import React, { useState } from 'react';
import { Plus, Edit2, Trash2, ShieldCheck, Sparkles, CheckCircle2, Sliders, ArrowRight, Heart } from 'lucide-react';
import { BudgetItem } from '../types';
import { formatEuro, getStatusBadgeStyle } from '../utils/formatters';
import { ItemModal } from './ItemModal';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

interface TabBudgetTypeProps {
  income: BudgetItem[];
  fixed: BudgetItem[];
  personal: BudgetItem[];
  onUpdateIncome: (items: BudgetItem[]) => void;
  onUpdateFixed: (items: BudgetItem[]) => void;
  onUpdatePersonal: (items: BudgetItem[]) => void;
}

export const TabBudgetType: React.FC<TabBudgetTypeProps> = ({
  income,
  fixed,
  personal,
  onUpdateIncome,
  onUpdateFixed,
  onUpdatePersonal,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'income' | 'fixed' | 'personal'>('income');
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);

  // Simulation state
  const [simExtraSalary, setSimExtraSalary] = useState(0);
  const [simShoppingAdjustment, setSimShoppingAdjustment] = useState(0);

  const totalIncome = income.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalFixed = fixed.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalPersonal = personal.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalExpenses = totalFixed + totalPersonal;
  const balance = totalIncome - totalExpenses;

  // Simulated balance
  const simulatedBalance = balance + simExtraSalary - simShoppingAdjustment;

  const handleOpenAdd = (section: 'income' | 'fixed' | 'personal') => {
    setActiveSection(section);
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (section: 'income' | 'fixed' | 'personal', item: BudgetItem) => {
    setActiveSection(section);
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleSaveItem = (item: BudgetItem) => {
    if (activeSection === 'income') {
      const updated = editingItem
        ? income.map((i) => (i.id === item.id ? item : i))
        : [...income, item];
      onUpdateIncome(updated);
    } else if (activeSection === 'fixed') {
      const updated = editingItem
        ? fixed.map((i) => (i.id === item.id ? item : i))
        : [...fixed, item];
      onUpdateFixed(updated);
    } else {
      const updated = editingItem
        ? personal.map((i) => (i.id === item.id ? item : i))
        : [...personal, item];
      onUpdatePersonal(updated);
    }
  };

  const handleDeleteItem = (section: 'income' | 'fixed' | 'personal', id: string) => {
    if (section === 'income') {
      onUpdateIncome(income.filter((i) => i.id !== id));
    } else if (section === 'fixed') {
      onUpdateFixed(fixed.filter((i) => i.id !== id));
    } else {
      onUpdatePersonal(personal.filter((i) => i.id !== id));
    }
  };

  const chartData = [
    { name: 'Fixes & Épargne', amount: totalFixed, fill: '#FCE5CD' },
    { name: 'Plaisirs / Perso', amount: totalPersonal, fill: '#FFF2CC' },
    { name: 'Marge Disponible', amount: balance, fill: '#D9EAD3' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Overview Banner */}
      <div className="bg-gradient-to-r from-[#D0E0E3]/60 via-[#E1D5E7]/40 to-[#D9EAD3]/60 rounded-2xl p-5 border border-[#D0E0E3] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🔄</span>
              <h2 className="text-lg font-bold text-[#1C4587]">
                Budget Mensuel Type (Récurrent dès Octobre 2026)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#1C4587] text-white">
                Vitesse de Croisière
              </span>
            </div>
            <p className="text-xs text-[#4A5568] max-w-2xl leading-relaxed">
              Une fois le crédit et le découvert de septembre absorbés, ce modèle s'applique automatiquement chaque mois.
              Tu dégages une <strong>marge nette garantie de +279 €</strong> tout en épargnant 400 € chaque mois (Mère + SG + Livret) et en conservant 280 € de plaisirs !
            </p>
          </div>

          <div className="bg-white/95 rounded-xl p-3.5 border border-[#E2E8F0] shadow-xs min-w-[240px]">
            <div className="text-[11px] font-semibold text-[#64748B] flex items-center justify-between">
              <span>SOLDE DE FIN DE MOIS GARANTI</span>
              <span className="text-[10px] bg-[#D9EAD3] text-[#274E13] px-1.5 py-0.5 rounded font-bold">
                100% au vert
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-[#274E13]">
                +{formatEuro(balance)}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] mt-1">
              100 € coussin intouchable + 179 € marge projets
            </p>
          </div>
        </div>
      </div>

      {/* Grid of 3 Main Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ======================================================== */}
        {/* SECTION 1: REVENUS */}
        {/* ======================================================== */}
        <div className="bg-white rounded-2xl border border-[#D0E0E3] shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#D0E0E3] px-4 py-3 border-b border-[#B8D1D5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">📥</span>
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#1C4587]">
                Revenus Mensuels
              </h3>
            </div>
            <button
              onClick={() => handleOpenAdd('income')}
              className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-[#1C4587] hover:bg-[#F0F7F9] px-2.5 py-1 rounded-md transition shadow-2xs cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Ajouter</span>
            </button>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2.5">
              {income.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border border-[#E9ECEF] bg-[#FBFDFE] hover:border-[#D0E0E3] transition group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-xs text-[#1E293B]">
                        {item.category}
                      </p>
                      {item.notes && (
                        <p className="text-[11px] text-[#64748B] mt-0.5">
                          {item.notes}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-xs text-[#1C4587] whitespace-nowrap">
                      +{formatEuro(item.amount)}
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-2 pt-2 border-t border-[#F1F5F9] opacity-80 group-hover:opacity-100 transition">
                    <button
                      onClick={() => handleOpenEdit('income', item)}
                      className="p-1 rounded text-[#64748B] hover:text-[#1C4587] hover:bg-[#F1F5F9]"
                      title="Modifier"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem('income', item.id)}
                      className="p-1 rounded text-[#64748B] hover:text-red-600 hover:bg-red-50"
                      title="Supprimer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between bg-[#EFEFEF]/60 p-3 rounded-xl">
              <span className="font-bold text-xs text-[#333333]">TOTAL REVENUS</span>
              <span className="font-extrabold text-sm text-[#1C4587]">
                +{formatEuro(totalIncome)}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 2: FIXES ET ÉPARGNE */}
        {/* ======================================================== */}
        <div className="bg-white rounded-2xl border border-[#FCE5CD] shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#FCE5CD] px-4 py-3 border-b border-[#F9CB9C] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">🔒</span>
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#A64D00]">
                Épargne & Charges Fixes
              </h3>
            </div>
            <button
              onClick={() => handleOpenAdd('fixed')}
              className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-[#A64D00] hover:bg-[#FFF8F0] px-2.5 py-1 rounded-md transition shadow-2xs cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Ajouter</span>
            </button>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2.5">
              {fixed.map((item) => {
                const isZero = item.amount === 0;
                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border transition group ${
                      isZero ? 'bg-emerald-50/40 border-emerald-200' : 'border-[#E9ECEF] bg-[#FCFCFD] hover:border-[#FCE5CD]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="font-semibold text-xs text-[#1E293B]">
                            {item.category}
                          </p>
                          {isZero && (
                            <span className="text-[9px] bg-[#D9EAD3] text-[#274E13] font-bold px-1.5 py-0.2 rounded">
                              0 € Soldé
                            </span>
                          )}
                        </div>
                        {item.notes && (
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            {item.notes}
                          </p>
                        )}
                      </div>
                      <span className={`font-bold text-xs whitespace-nowrap ${isZero ? 'text-[#274E13]' : 'text-[#A64D00]'}`}>
                        -{formatEuro(item.amount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-1 mt-2 pt-2 border-t border-[#F1F5F9] opacity-80 group-hover:opacity-100 transition">
                      <button
                        onClick={() => handleOpenEdit('fixed', item)}
                        className="p-1 rounded text-[#64748B] hover:text-[#A64D00] hover:bg-[#F1F5F9]"
                        title="Modifier"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem('fixed', item.id)}
                        className="p-1 rounded text-[#64748B] hover:text-red-600 hover:bg-red-50"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between bg-[#EFEFEF]/60 p-3 rounded-xl">
              <span className="font-bold text-xs text-[#333333]">TOTAL FIXES & ÉPARGNE</span>
              <span className="font-extrabold text-sm text-[#A64D00]">
                -{formatEuro(totalFixed)}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 3: DÉPENSES PERSONNELLES */}
        {/* ======================================================== */}
        <div className="bg-white rounded-2xl border border-[#FFF2CC] shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#FFF2CC] px-4 py-3 border-b border-[#FFE599] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">🛍️</span>
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#8C6B00]">
                Dépenses Perso (Enveloppes)
              </h3>
            </div>
            <button
              onClick={() => handleOpenAdd('personal')}
              className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-[#8C6B00] hover:bg-[#FFFDF5] px-2.5 py-1 rounded-md transition shadow-2xs cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Ajouter</span>
            </button>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2.5">
              {personal.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border border-[#E9ECEF] bg-[#FFFDF7] hover:border-[#FFF2CC] transition group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-xs text-[#1E293B]">
                        {item.category}
                      </p>
                      {item.notes && (
                        <p className="text-[11px] text-[#64748B] mt-0.5">
                          {item.notes}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-xs text-[#8C6B00] whitespace-nowrap">
                      -{formatEuro(item.amount)}
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-2 pt-2 border-t border-[#F1F5F9] opacity-80 group-hover:opacity-100 transition">
                    <button
                      onClick={() => handleOpenEdit('personal', item)}
                      className="p-1 rounded text-[#64748B] hover:text-[#8C6B00] hover:bg-[#F1F5F9]"
                      title="Modifier"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem('personal', item.id)}
                      className="p-1 rounded text-[#64748B] hover:text-red-600 hover:bg-red-50"
                      title="Supprimer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between bg-[#EFEFEF]/60 p-3 rounded-xl">
              <span className="font-bold text-xs text-[#333333]">TOTAL DÉPENSES PERSO</span>
              <span className="font-extrabold text-sm text-[#8C6B00]">
                -{formatEuro(totalPersonal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Allocation & Advice Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended allocation */}
        <div className="bg-[#D9D2E9]/40 border-2 border-[#D9D2E9] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4A235A]">
                Solde Garanti Récurrent
              </span>
              <span className="text-xs bg-[#D9D2E9] text-[#4A235A] font-bold px-2 py-0.5 rounded-full">
                Dès Octobre
              </span>
            </div>
            <div className="text-3xl font-black text-[#1E293B] border-b-2 border-[#333333] pb-1 inline-block">
              +{formatEuro(balance)}
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="p-2.5 rounded-xl bg-white/90 border border-[#D9D2E9] text-xs">
                <div className="flex items-center justify-between font-bold text-[#1A3E26]">
                  <span>🛡️ 100 € Coussin Intouchable</span>
                  <span>100,00 €</span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Reste sur le compte en fin de mois pour ne plus jamais voir le découvert.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-white/90 border border-[#D9D2E9] text-xs">
                <div className="flex items-center justify-between font-bold text-[#1C4587]">
                  <span>✈️ 179 € Marge Projets & Imprévus</span>
                  <span>179,00 €</span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Nourriture extra, sorties supplémentaires ou projet voyage (Canada / Albanie).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown visual */}
        <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-3">
              Ventilation du Salaire (1 250 €)
            </h4>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(val: number) => [`${val.toFixed(2)} €`, 'Montant']} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} stroke="#CBD5E1" strokeWidth={1} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="text-[11px] text-[#64748B] text-center mt-2">
            55% Fixes & Épargne • 22% Plaisirs • 23% Solde libre
          </p>
        </div>

        {/* Quick Simulator */}
        <div className="bg-gradient-to-br from-[#F8F9FA] to-white rounded-2xl p-5 border border-[#CBD5E1] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Sliders className="w-4 h-4 text-[#1C4587]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C4587]">
                Simulateur de Variations
              </h4>
            </div>

            <div className="space-y-3 mt-3 text-xs">
              <div>
                <div className="flex justify-between text-[#475569] mb-1">
                  <span>Revenu supplémentaire :</span>
                  <span className="font-bold text-[#1C4587]">+{simExtraSalary} €</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="500"
                  step="25"
                  value={simExtraSalary}
                  onChange={(e) => setSimExtraSalary(Number(e.target.value))}
                  className="w-full accent-[#1C4587] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#475569] mb-1">
                  <span>Ajustement dépenses plaisir :</span>
                  <span className="font-bold text-[#8C6B00]">
                    {simShoppingAdjustment > 0 ? `+${simShoppingAdjustment} €` : `${simShoppingAdjustment} €`}
                  </span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="150"
                  step="10"
                  value={simShoppingAdjustment}
                  onChange={(e) => setSimShoppingAdjustment(Number(e.target.value))}
                  className="w-full accent-[#8C6B00] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2E8F0] bg-[#F1F5F9] p-3 rounded-xl">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#475569] font-medium">Solde simulé :</span>
              <span className="text-base font-black text-[#274E13]">
                +{formatEuro(simulatedBalance)}
              </span>
            </div>
            {simulatedBalance !== balance && (
              <button
                onClick={() => {
                  setSimExtraSalary(0);
                  setSimShoppingAdjustment(0);
                }}
                className="text-[10px] text-[#64748B] hover:text-[#1E293B] underline mt-1 block"
              >
                Réinitialiser la simulation
              </button>
            )}
          </div>
        </div>
      </div>

      <ItemModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveItem}
        sectionTitle={
          activeSection === 'income'
            ? 'Revenus'
            : activeSection === 'fixed'
            ? 'Épargne & Charges Fixes'
            : 'Dépenses Personnelles'
        }
        initialItem={editingItem}
      />
    </div>
  );
};
