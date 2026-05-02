import { Document, Paragraph, TextRun, Packer, AlignmentType, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";

export const exportToDocx = async (text: string, filename: string = "Surat.docx") => {
  const paragraphs = text.split("\n").map(
    (line) =>
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: {
          after: 120, // 6pt after
          line: 276, // 1.15 line spacing
        },
        children: [
          new TextRun({
            text: line.replace(/\*\*/g, ""), // Remove bold markdown asterisks if any
            font: "Times New Roman",
            size: 24, // 12pt
          }),
        ],
      })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440, // 1 inch
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children: paragraphs,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, filename);
};

export const exportToPdf = (text: string, filename: string = "Surat.pdf") => {
  const doc = new jsPDF();

  // Set to standard formal letter font and size
  doc.setFont("times", "normal");
  doc.setFontSize(12);

  // 1 inch margin in mm is ~25.4
  const margin = 25.4;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxLineWidth = pageWidth - margin * 2;

  // Clean up any bold markdown if present
  const cleanText = text.replace(/\*\*/g, "");

  // Split text into lines that fit the page width
  const lines = doc.splitTextToSize(cleanText, maxLineWidth);

  // Add text with consistent line height
  doc.text(lines, margin, margin, { lineHeightFactor: 1.15 });
  doc.save(filename);
};
