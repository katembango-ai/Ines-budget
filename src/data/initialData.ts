import { BudgetItem, SavingsGoal, GoldenRule } from '../types';

export const INITIAL_SEPT_INCOME: BudgetItem[] = [
  {
    id: 'inc-1',
    category: 'Salaire mensuel',
    amount: 1250.0,
    notes: 'Fixe mensuel',
    status: 'Reçu',
    isPaid: true,
  },
  {
    id: 'inc-2',
    category: 'Remboursement copine',
    amount: 60.0,
    notes: 'Avance vacances',
    status: 'Attendu',
    isPaid: false,
  },
];

export const INITIAL_SEPT_FIXED: BudgetItem[] = [
  {
    id: 'fix-1',
    category: 'Participation Famille (Mère)',
    amount: 450.0,
    notes: 'Dont 200€ mis de côté par la mère',
    status: 'Obligatoire',
    isPaid: false,
  },
  {
    id: 'fix-2',
    category: 'Épargne SG',
    amount: 100.0,
    notes: 'Virement automatique',
    status: 'Automatique',
    isPaid: false,
  },
  {
    id: 'fix-3',
    category: "Autre Livret d'Épargne",
    amount: 100.0,
    notes: 'Objectif 1100€ en juillet',
    status: 'Automatique',
    isPaid: false,
  },
  {
    id: 'fix-4',
    category: 'Soldage Final Crédit (3x)',
    amount: 137.0,
    notes: 'Dernière échéance ! (05/09)',
    status: 'Prévu 05/09',
    isPaid: false,
  },
  {
    id: 'fix-5',
    category: 'Abonnements (avec Claude, sans Disney+)',
    amount: 41.0,
    notes: 'Abonnement régulier',
    status: 'Prélèvement',
    isPaid: false,
  },
  {
    id: 'fix-6',
    category: 'Résorption Découvert Initial',
    amount: 215.0,
    notes: "Résorption du découvert d'août",
    status: 'Priorité',
    isPaid: false,
  },
];

export const INITIAL_SEPT_PERSONAL: BudgetItem[] = [
  {
    id: 'per-1',
    category: 'Magasins / Shopping',
    amount: 100.0,
    notes: 'Plafond mensuel',
    status: 'En cours',
    isPaid: false,
  },
  {
    id: 'per-2',
    category: 'Coiffure',
    amount: 80.0,
    notes: 'Budget beauté',
    status: 'Prévu',
    isPaid: false,
  },
  {
    id: 'per-3',
    category: 'Beauté',
    amount: 60.0,
    notes: 'Soins / cosmétiques',
    status: 'Prévu',
    isPaid: false,
  },
  {
    id: 'per-4',
    category: 'Resto / Ongles / Cils',
    amount: 40.0,
    notes: 'Sorties & petits soins',
    status: 'En cours',
    isPaid: false,
  },
];

export const INITIAL_STD_INCOME: BudgetItem[] = [
  {
    id: 'std-inc-1',
    category: 'Salaire mensuel',
    amount: 1250.0,
    notes: 'Revenu fixe',
    status: 'Reçu',
    isPaid: true,
  },
];

export const INITIAL_STD_FIXED: BudgetItem[] = [
  {
    id: 'std-fix-1',
    category: 'Participation Famille (Mère)',
    amount: 450.0,
    notes: 'Dont 200€ mis de côté par la mère',
    status: 'Obligatoire',
    isPaid: false,
  },
  {
    id: 'std-fix-2',
    category: 'Épargne SG',
    amount: 100.0,
    notes: 'Virement automatique',
    status: 'Automatique',
    isPaid: false,
  },
  {
    id: 'std-fix-3',
    category: "Autre Livret d'Épargne",
    amount: 100.0,
    notes: 'Objectif 1100€ en juillet 2027',
    status: 'Automatique',
    isPaid: false,
  },
  {
    id: 'std-fix-4',
    category: 'Abonnements (avec Claude)',
    amount: 41.0,
    notes: 'Charges récurrentes',
    status: 'Prélèvement',
    isPaid: false,
  },
  {
    id: 'std-fix-5',
    category: 'Crédit Renouvelable (Payé/Soldé)',
    amount: 0.0,
    notes: 'Terminé depuis septembre ! 🎉',
    status: 'Payé',
    isPaid: true,
  },
];

export const INITIAL_STD_PERSONAL: BudgetItem[] = [
  {
    id: 'std-per-1',
    category: 'Magasins / Shopping',
    amount: 100.0,
    notes: 'Enveloppe plaisir',
    status: 'En cours',
    isPaid: false,
  },
  {
    id: 'std-per-2',
    category: 'Coiffure',
    amount: 80.0,
    notes: 'Budget soin',
    status: 'Prévu',
    isPaid: false,
  },
  {
    id: 'std-per-3',
    category: 'Beauté',
    amount: 60.0,
    notes: 'Budget beauté',
    status: 'Prévu',
    isPaid: false,
  },
  {
    id: 'std-per-4',
    category: 'Resto / Ongles / Cils',
    amount: 40.0,
    notes: 'Budget sorties',
    status: 'En cours',
    isPaid: false,
  },
];

export const INITIAL_SAVINGS_GOALS: SavingsGoal[] = [
  {
    id: 'goal-1',
    title: 'Épargne Globale Sécurité',
    targetAmount: 4000.0,
    currentAmount: 1085.0,
    monthlyContribution: 100.0,
    deadline: 'Juillet 2027',
    category: 'security',
    iconName: 'ShieldCheck',
    notes: 'Virement mensuel de 100€ sur livret principal pour matelas de sécurité',
  },
  {
    id: 'goal-2',
    title: 'Épargne Mère (Garde)',
    targetAmount: 2200.0,
    currentAmount: 0.0,
    monthlyContribution: 200.0,
    deadline: 'Juillet 2027',
    category: 'family',
    iconName: 'HeartHandshake',
    notes: '200€ prélevés sur les 450€ mensuels donnés à la famille et épargnés',
  },
  {
    id: 'goal-3',
    title: 'Livret Secondaire',
    targetAmount: 1100.0,
    currentAmount: 0.0,
    monthlyContribution: 100.0,
    deadline: 'Juillet 2027',
    category: 'secondary',
    iconName: 'PiggyBank',
    notes: "100€ / mois versé sur l'autre livret",
  },
  {
    id: 'goal-4',
    title: 'Projet Voyage (Canada / Albanie)',
    targetAmount: 1000.0,
    currentAmount: 160.0,
    monthlyContribution: 'Marge fin de mois',
    deadline: 'Année 2027',
    category: 'project',
    iconName: 'Plane',
    notes: "Financé par le reste disponible chaque mois dès octobre (179€/mois disponibles)",
  },
];

export const GOLDEN_RULES: GoldenRule[] = [
  {
    id: 1,
    title: 'Coussin de sécurité',
    description: 'Garder au minimum 100 € (et jamais moins de 50 € en urgence absolue) sur le compte principal.',
    status: 'success',
  },
  {
    id: 2,
    title: 'Plafond de Découvert',
    description: 'Limite maximale stricte à -100 € en septembre (passage progressif vers un compte 100% au vert dès octobre).',
    status: 'warning',
  },
  {
    id: 3,
    title: 'Investissements à risque (LCL/Revolut)',
    description: "En pause temporaire tant que la marge de sécurité n'est pas complètement consolidée.",
    status: 'active',
  },
  {
    id: 4,
    title: 'Zéro nouveau crédit',
    description: 'Une fois les 137 € prélevés le 5 septembre, aucun nouveau crédit renouvelable ne sera souscrit.',
    status: 'success',
  },
];
