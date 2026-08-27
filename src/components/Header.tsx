import React from 'react';
import { Download, Copy, Sparkles, RefreshCw, CheckCircle2, TrendingUp, PiggyBank, ShieldCheck } from 'lucide-react';
import { formatEuro } from '../utils/formatters';

interface HeaderProps {
  activeTab: 'septembre' | 'budget_type' | 'objectifs' | 'notion';
  setActiveTab: (tab: 'septembre' | 'budget_type' | 'objectifs' | 'notion') => void;
  onExportExcel: () => void;
  onResetData: () => void;
  septBalance: number;
  stdBalance: number;
  totalSaved: number;
  totalTarget: number;
  isExporting: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onExportExcel,
  onResetData,
  septBalance,
  stdBalance,
  totalSaved,
  totalTarget,
  isExporting,
}) => {
  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-[#E8ECEF] sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D9EAD3] via-[#E1D5E7] to-[#FCE5CD] p-0.5 shadow-xs flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center text-lg">
                🌸
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-semibold text-lg sm:text-xl text-[#1A3E26] tracking-tight">
                  Mon Budget & Épargne
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D9EAD3] text-[#274E13]">
                  Inès
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                Mois d'ajustement Septembre 2026 • Modèle Récurrent • Objectifs Juillet 2027
              </p>
            </div>
          </div>

          {/* Quick Stats Highlights */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="px-3 py-1.5 rounded-lg bg-[#F8F9FA] border border-[#E9ECEF] flex items-center gap-2 text-xs">
              <span className="text-[#64748B]">Solde Sept. :</span>
              <span className={`font-bold ${septBalance >= -100 ? 'text-[#1E7E34]' : 'text-[#C53030]'}`}>
                {formatEuro(septBalance)}
              </span>
              <span className="text-[10px] text-[#274E13] bg-[#D9EAD3]/70 px-1.5 py-0.5 rounded">
                Crédit Soldé ✅
              </span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-[#F8F9FA] border border-[#E9ECEF] flex items-center gap-2 text-xs">
              <span className="text-[#64748B]">Solde dès Oct. :</span>
              <span className="font-bold text-[#1C4587]">
                +{formatEuro(stdBalance)}
              </span>
              <span className="text-[10px] text-[#1C4587] bg-[#D0E0E3]/70 px-1.5 py-0.5 rounded">
                Marge nette
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-export-excel"
                onClick={onExportExcel}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#274E13] text-white hover:bg-[#1E3B0E] transition shadow-xs active:scale-98 cursor-pointer disabled:opacity-50"
                title="Télécharger le fichier Excel (.xlsx) aux couleurs pastel"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isExporting ? 'Génération...' : 'Excel .xlsx'}</span>
              </button>

              <button
                id="btn-reset-data"
                onClick={onResetData}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition border border-[#E2E8F0] cursor-pointer"
                title="Réinitialiser les données d'origine"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-[#F1F5F9] overflow-x-auto no-scrollbar">
          <button
            id="tab-septembre-btn"
            onClick={() => setActiveTab('septembre')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'septembre'
                ? 'bg-[#D9EAD3] text-[#1A3E26] font-bold shadow-xs'
                : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
            }`}
          >
            <span>📌</span>
            <span>1. Septembre 2026 (Ajustement)</span>
          </button>

          <button
            id="tab-budget-type-btn"
            onClick={() => setActiveTab('budget_type')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'budget_type'
                ? 'bg-[#D0E0E3] text-[#1C4587] font-bold shadow-xs'
                : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
            }`}
          >
            <span>🔄</span>
            <span>2. Budget Type Récurrent (Dès Octobre)</span>
          </button>

          <button
            id="tab-objectifs-btn"
            onClick={() => setActiveTab('objectifs')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'objectifs'
                ? 'bg-[#E1D5E7] text-[#4A235A] font-bold shadow-xs'
                : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
            }`}
          >
            <span>🎯</span>
            <span>3. Objectifs d'Épargne (Juillet 2027)</span>
          </button>

          <button
            id="tab-notion-btn"
            onClick={() => setActiveTab('notion')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'notion'
                ? 'bg-[#FFF2CC] text-[#8C6B00] font-bold shadow-xs'
                : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
            }`}
          >
            <span>🎨</span>
            <span>4. Modèle Notion & Copie</span>
          </button>
        </div>
      </div>
    </header>
  );
};
