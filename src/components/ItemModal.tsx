import React, { useState, useEffect } from 'react';
import { X, Plus, Check } from 'lucide-react';
import { BudgetItem } from '../types';

interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: BudgetItem) => void;
  sectionTitle: string;
  initialItem?: BudgetItem | null;
}

export const ItemModal: React.FC<ItemModalProps> = ({
  isOpen,
  onClose,
  onSave,
  sectionTitle,
  initialItem,
}) => {
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('Prévu');

  useEffect(() => {
    if (initialItem) {
      setCategory(initialItem.category);
      setAmount(initialItem.amount.toString());
      setNotes(initialItem.notes);
      setStatus(initialItem.status);
    } else {
      setCategory('');
      setAmount('');
      setNotes('');
      setStatus('Prévu');
    }
  }, [initialItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category.trim() || isNaN(Number(amount))) return;

    onSave({
      id: initialItem ? initialItem.id : `item-${Date.now()}`,
      category: category.trim(),
      amount: parseFloat(amount) || 0,
      notes: notes.trim(),
      status: status.trim() || 'Prévu',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E2E8F0] animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
          <h3 className="text-base font-semibold text-[#1E293B]">
            {initialItem ? 'Modifier le poste' : `Ajouter un poste — ${sectionTitle}`}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Catégorie / Description
            </label>
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Ex: Salaire, Shopping, Abonnement..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#A2C4C9] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Montant (€)
            </label>
            <input
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ex: 100.00"
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#A2C4C9] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Notes & Suivi
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: Virement le 5, Avance vacances..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#A2C4C9] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Statut
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {['Reçu', 'Attendu', 'Obligatoire', 'Automatique', 'Prélèvement', 'En cours', 'Prévu', 'Payé'].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-2.5 py-1 text-xs rounded-md transition ${
                    status === s
                      ? 'bg-[#1E293B] text-white font-medium'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#CBD5E1] text-[#475569]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:bg-[#F1F5F9] rounded-lg transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1A3E26] hover:bg-[#142F1D] rounded-lg transition shadow-xs flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Enregistrer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
