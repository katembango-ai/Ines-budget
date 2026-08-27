import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { BudgetItem, SavingsGoal } from '../types';

export async function exportBudgetToExcel(
  septIncome: BudgetItem[],
  septFixed: BudgetItem[],
  septPersonal: BudgetItem[],
  stdIncome: BudgetItem[],
  stdFixed: BudgetItem[],
  stdPersonal: BudgetItem[],
  savingsGoals: SavingsGoal[]
) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Inès';
  wb.lastModifiedBy = 'Inès Budget App';
  wb.created = new Date();
  wb.modified = new Date();

  // Colors
  const PASTEL_INCOME_ARGB = 'FFD0E0E3';    // Soft Blue
  const PASTEL_FIXED_ARGB = 'FFFCE5CD';     // Soft Peach
  const PASTEL_PERSONAL_ARGB = 'FFFFF2CC';  // Soft Yellow
  const PASTEL_SUBHEADER_ARGB = 'FFEFEFEF'; // Soft Grey
  const PASTEL_SAVINGS_ARGB = 'FFE1D5E7';   // Soft Lavender
  const PASTEL_TOTAL_ARGB = 'FFD9D2E9';     // Purple Accent

  const thinBorder: Partial<ExcelJS.Borders> = {
    top: { style: 'thin', color: { argb: 'FFE0E0E0' } },
    left: { style: 'thin', color: { argb: 'FFE0E0E0' } },
    bottom: { style: 'thin', color: { argb: 'FFE0E0E0' } },
    right: { style: 'thin', color: { argb: 'FFE0E0E0' } },
  };

  const doubleBottomBorder: Partial<ExcelJS.Borders> = {
    top: { style: 'thin', color: { argb: 'FFE0E0E0' } },
    left: { style: 'thin', color: { argb: 'FFE0E0E0' } },
    bottom: { style: 'double', color: { argb: 'FF333333' } },
    right: { style: 'thin', color: { argb: 'FFE0E0E0' } },
  };

  // ==========================================
  // TAB 1: Septembre 2026
  // ==========================================
  const ws1 = wb.addWorksheet('Septembre 2026', {
    views: [{ showGridLines: true }],
  });

  // Title
  ws1.mergeCells('A1:D1');
  const titleCell1 = ws1.getCell('A1');
  titleCell1.value = 'BUDGET PERSONNEL — SEPTEMBRE 2026';
  titleCell1.font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FF274E13' } };
  titleCell1.alignment = { vertical: 'middle' };
  ws1.getRow(1).height = 28;

  let currentRow = 3;

  // Section 1: Revenus
  ws1.getCell(`A${currentRow}`).value = 'REVENUS ET ENTRÉES EXCEPTIONNELLES';
  ws1.getCell(`A${currentRow}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  currentRow++;

  const headers = ['Catégorie / Description', 'Montant Prévisuel (€)', 'Notes & Suivi', 'Statut'];
  const headerRow1 = ws1.getRow(currentRow);
  headers.forEach((h, idx) => {
    const cell = headerRow1.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_INCOME_ARGB } };
    cell.alignment = { horizontal: idx === 1 || idx === 3 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  currentRow++;

  const incomeStartRow = currentRow;
  septIncome.forEach((item) => {
    const row = ws1.getRow(currentRow);
    row.getCell(1).value = item.category;
    row.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(1).border = thinBorder;

    const amtCell = row.getCell(2);
    amtCell.value = Number(item.amount);
    amtCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    amtCell.numFmt = '#,##0.00 €';
    amtCell.border = thinBorder;

    row.getCell(3).value = item.notes;
    row.getCell(3).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(3).border = thinBorder;

    row.getCell(4).value = item.status;
    row.getCell(4).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(4).alignment = { horizontal: 'center' };
    row.getCell(4).border = thinBorder;
    currentRow++;
  });
  const incomeEndRow = currentRow - 1;

  // Income Total
  const totalIncRow = ws1.getRow(currentRow);
  totalIncRow.getCell(1).value = 'TOTAL REVENUS';
  totalIncRow.getCell(1).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };

  const totIncCell = totalIncRow.getCell(2);
  totIncCell.value = { formula: `SUM(B${incomeStartRow}:B${incomeEndRow})` };
  totIncCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  totIncCell.numFmt = '#,##0.00 €';

  for (let c = 1; c <= 4; c++) {
    const cell = totalIncRow.getCell(c);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SUBHEADER_ARGB } };
    cell.border = thinBorder;
  }
  const septTotalIncRowIdx = currentRow;
  currentRow += 2;

  // Section 2: Fixes
  ws1.getCell(`A${currentRow}`).value = 'ÉPARGNE ET DÉPENSES FIXES';
  ws1.getCell(`A${currentRow}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  currentRow++;

  const headerRow2 = ws1.getRow(currentRow);
  headers.forEach((h, idx) => {
    const cell = headerRow2.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_FIXED_ARGB } };
    cell.alignment = { horizontal: idx === 1 || idx === 3 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  currentRow++;

  const fixedStartRow = currentRow;
  septFixed.forEach((item) => {
    const row = ws1.getRow(currentRow);
    row.getCell(1).value = item.category;
    row.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(1).border = thinBorder;

    const amtCell = row.getCell(2);
    amtCell.value = Number(item.amount);
    amtCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    amtCell.numFmt = '#,##0.00 €';
    amtCell.border = thinBorder;

    row.getCell(3).value = item.notes;
    row.getCell(3).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(3).border = thinBorder;

    row.getCell(4).value = item.status;
    row.getCell(4).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(4).alignment = { horizontal: 'center' };
    row.getCell(4).border = thinBorder;
    currentRow++;
  });
  const fixedEndRow = currentRow - 1;

  const totalFixRow = ws1.getRow(currentRow);
  totalFixRow.getCell(1).value = 'TOTAL FIXES ET ÉPARGNE';
  totalFixRow.getCell(1).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };

  const totFixCell = totalFixRow.getCell(2);
  totFixCell.value = { formula: `SUM(B${fixedStartRow}:B${fixedEndRow})` };
  totFixCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  totFixCell.numFmt = '#,##0.00 €';

  for (let c = 1; c <= 4; c++) {
    const cell = totalFixRow.getCell(c);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SUBHEADER_ARGB } };
    cell.border = thinBorder;
  }
  const septTotalFixRowIdx = currentRow;
  currentRow += 2;

  // Section 3: Perso
  ws1.getCell(`A${currentRow}`).value = 'DÉPENSES PERSONNELLES ET PLAISIRS';
  ws1.getCell(`A${currentRow}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  currentRow++;

  const headerRow3 = ws1.getRow(currentRow);
  headers.forEach((h, idx) => {
    const cell = headerRow3.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_PERSONAL_ARGB } };
    cell.alignment = { horizontal: idx === 1 || idx === 3 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  currentRow++;

  const persoStartRow = currentRow;
  septPersonal.forEach((item) => {
    const row = ws1.getRow(currentRow);
    row.getCell(1).value = item.category;
    row.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(1).border = thinBorder;

    const amtCell = row.getCell(2);
    amtCell.value = Number(item.amount);
    amtCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    amtCell.numFmt = '#,##0.00 €';
    amtCell.border = thinBorder;

    row.getCell(3).value = item.notes;
    row.getCell(3).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(3).border = thinBorder;

    row.getCell(4).value = item.status;
    row.getCell(4).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row.getCell(4).alignment = { horizontal: 'center' };
    row.getCell(4).border = thinBorder;
    currentRow++;
  });
  const persoEndRow = currentRow - 1;

  const totalPersoRow = ws1.getRow(currentRow);
  totalPersoRow.getCell(1).value = 'TOTAL DÉPENSES PERSO';
  totalPersoRow.getCell(1).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };

  const totPersoCell = totalPersoRow.getCell(2);
  totPersoCell.value = { formula: `SUM(B${persoStartRow}:B${persoEndRow})` };
  totPersoCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  totPersoCell.numFmt = '#,##0.00 €';

  for (let c = 1; c <= 4; c++) {
    const cell = totalPersoRow.getCell(c);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SUBHEADER_ARGB } };
    cell.border = thinBorder;
  }
  const septTotalPersoRowIdx = currentRow;
  currentRow += 2;

  // Section 4: Bilan
  ws1.getCell(`A${currentRow}`).value = 'RÉSUMÉ ET SOLDE DU MOIS';
  ws1.getCell(`A${currentRow}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  currentRow++;

  ws1.mergeCells(`A${currentRow}:C${currentRow}`);
  const summaryLabelCell = ws1.getCell(`A${currentRow}`);
  summaryLabelCell.value = 'Reste disponible théorique sur le compte en fin de mois :';
  summaryLabelCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };

  const finalCell = ws1.getCell(`D${currentRow}`);
  finalCell.value = { formula: `B${septTotalIncRowIdx}-(B${septTotalFixRowIdx}+B${septTotalPersoRowIdx})` };
  finalCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  finalCell.numFmt = '#,##0.00 €';
  finalCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_TOTAL_ARGB } };
  finalCell.border = doubleBottomBorder;
  finalCell.alignment = { horizontal: 'center' };
  currentRow += 2;

  ws1.getCell(`A${currentRow}`).value = 'Note sur le découvert :';
  ws1.getCell(`A${currentRow}`).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  ws1.getCell(`B${currentRow}`).value = 'Limite max fixée à -100 € (objectif d\'être à -13 € max fin septembre).';
  ws1.getCell(`B${currentRow}`).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };

  // ==========================================
  // TAB 2: Budget Type (Mois Standard)
  // ==========================================
  const ws2 = wb.addWorksheet('Budget Type (Mois Standard)', {
    views: [{ showGridLines: true }],
  });

  ws2.mergeCells('A1:D1');
  const titleCell2 = ws2.getCell('A1');
  titleCell2.value = 'BUDGET MENSUEL TYPE (RÉCURRENT DÈS OCTOBRE)';
  titleCell2.font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FF274E13' } };
  titleCell2.alignment = { vertical: 'middle' };
  ws2.getRow(1).height = 28;

  let row2 = 3;
  ws2.getCell(`A${row2}`).value = 'REVENUS MENSUELS';
  ws2.getCell(`A${row2}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  row2++;

  const stdHeaders = ['Catégorie / Description', 'Montant (€)', 'Notes'];
  const hRowStd1 = ws2.getRow(row2);
  stdHeaders.forEach((h, idx) => {
    const cell = hRowStd1.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_INCOME_ARGB } };
    cell.alignment = { horizontal: idx === 1 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  row2++;

  const stdIncStart = row2;
  stdIncome.forEach((item) => {
    const r = ws2.getRow(row2);
    r.getCell(1).value = item.category;
    r.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(1).border = thinBorder;

    const amtCell = r.getCell(2);
    amtCell.value = Number(item.amount);
    amtCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    amtCell.numFmt = '#,##0.00 €';
    amtCell.border = thinBorder;

    r.getCell(3).value = item.notes;
    r.getCell(3).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(3).border = thinBorder;
    row2++;
  });
  const stdIncEnd = row2 - 1;

  const stdTotIncRow = ws2.getRow(row2);
  stdTotIncRow.getCell(1).value = 'TOTAL REVENUS';
  stdTotIncRow.getCell(1).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  const stdTotIncCell = stdTotIncRow.getCell(2);
  stdTotIncCell.value = { formula: `SUM(B${stdIncStart}:B${stdIncEnd})` };
  stdTotIncCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  stdTotIncCell.numFmt = '#,##0.00 €';
  for (let c = 1; c <= 3; c++) {
    stdTotIncRow.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SUBHEADER_ARGB } };
    stdTotIncRow.getCell(c).border = thinBorder;
  }
  const stdTotIncRowIdx = row2;
  row2 += 2;

  // Std Fixes
  ws2.getCell(`A${row2}`).value = 'ÉPARGNE AUTOMATIQUE ET CHARGES FIXES';
  ws2.getCell(`A${row2}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  row2++;

  const hRowStd2 = ws2.getRow(row2);
  stdHeaders.forEach((h, idx) => {
    const cell = hRowStd2.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_FIXED_ARGB } };
    cell.alignment = { horizontal: idx === 1 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  row2++;

  const stdFixStart = row2;
  stdFixed.forEach((item) => {
    const r = ws2.getRow(row2);
    r.getCell(1).value = item.category;
    r.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(1).border = thinBorder;

    const amtCell = r.getCell(2);
    amtCell.value = Number(item.amount);
    amtCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    amtCell.numFmt = '#,##0.00 €';
    amtCell.border = thinBorder;

    r.getCell(3).value = item.notes;
    r.getCell(3).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(3).border = thinBorder;
    row2++;
  });
  const stdFixEnd = row2 - 1;

  const stdTotFixRow = ws2.getRow(row2);
  stdTotFixRow.getCell(1).value = 'TOTAL FIXES ET ÉPARGNE';
  stdTotFixRow.getCell(1).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  const stdTotFixCell = stdTotFixRow.getCell(2);
  stdTotFixCell.value = { formula: `SUM(B${stdFixStart}:B${stdFixEnd})` };
  stdTotFixCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  stdTotFixCell.numFmt = '#,##0.00 €';
  for (let c = 1; c <= 3; c++) {
    stdTotFixRow.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SUBHEADER_ARGB } };
    stdTotFixRow.getCell(c).border = thinBorder;
  }
  const stdTotFixRowIdx = row2;
  row2 += 2;

  // Std Perso
  ws2.getCell(`A${row2}`).value = 'DÉPENSES PERSONNELLES (ENVELOPPES)';
  ws2.getCell(`A${row2}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  row2++;

  const hRowStd3 = ws2.getRow(row2);
  stdHeaders.forEach((h, idx) => {
    const cell = hRowStd3.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_PERSONAL_ARGB } };
    cell.alignment = { horizontal: idx === 1 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  row2++;

  const stdPersoStart = row2;
  stdPersonal.forEach((item) => {
    const r = ws2.getRow(row2);
    r.getCell(1).value = item.category;
    r.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(1).border = thinBorder;

    const amtCell = r.getCell(2);
    amtCell.value = Number(item.amount);
    amtCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    amtCell.numFmt = '#,##0.00 €';
    amtCell.border = thinBorder;

    r.getCell(3).value = item.notes;
    r.getCell(3).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(3).border = thinBorder;
    row2++;
  });
  const stdPersoEnd = row2 - 1;

  const stdTotPersoRow = ws2.getRow(row2);
  stdTotPersoRow.getCell(1).value = 'TOTAL DÉPENSES PERSO';
  stdTotPersoRow.getCell(1).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  const stdTotPersoCell = stdTotPersoRow.getCell(2);
  stdTotPersoCell.value = { formula: `SUM(B${stdPersoStart}:B${stdPersoEnd})` };
  stdTotPersoCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  stdTotPersoCell.numFmt = '#,##0.00 €';
  for (let c = 1; c <= 3; c++) {
    stdTotPersoRow.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SUBHEADER_ARGB } };
    stdTotPersoRow.getCell(c).border = thinBorder;
  }
  const stdTotPersoRowIdx = row2;
  row2 += 2;

  // Std Bilan
  ws2.getCell(`A${row2}`).value = 'MARGE ET COUSSIN FIN DE MOIS';
  ws2.getCell(`A${row2}`).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF1C4587' } };
  row2++;

  ws2.mergeCells(`A${row2}:B${row2}`);
  const stdFinalLabel = ws2.getCell(`A${row2}`);
  stdFinalLabel.value = 'SOLDE DE FIN DE MOIS GARANTI :';
  stdFinalLabel.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };

  const stdFinalCell = ws2.getCell(`C${row2}`);
  stdFinalCell.value = { formula: `B${stdTotIncRowIdx}-(B${stdTotFixRowIdx}+B${stdTotPersoRowIdx})` };
  stdFinalCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  stdFinalCell.numFmt = '#,##0.00 €';
  stdFinalCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_TOTAL_ARGB } };
  stdFinalCell.border = doubleBottomBorder;
  stdFinalCell.alignment = { horizontal: 'center' };
  row2 += 2;

  ws2.getCell(`A${row2}`).value = 'Allocation conseillée du solde :';
  ws2.getCell(`A${row2}`).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  ws2.getCell(`B${row2}`).value = '100 € Coussin Intouchable | 141 € Nourriture / Transport / Projets Voyage';
  ws2.getCell(`B${row2}`).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };

  // ==========================================
  // TAB 3: Objectifs d'Épargne
  // ==========================================
  const ws3 = wb.addWorksheet('Objectifs Épargne & Projets', {
    views: [{ showGridLines: true }],
  });

  ws3.mergeCells('A1:E1');
  const titleCell3 = ws3.getCell('A1');
  titleCell3.value = "SUIVI DES OBJECTIFS D'ÉPARGNE ET PROJETS (JUILLET 2027)";
  titleCell3.font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FF274E13' } };
  titleCell3.alignment = { vertical: 'middle' };
  ws3.getRow(1).height = 28;

  let row3 = 3;
  const objHeaders = ['Objectif / Projet', 'Montant Cible (€)', 'Épargne Actuelle (€)', 'Effort Mensuel (€)', 'Échéance'];
  const hRowObj = ws3.getRow(row3);
  objHeaders.forEach((h, idx) => {
    const cell = hRowObj.getCell(idx + 1);
    cell.value = h;
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PASTEL_SAVINGS_ARGB } };
    cell.alignment = { horizontal: idx > 0 ? 'center' : 'left', vertical: 'middle' };
    cell.border = thinBorder;
  });
  row3++;

  savingsGoals.forEach((goal) => {
    const r = ws3.getRow(row3);
    r.getCell(1).value = goal.title;
    r.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    r.getCell(1).border = thinBorder;

    const targetCell = r.getCell(2);
    targetCell.value = Number(goal.targetAmount);
    targetCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    targetCell.numFmt = '#,##0.00 €';
    targetCell.border = thinBorder;

    const currCell = r.getCell(3);
    currCell.value = Number(goal.currentAmount);
    currCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    currCell.numFmt = '#,##0.00 €';
    currCell.border = thinBorder;

    const effortCell = r.getCell(4);
    if (typeof goal.monthlyContribution === 'number') {
      effortCell.value = goal.monthlyContribution;
      effortCell.numFmt = '#,##0.00 €';
    } else {
      effortCell.value = String(goal.monthlyContribution);
    }
    effortCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    effortCell.alignment = { horizontal: 'center' };
    effortCell.border = thinBorder;

    const deadCell = r.getCell(5);
    deadCell.value = goal.deadline;
    deadCell.font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    deadCell.alignment = { horizontal: 'center' };
    deadCell.border = thinBorder;
    row3++;
  });

  row3 += 2;
  ws3.getCell(`A${row3}`).value = "RÈGLES D'OR DU BUDGET :";
  ws3.getCell(`A${row3}`).font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF333333' } };
  row3++;

  const rules = [
    '1. Coussin de sécurité : Garder au minimum 100 € (et jamais moins de 50 € en urgence) sur le compte principal.',
    '2. Découvert : Limite maximale stricte à -100 € (passage progressif vers un compte 100% au vert dès octobre).',
    '3. Investissements risque (LCL/Revolut) : En pause temporaire tant que la marge de sécurité n\'est pas complètement consolidée.',
    '4. Zéro crédit : Une fois les 137 € prélevés le 5 septembre, aucun nouveau crédit renouvelable ne sera souscrit.',
  ];

  rules.forEach((rule) => {
    const r = ws3.getRow(row3);
    r.getCell(1).value = rule;
    r.getCell(1).font = { name: 'Arial', size: 10, color: { argb: 'FF333333' } };
    row3++;
  });

  // Adjust column widths across all sheets
  [ws1, ws2, ws3].forEach((ws) => {
    ws.columns.forEach((col) => {
      let maxLen = 12;
      col.eachCell?.({ includeEmpty: false }, (cell) => {
        if (cell.value) {
          const strVal = typeof cell.value === 'object' && 'formula' in cell.value 
            ? '1 250,00 €' 
            : String(cell.value);
          maxLen = Math.max(maxLen, strVal.length + 3);
        }
      });
      col.width = Math.min(Math.max(maxLen, 14), 50);
    });
  });

  // Export buffer & download
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, 'Budget_et_Epargne_Ines.xlsx');
}
