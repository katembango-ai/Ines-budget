export type StatusType = 
  | 'Reçu' 
  | 'Attendu' 
  | 'Obligatoire' 
  | 'Automatique' 
  | 'Prévu 05/09' 
  | 'Prélèvement' 
  | 'Priorité' 
  | 'En cours' 
  | 'Prévu' 
  | 'Payé' 
  | 'Optionnel';

export interface BudgetItem {
  id: string;
  category: string;
  amount: number;
  notes: string;
  status: string;
  isPaid?: boolean;
}

export interface BudgetSection {
  id: string;
  title: string;
  colorType: 'income' | 'fixed' | 'personal' | 'savings';
  bgPastel: string;
  borderPastel: string;
  textAccent: string;
  items: BudgetItem[];
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number | string;
  deadline: string;
  category: 'security' | 'family' | 'secondary' | 'project';
  iconName: string;
  notes?: string;
}

export interface GoldenRule {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'warning' | 'success';
}
