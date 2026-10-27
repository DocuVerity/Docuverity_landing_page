import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function downloadCertificatePDF(
  elementId: string,
  fileName: string
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id ${elementId} not found`);
  }

  // Ensure all web fonts are completely loaded before capturing canvas
  if (typeof document !== 'undefined' && document.fonts) {
    await document.fonts.ready;
  }

  // Brief pause to allow rendering stabilization
  await new Promise((resolve) => setTimeout(resolve, 150));

  // Render to canvas with high resolution scale
  const canvas = await html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    logging: false,
    backgroundColor: '#FAF8F5',
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL('image/png', 1.0);

  // A4 dimensions in landscape: 297mm x 210mm
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  pdf.save(fileName);
}

