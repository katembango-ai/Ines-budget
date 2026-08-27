import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TabSeptembre } from './components/TabSeptembre';
import { TabBudgetType } from './components/TabBudgetType';
import { TabObjectifs } from './components/TabObjectifs';
import { TabNotion } from './components/TabNotion';
import {
  INITIAL_SEPT_INCOME,
  INITIAL_SEPT_FIXED,
  INITIAL_SEPT_PERSONAL,
  INITIAL_STD_INCOME,
  INITIAL_STD_FIXED,
  INITIAL_STD_PERSONAL,
  INITIAL_SAVINGS_GOALS,
  GOLDEN_RULES,
} from './data/initialData';
import { BudgetItem, SavingsGoal, GoldenRule } from './types';
import { exportBudgetToExcel } from './utils/excelExporter';
import { Download, Sparkles, FileSpreadsheet, Check } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'septembre' | 'budget_type' | 'objectifs' | 'notion'>('septembre');
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Septembre State
  const [septIncome, setSeptIncome] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('ines_sept_income');
    return saved ? JSON.parse(saved) : INITIAL_SEPT_INCOME;
  });

  const [septFixed, setSeptFixed] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('ines_sept_fixed');
    return saved ? JSON.parse(saved) : INITIAL_SEPT_FIXED;
  });

  const [septPersonal, setSeptPersonal] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('ines_sept_personal');
    return saved ? JSON.parse(saved) : INITIAL_SEPT_PERSONAL;
  });

  // Budget Type State
  const [stdIncome, setStdIncome] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('ines_std_income');
    return saved ? JSON.parse(saved) : INITIAL_STD_INCOME;
  });

  const [stdFixed, setStdFixed] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('ines_std_fixed');
    return saved ? JSON.parse(saved) : INITIAL_STD_FIXED;
  });

  const [stdPersonal, setStdPersonal] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('ines_std_personal');
    return saved ? JSON.parse(saved) : INITIAL_STD_PERSONAL;
  });

  // Savings Goals State
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem('ines_savings_goals');
    return saved ? JSON.parse(saved) : INITIAL_SAVINGS_GOALS;
  });

  const [rules] = useState<GoldenRule[]>(GOLDEN_RULES);

  // Persistence to localStorage
  useEffect(() => {
    localStorage.setItem('ines_sept_income', JSON.stringify(septIncome));
    localStorage.setItem('ines_sept_fixed', JSON.stringify(septFixed));
    localStorage.setItem('ines_sept_personal', JSON.stringify(septPersonal));
    localStorage.setItem('ines_std_income', JSON.stringify(stdIncome));
    localStorage.setItem('ines_std_fixed', JSON.stringify(stdFixed));
    localStorage.setItem('ines_std_personal', JSON.stringify(stdPersonal));
    localStorage.setItem('ines_savings_goals', JSON.stringify(savingsGoals));
  }, [septIncome, septFixed, septPersonal, stdIncome, stdFixed, stdPersonal, savingsGoals]);

  // Balances calculations
  const septTotalInc = septIncome.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const septTotalFix = septFixed.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const septTotalPer = septPersonal.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const septBalance = septTotalInc - (septTotalFix + septTotalPer);

  const stdTotalInc = stdIncome.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const stdTotalFix = stdFixed.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const stdTotalPer = stdPersonal.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const stdBalance = stdTotalInc - (stdTotalFix + stdTotalPer);

  const totalSaved = savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = savingsGoals.reduce((sum, g) => sum + g.targetAmount, 0);

  const handleExportExcel = async () => {
    try {
      setIsExporting(true);
      await exportBudgetToExcel(
        septIncome,
        septFixed,
        septPersonal,
        stdIncome,
        stdFixed,
        stdPersonal,
        savingsGoals
      );
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Error generating Excel file', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleResetData = () => {
    if (window.confirm('Voulez-vous réinitialiser toutes les données aux valeurs d’origine ?')) {
      setSeptIncome(INITIAL_SEPT_INCOME);
      setSeptFixed(INITIAL_SEPT_FIXED);
      setSeptPersonal(INITIAL_SEPT_PERSONAL);
      setStdIncome(INITIAL_STD_INCOME);
      setStdFixed(INITIAL_STD_FIXED);
      setStdPersonal(INITIAL_STD_PERSONAL);
      setSavingsGoals(INITIAL_SAVINGS_GOALS);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#2D3748]">
      {/* Header with Navigation & Live Stats */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onExportExcel={handleExportExcel}
        onResetData={handleResetData}
        septBalance={septBalance}
        stdBalance={stdBalance}
        totalSaved={totalSaved}
        totalTarget={totalTarget}
        isExporting={isExporting}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {downloadSuccess && (
          <div className="mb-4 p-3 rounded-xl bg-[#D9EAD3] border border-[#B7D7AB] text-xs font-bold text-[#274E13] flex items-center gap-2 shadow-xs animate-in fade-in">
            <Check className="w-4 h-4 text-[#274E13]" />
            <span>Fichier "Budget_et_Epargne_Ines.xlsx" généré et téléchargé avec succès ! 📊</span>
          </div>
        )}

        {activeTab === 'septembre' && (
          <TabSeptembre
            income={septIncome}
            fixed={septFixed}
            personal={septPersonal}
            onUpdateIncome={setSeptIncome}
            onUpdateFixed={setSeptFixed}
            onUpdatePersonal={setSeptPersonal}
          />
        )}

        {activeTab === 'budget_type' && (
          <TabBudgetType
            income={stdIncome}
            fixed={stdFixed}
            personal={stdPersonal}
            onUpdateIncome={setStdIncome}
            onUpdateFixed={setStdFixed}
            onUpdatePersonal={setStdPersonal}
          />
        )}

        {activeTab === 'objectifs' && (
          <TabObjectifs
            goals={savingsGoals}
            rules={rules}
            onUpdateGoals={setSavingsGoals}
          />
        )}

        {activeTab === 'notion' && (
          <TabNotion
            septIncome={septIncome}
            septFixed={septFixed}
            septPersonal={septPersonal}
            stdIncome={stdIncome}
            stdFixed={stdFixed}
            stdPersonal={stdPersonal}
            savingsGoals={savingsGoals}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E9ECEF] py-4 text-center text-xs text-[#64748B] mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 justify-center">
            <span>🌸 Budget & Épargne Inès</span>
            <span>•</span>
            <span>Palette Pastel (Sauge, Lavande, Pêche, Bleu Doux)</span>
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportExcel}
              className="text-[#274E13] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Télécharger Excel .xlsx</span>
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveTab('notion')}
              className="text-[#8C6B00] hover:underline font-semibold cursor-pointer"
            >
              Modèle Notion
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
