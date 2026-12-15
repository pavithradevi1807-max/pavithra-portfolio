import { jsPDF } from "jspdf";
import { EDUCATION, PERSONAL_INFO, PROJECTS, SKILL_GROUPS } from "../data";

async function getCircularPhotoDataUrl(imageUrl: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 400;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }

        // Clip to a clean circle
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // Crop slightly inward (~8%) to remove any outer border/frame from the source asset
        const cropFactor = 0.08;
        const srcSize = Math.min(img.width, img.height);
        const sx = (img.width - srcSize) / 2 + srcSize * cropFactor;
        const sy = (img.height - srcSize) / 2 + srcSize * cropFactor;
        const sDim = srcSize * (1 - cropFactor * 2);

        ctx.drawImage(img, sx, sy, sDim, sDim, 0, 0, size, size);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });
}

export async function generateResumePdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Header background band
  doc.setFillColor(246, 245, 255);
  doc.roundedRect(margin, y - 4, contentWidth, 38, 3, 3, "F");

  // Photo on the top-right of the header band
  const photoDataUrl = await getCircularPhotoDataUrl(PERSONAL_INFO.photo);
  const photoSize = 28;
  const photoX = pageWidth - margin - photoSize - 4;
  const photoY = y + 1;

  if (photoDataUrl) {
    // Lavender ring behind photo
    doc.setDrawColor(77, 65, 223);
    doc.setLineWidth(0.7);
    doc.circle(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2 + 0.8, "S");
    doc.addImage(photoDataUrl, "PNG", photoX, photoY, photoSize, photoSize);
  }

  // Name & Title on the left
  const textMaxWidth = photoDataUrl ? contentWidth - photoSize - 14 : contentWidth - 8;
  doc.setTextColor(27, 27, 28);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.text(PERSONAL_INFO.name, margin + 5, y + 7);

  doc.setTextColor(77, 65, 223);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text(PERSONAL_INFO.role, margin + 5, y + 14);

  doc.setTextColor(70, 70, 76);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const contactLine = `${PERSONAL_INFO.email}   |   ${PERSONAL_INFO.phone}   |   ${PERSONAL_INFO.location}`;
  const wrappedContact = doc.splitTextToSize(contactLine, textMaxWidth);
  doc.text(wrappedContact, margin + 5, y + 21);

  y += 42;

  const drawSectionHeading = (title: string) => {
    doc.setTextColor(77, 65, 223);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text(title.toUpperCase(), margin, y);
    y += 1.8;
    doc.setDrawColor(230, 230, 250);
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5.5;
  };

  // Profile Summary
  drawSectionHeading("Profile Summary");
  doc.setTextColor(40, 40, 45);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  const summaryLines = doc.splitTextToSize(
    `${PERSONAL_INFO.bioShort} ${PERSONAL_INFO.bioLong}`,
    contentWidth
  );
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.5 + 5;

  // Education
  drawSectionHeading("Education");
  doc.setTextColor(27, 27, 28);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text(EDUCATION.institution, margin, y);

  doc.setTextColor(77, 65, 223);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(`CGPA: ${EDUCATION.cgpa}`, pageWidth - margin, y, { align: "right" });
  y += 4.8;

  doc.setTextColor(70, 70, 76);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`${EDUCATION.degree}  •  ${EDUCATION.expected}`, margin, y);
  y += 8.5;

  // Technical Skills
  drawSectionHeading("Technical Skills");
  for (const group of SKILL_GROUPS) {
    doc.setTextColor(27, 27, 28);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text(`${group.name}:`, margin, y);

    doc.setTextColor(60, 60, 66);
    doc.setFont("helvetica", "normal");
    doc.text(group.skills.join(", "), margin + 30, y);
    y += 5.5;
  }
  y += 3.5;

  // Key Projects
  drawSectionHeading("Featured AI & ML Projects");
  for (const project of PROJECTS) {
    doc.setTextColor(27, 27, 28);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(project.title, margin, y);

    doc.setTextColor(77, 65, 223);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(project.tags.join("  •  "), pageWidth - margin, y, { align: "right" });
    y += 4.5;

    doc.setTextColor(65, 65, 72);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    const projLines = doc.splitTextToSize(project.fullDetails, contentWidth);
    doc.text(projLines, margin, y);
    y += projLines.length * 4.2 + 4.5;
  }

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setDrawColor(230, 230, 250);
  doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
  doc.setTextColor(130, 130, 140);
  doc.setFontSize(8);
  doc.text(
    `${PERSONAL_INFO.name} — AI & Machine Learning Portfolio Resume`,
    pageWidth / 2,
    pageHeight - 9,
    { align: "center" }
  );

  doc.save("Pavithra_Devi_K_Resume.pdf");
}
