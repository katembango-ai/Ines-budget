import React, { useState } from 'react';
import { Plus, Edit2, Trash2, CheckCircle2, AlertTriangle, ShieldCheck, Sparkles, TrendingUp, Info, HelpCircle } from 'lucide-react';
import { BudgetItem } from '../types';
import { formatEuro, getStatusBadgeStyle } from '../utils/formatters';
import { ItemModal } from './ItemModal';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface TabSeptembreProps {
  income: BudgetItem[];
  fixed: BudgetItem[];
  personal: BudgetItem[];
  onUpdateIncome: (items: BudgetItem[]) => void;
  onUpdateFixed: (items: BudgetItem[]) => void;
  onUpdatePersonal: (items: BudgetItem[]) => void;
}

export const TabSeptembre: React.FC<TabSeptembreProps> = ({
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

  // Totals calculations
  const totalIncome = income.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalFixed = fixed.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalPersonal = personal.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalExpenses = totalFixed + totalPersonal;
  const balance = totalIncome - totalExpenses;

  // Pie chart data
  const pieData = [
    { name: 'Épargne & Fixes', value: totalFixed, color: '#FCE5CD', textColor: '#A64D00' },
    { name: 'Plaisirs & Perso', value: totalPersonal, color: '#FFF2CC', textColor: '#8C6B00' },
    { name: 'Épargne Intégrée (Mère + SG + Livret)', value: 400, color: '#E1D5E7', textColor: '#4A235A' },
  ];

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

  const handleToggleStatus = (section: 'income' | 'fixed' | 'personal', item: BudgetItem) => {
    const statuses = ['Prévu', 'En cours', 'Attendu', 'Reçu', 'Payé', 'Automatique'];
    const currentIdx = statuses.indexOf(item.status);
    const nextStatus = currentIdx === -1 ? 'Payé' : statuses[(currentIdx + 1) % statuses.length];
    
    const updatedItem = { ...item, status: nextStatus };
    if (section === 'income') {
      onUpdateIncome(income.map((i) => (i.id === item.id ? updatedItem : i)));
    } else if (section === 'fixed') {
      onUpdateFixed(fixed.map((i) => (i.id === item.id ? updatedItem : i)));
    } else {
      onUpdatePersonal(personal.map((i) => (i.id === item.id ? updatedItem : i)));
    }
  };

  // Overdraft gauge percentage (-100€ to +100€)
  // -100€ is 0%, 0€ is 50%, +100€ is 100%
  const gaugePercent = Math.min(Math.max(((balance + 100) / 200) * 100, 0), 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Banner / Strategic Context */}
      <div className="bg-gradient-to-r from-[#D9EAD3]/60 via-[#E1D5E7]/40 to-[#FFF2CC]/60 rounded-2xl p-5 border border-[#D9EAD3] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">📌</span>
              <h2 className="text-lg font-bold text-[#1A3E26]">
                Septembre 2026 — Le Mois Clé d'Ajustement
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#274E13] text-white">
                Mois Pivot
              </span>
            </div>
            <p className="text-xs text-[#4A5568] max-w-2xl leading-relaxed">
              Ce mois concentre les derniers efforts exceptionnels : <strong>soldage final du crédit (137 € le 05/09)</strong> et <strong>résorption de 215 € de découvert</strong>.
              Tu finis à <span className="font-bold text-[#274E13]">-13 €</span>, largement sous le seuil maximal de sécurité (-100 €). Dès octobre, ton compte est 100% au vert avec +279 € de marge !
            </p>
          </div>

          {/* Quick Result Indicator */}
          <div className="bg-white/95 rounded-xl p-3.5 border border-[#E2E8F0] shadow-xs min-w-[240px]">
            <div className="text-[11px] font-semibold text-[#64748B] flex items-center justify-between">
              <span>SOLDE FIN DE MOIS ESTIMÉ</span>
              <span className="text-[10px] bg-[#D9EAD3] text-[#274E13] px-1.5 py-0.5 rounded font-bold">
                Objectif Validé
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className={`text-2xl font-black ${balance >= -100 ? 'text-[#274E13]' : 'text-[#C53030]'}`}>
                {formatEuro(balance)}
              </span>
              <span className="text-xs text-[#64748B]">
                (vs plafond -100 €)
              </span>
            </div>

            {/* Overdraft visual line */}
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-[10px] text-[#64748B]">
                <span className="text-red-500 font-semibold">-100 € (Limite)</span>
                <span className="font-bold text-[#274E13]">-13 € (Actuel)</span>
                <span className="text-emerald-600 font-semibold">0 € (Neutre)</span>
              </div>
              <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-600 rounded-full transition-all duration-300"
                  style={{ width: `${gaugePercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of 3 Main Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ======================================================== */}
        {/* SECTION 1: REVENUS & ENTRÉES */}
        {/* ======================================================== */}
        <div className="bg-white rounded-2xl border border-[#D0E0E3] shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#D0E0E3] px-4 py-3 border-b border-[#B8D1D5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">📥</span>
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#1C4587]">
                Revenus & Entrées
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
              {income.map((item) => {
                const badgeStyle = getStatusBadgeStyle(item.status);
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-[#E9ECEF] bg-[#FBFDFE] hover:border-[#D0E0E3] transition group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-xs text-[#1E293B] truncate">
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

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F1F5F9]">
                      <button
                        onClick={() => handleToggleStatus('income', item)}
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full border cursor-pointer ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
                        title="Cliquer pour changer le statut"
                      >
                        {item.status}
                      </button>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition">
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
                  </div>
                );
              })}
            </div>

            {/* Total Footer */}
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between bg-[#EFEFEF]/60 p-3 rounded-xl">
              <span className="font-bold text-xs text-[#333333]">TOTAL REVENUS</span>
              <span className="font-extrabold text-sm text-[#1C4587]">
                +{formatEuro(totalIncome)}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 2: ÉPARGNE & FIXES */}
        {/* ======================================================== */}
        <div className="bg-white rounded-2xl border border-[#FCE5CD] shadow-xs overflow-hidden flex flex-col">
          <div className="bg-[#FCE5CD] px-4 py-3 border-b border-[#F9CB9C] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">🔒</span>
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#A64D00]">
                Épargne & Fixes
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
                const badgeStyle = getStatusBadgeStyle(item.status);
                const isCredit = item.category.toLowerCase().includes('crédit');
                const isOverdraft = item.category.toLowerCase().includes('découvert');
                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border transition group ${
                      isCredit
                        ? 'bg-amber-50/50 border-amber-200'
                        : isOverdraft
                        ? 'bg-orange-50/40 border-orange-200'
                        : 'border-[#E9ECEF] bg-[#FCFCFD] hover:border-[#FCE5CD]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="font-semibold text-xs text-[#1E293B]">
                            {item.category}
                          </p>
                          {isCredit && (
                            <span className="text-[9px] bg-red-100 text-red-700 font-bold px-1.5 py-0.2 rounded">
                              Dernière !
                            </span>
                          )}
                        </div>
                        {item.notes && (
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            {item.notes}
                          </p>
                        )}
                      </div>
                      <span className="font-bold text-xs text-[#A64D00] whitespace-nowrap">
                        -{formatEuro(item.amount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F1F5F9]">
                      <button
                        onClick={() => handleToggleStatus('fixed', item)}
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full border cursor-pointer ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
                        title="Cliquer pour changer le statut"
                      >
                        {item.status}
                      </button>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition">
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
                  </div>
                );
              })}
            </div>

            {/* Total Footer */}
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between bg-[#EFEFEF]/60 p-3 rounded-xl">
              <span className="font-bold text-xs text-[#333333]">TOTAL FIXES & ÉPARGNE</span>
              <span className="font-extrabold text-sm text-[#A64D00]">
                -{formatEuro(totalFixed)}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 3: DÉPENSES PERSO & PLAISIRS */}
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
              {personal.map((item) => {
                const badgeStyle = getStatusBadgeStyle(item.status);
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-[#E9ECEF] bg-[#FFFDF7] hover:border-[#FFF2CC] transition group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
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

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F1F5F9]">
                      <button
                        onClick={() => handleToggleStatus('personal', item)}
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full border cursor-pointer ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
                        title="Cliquer pour changer le statut"
                      >
                        {item.status}
                      </button>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition">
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
                  </div>
                );
              })}
            </div>

            {/* Total Footer */}
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between bg-[#EFEFEF]/60 p-3 rounded-xl">
              <span className="font-bold text-xs text-[#333333]">TOTAL PLAISIRS</span>
              <span className="font-extrabold text-sm text-[#8C6B00]">
                -{formatEuro(totalPersonal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary & Bilan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Final Month Balance */}
        <div className="bg-[#D9D2E9]/40 border-2 border-[#D9D2E9] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4A235A]">
                Bilan & Solde Final
              </span>
              <span className="text-xs bg-[#D9D2E9] text-[#4A235A] font-bold px-2 py-0.5 rounded-full">
                30 Septembre
              </span>
            </div>
            <p className="text-xs text-[#64748B] mb-3">
              Reste disponible théorique sur le compte en fin de mois :
            </p>
            <div className="text-3xl font-black text-[#1E293B] border-b-2 border-[#333333] pb-1 inline-block">
              {formatEuro(balance)}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#D9D2E9] text-xs text-[#4A235A] space-y-1">
            <p className="font-semibold">
              🎯 Objectif Septembre :
            </p>
            <p className="text-[11px] text-[#4A5568]">
              Le solde théorique de <strong>-13 €</strong> respecte parfaitement la règle d'or (ne jamais dépasser -100 €).
            </p>
          </div>
        </div>

        {/* Victory: Debt & Overdraft Elimination */}
        <div className="bg-white rounded-2xl p-5 border border-[#D9EAD3] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🎉</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#274E13]">
                Les Grandes Victoires du Mois
              </h4>
            </div>

            <ul className="text-xs space-y-2 mt-3 text-[#334155]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Crédit 3x soldé :</strong> Dernier prélèvement de 137 € le 05/09. Plus aucun crédit actif ensuite !
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Découvert résorbé :</strong> 215 € absorbés ce mois-ci pour repartir sur une base saine.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>400 € d'épargne injectés :</strong> 200€ maman + 100€ SG + 100€ livret.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] text-[#64748B]">
            ⚡ Passage au compte 100% au vert dès le 1er octobre !
          </div>
        </div>

        {/* Visual Distribution Chart */}
        <div className="bg-white rounded-2xl p-4 border border-[#E2E8F0] shadow-xs flex flex-col">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
            Répartition des Sorties (€)
          </h4>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#CBD5E1" strokeWidth={1} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value.toFixed(2)} €`, 'Montant']}
                  contentStyle={{ backgroundColor: '#FFF', borderRadius: '8px', fontSize: '11px', border: '1px solid #E2E8F0' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around text-[10px] text-[#64748B] pt-1 border-t border-[#F1F5F9]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FCE5CD]" /> Fixes ({Math.round((totalFixed / totalExpenses) * 100)}%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FFF2CC]" /> Plaisirs ({Math.round((totalPersonal / totalExpenses) * 100)}%)</span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ItemModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveItem}
        sectionTitle={
          activeSection === 'income'
            ? 'Revenus & Entrées'
            : activeSection === 'fixed'
            ? 'Épargne & Fixes'
            : 'Dépenses Personnelles'
        }
        initialItem={editingItem}
      />
    </div>
  );
};
