// Resume PDF Export using jsPDF
function exportToPDF(data) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  let y = 40;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(data.name || "Your Name", 40, y);
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`${data.email || ""} | ${data.phone || ""}`, 40, y);
  y += 30;

  function addSection(title, items) {
    if (!items.length) return;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(title, 40, y);
    y += 15;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    items.forEach(line => {
      if (y > 750) { doc.addPage(); y = 40; }
      doc.text(line, 60, y);
      y += 15;
    });
    y += 10;
  }

  addSection("Education", data.education);
  addSection("Skills", data.skills);
  addSection("Experience", data.experience.map(e => `${e.role} at ${e.company} (${e.duration})`));

  doc.save("resume-smarter.pdf");
}
