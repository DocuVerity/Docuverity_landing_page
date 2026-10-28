import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function downloadCertificatePdf(
  elementIdOrCertId: string,
  fileName: string
): Promise<void> {
  let element = document.getElementById(elementIdOrCertId);

  if (!element) {
    const cleanId = elementIdOrCertId.replace(/^admin-cert-|^certificate-capture-|^certificate-|^preview-cert-/, '');
    element =
      document.getElementById(`certificate-${cleanId}`) ||
      document.getElementById(`admin-cert-${cleanId}`) ||
      document.getElementById(`certificate-capture-${cleanId}`) ||
      document.getElementById(`preview-cert-${cleanId}`) ||
      document.querySelector(`[id$="${cleanId}"]`);
  }

  if (!element) {
    throw new Error(`Element #${elementIdOrCertId} not found for PDF capture.`);
  }

  if (document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue if font readiness fails
    }
  }

  element.classList.add('static');

  try {
    const canvas = await html2canvas(element as HTMLElement, {
      scale: 2.5,
      useCORS: true,
      logging: false,
      backgroundColor: '#FFFFFF',
      windowWidth: 1122,
    });

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgData = canvas.toDataURL('image/png', 1.0);
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    pdf.save(fileName);
  } finally {
    element.classList.remove('static');
  }
}
