export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatEuroShort(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusBadgeStyle(status: string): { bg: string; text: string; border: string } {
  const s = status.toLowerCase();
  if (s.includes('reçu') || s.includes('terminé') || s.includes('payé') || s.includes('vert')) {
    return { bg: 'bg-[#D9EAD3]/70', text: 'text-[#274E13]', border: 'border-[#B7D7AB]' };
  }
  if (s.includes('attendu') || s.includes('en cours') || s.includes('en attente')) {
    return { bg: 'bg-[#FFF2CC]/80', text: 'text-[#8C6B00]', border: 'border-[#FFE599]' };
  }
  if (s.includes('obligatoire') || s.includes('priorité') || s.includes('alerte') || s.includes('dernière')) {
    return { bg: 'bg-[#FCE5CD]/90', text: 'text-[#A64D00]', border: 'border-[#F9CB9C]' };
  }
  if (s.includes('automatique') || s.includes('prélèvement')) {
    return { bg: 'bg-[#E1D5E7]/70', text: 'text-[#4A235A]', border: 'border-[#D5A6BD]' };
  }
  if (s.includes('prévu')) {
    return { bg: 'bg-[#D0E0E3]/70', text: 'text-[#1C4587]', border: 'border-[#A2C4C9]' };
  }
  return { bg: 'bg-[#EFEFEF]', text: 'text-[#4A5568]', border: 'border-[#D1D5DB]' };
}
