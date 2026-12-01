import fs from 'node:fs/promises';
import { SpreadsheetFile, Workbook } from '@oai/artifact-tool';

const outputDir = '/Users/pseurey/Code/openmrs-content-amrs/outputs/handwritten-electrical-list';
const workbook = Workbook.create();
const sheet = workbook.worksheets.add('Materials List');
sheet.showGridLines = false;

const rows = [
  [1, 'Conduit pipe', '20 mm', 35, 'pcs', null, null, ''],
  [2, 'Conduit corners', '20 mm', 40, 'pcs', null, null, 'Item name read as “corners”.'],
  [3, 'Saddle clips', '', 40, 'pcs', null, null, ''],
  [4, 'Ceiling board / gypsum', '', 35, 'pcs', null, null, 'Handwriting unclear; confirm item description.'],
  [5, 'Round covers', '', 35, 'pcs', null, null, ''],
  [6, 'Gypsum screws', '', 1, 'packet', null, null, ''],
  [7, 'Insulating tape', 'Big brown', 2, 'pcs', null, null, 'Color/size wording may read “big brown”.'],
  [8, 'Double socket', '', 7, 'pcs', null, null, ''],
  [9, 'Single socket', '', 10, 'pcs', null, null, ''],
  [10, 'Switch, 1 gang, 2 way', '', 10, 'pcs', null, null, ''],
  [11, 'Switch, 2 gang, 2 way', '', 3, 'pcs', null, null, ''],
  [12, 'Switch, 3 gang, 2 way', '', 2, 'pcs', null, null, ''],
  [13, 'Switch, 4 gang, 2 way', '', 1, 'pcs', null, null, 'Quantity is difficult to read; confirm.'],
  [14, 'MCB', '20 A', 3, 'pcs', null, null, ''],
  [15, 'MCB', '32 A', 10, 'pcs', null, null, ''],
  [16, 'MCB', '63 A', 1, 'pcs', null, null, ''],
  [17, 'Electrical cable', '1.5 mm², brown', 2, 'rolls', null, null, ''],
  [18, 'Electrical cable', '1.5 mm², blue (handwriting resembles “U”)', 2, 'rolls', null, null, 'Color inferred from the handwritten “U”; please confirm.'],
  [19, 'Electrical cable', '1.5 mm², green', 2, 'rolls', null, null, ''],
  [20, 'Electrical cable', '1.5 mm², yellow', 15, 'm', null, null, ''],
  [21, 'Electrical cable', '6.0 mm²', null, '', null, null, 'Item appears at the bottom edge of the first photo; quantity and unit are not legible.'],
  [22, 'Electrical cable', '2.5 mm², red (possibly “RPL”)', 1, 'roll', null, null, 'Color/marking unclear; confirm.'],
  [23, 'Electrical cable', '2.5 mm², black', 1, 'roll', null, null, ''],
  [24, 'Electrical cable', '2.5 mm², green', 1, 'roll', null, null, ''],
  [25, 'Instant switch', '45 A', 2, 'pcs', null, null, ''],
  [26, 'Cooker socket / connector', '', 1, 'pc', null, null, 'Handwriting looks like “socket / connector”; confirm.'],
  [27, 'Straight lamp holders', '', 4, 'pcs', null, null, ''],
  [28, 'LED round', '', 4, 'pcs', null, null, 'A nearby mark may say “1 packet”; quantity/unit unclear.'],
  [29, 'B.A. screws', '3.5 mm', 1, 'packet', null, null, 'Item abbreviation is unclear; confirm “B.A.”'],
];

