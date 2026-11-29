import { exportTransparentPng } from './exportImage.js';

function dataUrlToBase64(dataUrl) {
  return dataUrl.split(',')[1] || '';
}

export async function exportProjectZip({ stage, sheet, project, summary, includeGuides, pngEntries }) {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  const entries = pngEntries?.length
    ? pngEntries
    : [{ filename: 'gang-sheet.png', dataUrl: exportTransparentPng(stage, sheet, { includeGuides }) }];

  entries.forEach((entry, index) => {
    const filename = entry.filename || `gang-sheet-${index + 1}.png`;
    zip.file(filename, dataUrlToBase64(entry.dataUrl), { base64: true });
  });

  zip.file('project.json', JSON.stringify(project, null, 2));
  zip.file('summary.json', JSON.stringify(summary, null, 2));
  zip.file('summary.txt', buildSummaryText(summary));

  const { saveAs } = await import('file-saver');
  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'dtf-gang-sheet-export.zip');
}

function buildSummaryText(summary) {
  if (summary?.type === 'project' && Array.isArray(summary.sheets)) {
    return [
      'DTF Gang Sheet Summary',
      `Created: ${summary.generatedAt}`,
      `Sheets: ${summary.sheetCount}`,
      `Total motifs: ${summary.totals.motifCount}`,
      `Total occupied area: ${summary.totals.occupiedAreaCm2.toFixed(2)} cm²`,
      `Total alpha print area: ${summary.totals.alphaPrintedAreaCm2.toFixed(2)} cm²`,
      `Total recommended sale price: ${summary.totals.recommendedPrice.toFixed(2)} EUR`,
      `Total estimated costs: ${summary.totals.estimatedCosts.toFixed(2)} EUR`,
      `Placement issues: ${summary.totals.placementIssues}`,
      '',
      ...summary.sheets.flatMap((entry, index) => [
        `Sheet ${index + 1}: ${entry.name}`,
        `  Size: ${entry.sheet.widthCm} x ${entry.sheet.heightCm} cm`,
        `  DPI: ${entry.sheet.dpi}`,
        `  Motifs: ${entry.motifs.reduce((sum, motif) => sum + motif.quantity, 0)}`,
        `  Occupied area: ${entry.pricing.occupiedAreaCm2.toFixed(2)} cm²`,
        `  Utilization: ${entry.pricing.utilizationPercent.toFixed(2)} %`,
        `  Price: ${entry.pricing.recommendedPrice.toFixed(2)} EUR`,
        `  Rough costs: ${entry.consumption.totalCosts.toFixed(2)} EUR`,
        '',
      ]),
    ].join('\n');
  }

  return [
    'DTF Gang Sheet Summary',
    `Sheet: ${summary.sheet.widthCm} x ${summary.sheet.heightCm} cm`,
    `DPI: ${summary.sheet.dpi}`,
    `Motifs: ${summary.motifs.length}`,
    `Occupied area: ${summary.pricing.occupiedAreaCm2.toFixed(2)} cm²`,
    `Alpha print area: ${summary.pricing.alphaPrintedAreaCm2.toFixed(2)} cm²`,
    `Utilization: ${summary.pricing.utilizationPercent.toFixed(2)} %`,
    `Recommended sale price: ${summary.pricing.recommendedPrice.toFixed(2)} EUR`,
    `Estimated total costs: ${summary.consumption.totalCosts.toFixed(2)} EUR`,
    `Placement: ${summary.placement.summary}`,
  ].join('\n');
}
