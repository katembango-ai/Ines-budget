import React, { useState } from 'react';
import { Copy, Check, FileText, Sparkles, BookOpen, ExternalLink } from 'lucide-react';
import { BudgetItem, SavingsGoal } from '../types';
import { formatEuro } from '../utils/formatters';

interface TabNotionProps {
  septIncome: BudgetItem[];
  septFixed: BudgetItem[];
  septPersonal: BudgetItem[];
  stdIncome: BudgetItem[];
  stdFixed: BudgetItem[];
  stdPersonal: BudgetItem[];
  savingsGoals: SavingsGoal[];
}

export const TabNotion: React.FC<TabNotionProps> = ({
  septIncome,
  septFixed,
  septPersonal,
  stdIncome,
  stdFixed,
  stdPersonal,
  savingsGoals,
}) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const generateFullMarkdown = () => {
    return `# 🌸 Mon Budget & Épargne — Inès

> **Règles d'or :**
> - **Coussin de fin de mois :** Finir au-dessus de **+100 €** (limite secours absolue : +50 €).
> - **Plafond de découvert :** Ne plus jamais dépasser **-100 €** (passage à 0 € dès octobre).

---

## 📌 1. Budget de Septembre 2026 (Mois d'Ajustement)

### 📥 Revenus & Entrées
| Catégorie / Description | Montant prévisuel | Statut |
| :--- | :---: | :---: |
${septIncome.map((i) => `| ${i.category} | ${formatEuro(i.amount)} | ${i.status} |`).join('\n')}
| **TOTAL REVENUS** | **${formatEuro(septIncome.reduce((s, i) => s + i.amount, 0))}** | |

### 🔒 Épargne & Charges Fixes
| Poste | Montant | Notes / Échéance | Statut |
| :--- | :---: | :--- | :---: |
${septFixed.map((i) => `| ${i.category} | ${formatEuro(i.amount)} | ${i.notes} | ${i.status} |`).join('\n')}
| **TOTAL FIXES & ÉPARGNE** | **${formatEuro(septFixed.reduce((s, i) => s + i.amount, 0))}** | | |

### 🛍️ Enveloppe Plaisirs & Dépenses Personnelles
| Poste | Plafond | Notes | Statut |
| :--- | :---: | :--- | :---: |
${septPersonal.map((i) => `| ${i.category} | ${formatEuro(i.amount)} | ${i.notes} | ${i.status} |`).join('\n')}
| **TOTAL PLAISIRS** | **${formatEuro(septPersonal.reduce((s, i) => s + i.amount, 0))}** | | |

### 📊 Bilan de Septembre 2026
- **Total Sorties Prévues :** ${formatEuro(septFixed.reduce((s, i) => s + i.amount, 0) + septPersonal.reduce((s, i) => s + i.amount, 0))}
- **Solde Estimé au 30 Septembre :** ${formatEuro(septIncome.reduce((s, i) => s + i.amount, 0) - (septFixed.reduce((s, i) => s + i.amount, 0) + septPersonal.reduce((s, i) => s + i.amount, 0)))}
- **Objectif Respecté :** Tu restes largement sous la limite des -100 € et le crédit de 137 € est 100% éliminé !

---

## 🔄 2. Budget Type Récurrent (Dès Octobre 2026)

| Catégorie | Entrées / Sorties | Remarques |
| :--- | :---: | :--- |
| **Salaire** | + 1 250,00 € | Revenu mensuel fixe |
| **Épargnes & Fixes** | - 691,00 € | Mère (450€) + SG (100€) + Livret (100€) + Abonnements (41€) |
| **Plaisirs / Perso** | - 280,00 € | Shopping + Coiffure + Beauté + Resto/Soins |
| **Reste disponible** | **+ 279,00 €** | **100 € Coussin Intouchable + 179 € Marge Projets/Voyage** |

---

## 🎯 3. Tableau de Suivi des Objectifs (Juillet 2027)

| Projet / Objectif | Cible (€) | Actuel (€) | Effort Mensuel | Échéance |
| :--- | :---: | :---: | :---: | :---: |
${savingsGoals.map((g) => `| ${g.title} | ${formatEuro(g.targetAmount)} | ${formatEuro(g.currentAmount)} | ${typeof g.monthlyContribution === 'number' ? `${formatEuro(g.monthlyContribution)} / mois` : g.monthlyContribution} | ${g.deadline} |`).join('\n')}
`;
  };

  const copyToClipboard = async (text: string, sectionKey: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(sectionKey);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Copy error', err);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top action bar */}
      <div className="bg-gradient-to-r from-[#FFF2CC]/70 via-[#FCE5CD]/40 to-[#E1D5E7]/50 rounded-2xl p-5 border border-[#FFE599] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎨</span>
            <h2 className="text-lg font-bold text-[#8C6B00]">
              Modèle Notion Prêt à l'Emploi
            </h2>
          </div>
          <p className="text-xs text-[#4A5568] max-w-xl">
            Copie en un clic et colle directement dans ta page Notion. Les tableaux, callouts et listes s'importeront automatiquement au format natif Notion !
          </p>
        </div>

        <button
          onClick={() => copyToClipboard(generateFullMarkdown(), 'all')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#1E293B] text-white hover:bg-[#0F172A] shadow-md transition active:scale-98 cursor-pointer shrink-0"
        >
          {copiedSection === 'all' ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Copié pour Notion ! ✨</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copier tout le Modèle Notion</span>
            </>
          )}
        </button>
      </div>

      {/* Notion Sheet Simulation Preview */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6 sm:p-8 max-w-4xl mx-auto font-sans">
        {/* Notion Page Cover & Title */}
        <div className="space-y-4 pb-6 border-b border-[#F1F5F9]">
          <div className="text-4xl">🌸</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] tracking-tight">
            Mon Budget & Épargne — Inès
          </h1>

          {/* Notion Callout Box */}
          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] flex items-start gap-3 text-xs leading-relaxed text-[#334155]">
            <span className="text-base">💡</span>
            <div>
              <p className="font-bold text-[#1E293B] mb-1">Règles d'or :</p>
              <ul className="list-disc list-inside space-y-0.5 text-[#475569]">
                <li><strong>Coussin de fin de mois :</strong> Finir au-dessus de +100 € (limite secours absolue : +50 €).</li>
                <li><strong>Plafond de découvert :</strong> Ne plus jamais dépasser -100 € (passage à 0 € dès octobre).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 1 */}
        <div className="py-6 space-y-4 border-b border-[#F1F5F9]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1E293B] flex items-center gap-2">
              <span>📌</span> 1. Budget de Septembre 2026 (Mois d'Ajustement)
            </h2>
            <button
              onClick={() => copyToClipboard(
                `### 📥 Revenus & Entrées\n| Catégorie | Montant | Statut |\n${septIncome.map((i) => `| ${i.category} | ${formatEuro(i.amount)} | ${i.status} |`).join('\n')}`,
                'sec1'
              )}
              className="text-[11px] text-[#64748B] hover:text-[#1E293B] flex items-center gap-1 bg-[#F8F9FA] px-2.5 py-1 rounded-md border border-[#E2E8F0]"
            >
              {copiedSection === 'sec1' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>Copier section</span>
            </button>
          </div>

          <div className="space-y-4 text-xs">
            {/* Income Table */}
            <div>
              <h3 className="font-bold text-xs text-[#1C4587] mb-2 flex items-center gap-1.5">
                <span>📥</span> Revenus & Entrées
              </h3>
              <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
                <table className="w-full text-left">
                  <thead className="bg-[#D0E0E3]/40 text-[#1C4587] font-semibold border-b border-[#E2E8F0]">
                    <tr>
                      <th className="p-2.5">Catégorie</th>
                      <th className="p-2.5 text-center">Montant prévisuel</th>
                      <th className="p-2.5 text-center">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {septIncome.map((i) => (
                      <tr key={i.id} className="hover:bg-[#F8F9FA]">
                        <td className="p-2.5">{i.category}</td>
                        <td className="p-2.5 text-center font-semibold">{formatEuro(i.amount)}</td>
                        <td className="p-2.5 text-center">{i.status}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#EFEFEF]/50 font-bold">
                      <td className="p-2.5">TOTAL REVENUS</td>
                      <td className="p-2.5 text-center text-[#1C4587]">
                        {formatEuro(septIncome.reduce((s, i) => s + i.amount, 0))}
                      </td>
                      <td className="p-2.5"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Fixed Table */}
            <div>
              <h3 className="font-bold text-xs text-[#A64D00] mb-2 flex items-center gap-1.5">
                <span>🔒</span> Épargne & Charges Fixes
              </h3>
              <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
                <table className="w-full text-left">
                  <thead className="bg-[#FCE5CD]/40 text-[#A64D00] font-semibold border-b border-[#E2E8F0]">
                    <tr>
                      <th className="p-2.5">Poste</th>
                      <th className="p-2.5 text-center">Montant</th>
                      <th className="p-2.5">Notes / Échéance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {septFixed.map((i) => (
                      <tr key={i.id} className="hover:bg-[#F8F9FA]">
                        <td className="p-2.5 font-medium">{i.category}</td>
                        <td className="p-2.5 text-center font-semibold text-[#A64D00]">-{formatEuro(i.amount)}</td>
                        <td className="p-2.5 text-[#64748B]">{i.notes}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#EFEFEF]/50 font-bold">
                      <td className="p-2.5">TOTAL FIXES & ÉPARGNE</td>
                      <td className="p-2.5 text-center text-[#A64D00]">
                        -{formatEuro(septFixed.reduce((s, i) => s + i.amount, 0))}
                      </td>
                      <td className="p-2.5"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Personal Table */}
            <div>
              <h3 className="font-bold text-xs text-[#8C6B00] mb-2 flex items-center gap-1.5">
                <span>🛍️</span> Enveloppe Plaisirs & Dépenses Personnelles
              </h3>
              <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
                <table className="w-full text-left">
                  <thead className="bg-[#FFF2CC]/50 text-[#8C6B00] font-semibold border-b border-[#E2E8F0]">
                    <tr>
                      <th className="p-2.5">Poste</th>
                      <th className="p-2.5 text-center">Plafond</th>
                      <th className="p-2.5 text-center">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {septPersonal.map((i) => (
                      <tr key={i.id} className="hover:bg-[#F8F9FA]">
                        <td className="p-2.5 font-medium">{i.category}</td>
                        <td className="p-2.5 text-center font-semibold text-[#8C6B00]">-{formatEuro(i.amount)}</td>
                        <td className="p-2.5 text-center">{i.status}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#EFEFEF]/50 font-bold">
                      <td className="p-2.5">TOTAL PLAISIRS</td>
                      <td className="p-2.5 text-center text-[#8C6B00]">
                        -{formatEuro(septPersonal.reduce((s, i) => s + i.amount, 0))}
                      </td>
                      <td className="p-2.5"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bilan Callout */}
            <div className="p-4 rounded-xl bg-[#D9D2E9]/30 border border-[#D9D2E9] text-xs">
              <h4 className="font-bold text-[#4A235A] mb-1">📊 Bilan de Septembre 2026</h4>
              <p className="text-[#334155]">Total Sorties Prévues : <strong>1 323,00 €</strong></p>
              <p className="text-[#334155]">Solde Estimé au 30 Septembre : <strong className="text-[#274E13]">-13,00 €</strong></p>
              <p className="text-emerald-700 font-semibold mt-1">✅ Objectif Respecté : Largement sous la limite des -100 € et crédit soldé à 100% !</p>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="py-6 space-y-4 border-b border-[#F1F5F9]">
          <h2 className="text-base font-bold text-[#1E293B] flex items-center gap-2">
            <span>🔄</span> 2. Budget Type Récurrent (Dès Octobre 2026)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] text-xs">
            <table className="w-full text-left">
              <thead className="bg-[#F8F9FA] text-[#475569] font-semibold border-b border-[#E2E8F0]">
                <tr>
                  <th className="p-2.5">Catégorie</th>
                  <th className="p-2.5 text-center">Entrées / Sorties</th>
                  <th className="p-2.5">Remarques</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                <tr>
                  <td className="p-2.5 font-bold">Salaire</td>
                  <td className="p-2.5 text-center font-bold text-[#1C4587]">+1 250,00 €</td>
                  <td className="p-2.5 text-[#64748B]">Revenu mensuel fixe</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold">Épargnes & Fixes</td>
                  <td className="p-2.5 text-center font-bold text-[#A64D00]">-691,00 €</td>
                  <td className="p-2.5 text-[#64748B]">Mère (450€ dont 200€ épargnés) + SG (100€) + Livret (100€) + Abonnements (41€)</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold">Plaisirs / Perso</td>
                  <td className="p-2.5 text-center font-bold text-[#8C6B00]">-280,00 €</td>
                  <td className="p-2.5 text-[#64748B]">Shopping + Coiffure + Beauté + Resto/Soins</td>
                </tr>
                <tr className="bg-[#D9EAD3]/40 font-black text-[#1A3E26]">
                  <td className="p-2.5">Reste disponible garanti</td>
                  <td className="p-2.5 text-center">+279,00 €</td>
                  <td className="p-2.5 font-semibold">100 € Coussin Intouchable + 179 € Marge Projets/Voyage</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3 */}
        <div className="pt-6 space-y-4">
          <h2 className="text-base font-bold text-[#1E293B] flex items-center gap-2">
            <span>🎯</span> 3. Tableau de Suivi des Objectifs (Juillet 2027)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] text-xs">
            <table className="w-full text-left">
              <thead className="bg-[#E1D5E7]/40 text-[#4A235A] font-semibold border-b border-[#E2E8F0]">
                <tr>
                  <th className="p-2.5">Projet / Objectif</th>
                  <th className="p-2.5 text-center">Cible (€)</th>
                  <th className="p-2.5 text-center">Actuel (€)</th>
                  <th className="p-2.5 text-center">Effort Mensuel</th>
                  <th className="p-2.5 text-center">Échéance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {savingsGoals.map((g) => (
                  <tr key={g.id} className="hover:bg-[#F8F9FA]">
                    <td className="p-2.5 font-semibold">{g.title}</td>
                    <td className="p-2.5 text-center font-bold">{formatEuro(g.targetAmount)}</td>
                    <td className="p-2.5 text-center">{formatEuro(g.currentAmount)}</td>
                    <td className="p-2.5 text-center">
                      {typeof g.monthlyContribution === 'number'
                        ? `${formatEuro(g.monthlyContribution)} / mois`
                        : g.monthlyContribution}
                    </td>
                    <td className="p-2.5 text-center">{g.deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