sheet.getRange('A1:H1').merge();
sheet.getRange('A1').values = [['Electrical Materials List']];
sheet.getRange('A2:H2').merge();
sheet.getRange('A2').values = [['Transcribed from the supplied handwritten photos. Confirm rows with notes before ordering.']];
sheet.getRange('A4:H4').values = [['No.', 'Item', 'Specification / color', 'Quantity', 'Unit', 'Price per unit', 'Total', 'Notes']];
sheet.getRange(`A5:H${4 + rows.length}`).values = rows;
sheet.getRange('G5').formulas = [['=IF(OR(D5="",F5=""),"",D5*F5)']];
sheet.getRange(`G5:G${4 + rows.length}`).fillDown();
const totalRow = 5 + rows.length;
sheet.getRange(`F${totalRow}:G${totalRow}`).values = [['Grand total', null]];
sheet.getRange(`G${totalRow}`).formulas = [[`=IF(COUNT(F5:F${4 + rows.length})=0,"",SUM(G5:G${4 + rows.length}))`]];

sheet.getRange('A1:H1').format = { font: { name: 'Arial', size: 15, bold: true, color: '#17365D' }, verticalAlignment: 'center' };
sheet.getRange('A2:H2').format = { font: { name: 'Arial', size: 10, italic: true, color: '#595959' }, verticalAlignment: 'center' };
sheet.getRange('A4:H4').format = { fill: '#1F4E78', font: { name: 'Arial', size: 10, bold: true, color: '#FFFFFF' }, horizontalAlignment: 'center', verticalAlignment: 'center', wrapText: true };
sheet.getRange(`A5:H${totalRow}`).format = { font: { name: 'Arial', size: 10, color: '#222222' }, verticalAlignment: 'center' };
sheet.getRange(`F5:F${4 + rows.length}`).format = { fill: '#FFF2CC', numberFormat: '#,##0.00' };
sheet.getRange(`G5:G${totalRow}`).format.numberFormat = '#,##0.00';
sheet.getRange(`A${totalRow}:G${totalRow}`).format = { font: { name: 'Arial', size: 10, bold: true, color: '#17365D' }, borders: { top: { style: 'thin', color: '#1F4E78' } } };
sheet.getRange(`H5:H${4 + rows.length}`).format = { font: { name: 'Arial', size: 9, color: '#7F6000' }, wrapText: true, verticalAlignment: 'center' };
sheet.getRange(`A4:H${4 + rows.length}`).format.borders = { insideHorizontal: { style: 'thin', color: '#D9E2F3' } };
sheet.getRange('A:A').format.columnWidth = 7;
sheet.getRange('B:B').format.columnWidth = 30;
sheet.getRange('C:C').format.columnWidth = 38;
sheet.getRange('D:D').format.columnWidth = 12;
sheet.getRange('E:E').format.columnWidth = 12;
sheet.getRange('F:G').format.columnWidth = 17;
sheet.getRange('H:H').format.columnWidth = 53;
sheet.getRange('A1:H1').format.rowHeight = 26;
sheet.getRange('A2:H2').format.rowHeight = 22;
sheet.getRange('A4:H4').format.rowHeight = 32;
sheet.getRange(`A5:H${4 + rows.length}`).format.rowHeight = 24;
sheet.getRange('A5:A100').format.horizontalAlignment = 'center';
sheet.getRange('D5:E100').format.horizontalAlignment = 'center';
sheet.getRange('F5:G100').format.horizontalAlignment = 'right';
sheet.freezePanes.freezeRows(4);

workbook.recalculate();
const inspection = await workbook.inspect({ kind: 'table', range: `Materials List!A4:H${totalRow}`, include: 'values,formulas', tableMaxRows: 35, tableMaxCols: 8, maxChars: 10000 });
console.log(inspection.ndjson);
const errors = await workbook.inspect({ kind: 'match', searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!', options: { useRegex: true, maxResults: 100 }, summary: 'formula error scan' });
console.log(errors.ndjson);
const preview = await workbook.render({ sheetName: 'Materials List', range: `A1:H${totalRow}`, scale: 1, format: 'png' });
await fs.writeFile(`${outputDir}/preview.png`, new Uint8Array(await preview.arrayBuffer()));
const file = await SpreadsheetFile.exportXlsx(workbook);
await file.save(`${outputDir}/electrical_materials_list.xlsx`);
