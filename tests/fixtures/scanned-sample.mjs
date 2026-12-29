export async function scannedSample(page) {
  const images = await page.evaluate(() =>
    [
      "La luna cruza el cielo sin nubes",
      "La ventana se abrió lentamente mientras las hojas caían sobre el jardín de la casa.",
    ].map((line, i) => {
      const c = document.createElement("canvas");
      c.width = 1200;
      c.height = 1600;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "black";
      ctx.font = "48px Georgia";
      const lines = i
        ? [
            "La ventana se abrió lentamente",
            "mientras las hojas caían sobre",
            "el jardín de la casa.",
          ]
        : [line];
      lines.forEach((text, j) => ctx.fillText(text, 110, 440 + 80 * j));
      return c.toDataURL("image/jpeg", 0.96).split(",")[1];
    }),
  );
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count 2 /Kids [3 0 R 6 0 R] >>",
  ];
  const stream = (data, props = "") =>
    "<< " +
    props +
    " /Length " +
    data.length +
    " >>\nstream\n" +
    data +
    "\nendstream";
  images.forEach((image, i) => {
    const id = 3 + i * 3;
    objects.push(
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 450 600] /Resources << /XObject << /Photo " +
        (id + 1) +
        " 0 R >> >> /Contents " +
        (id + 2) +
        " 0 R >>",
      stream(
        Buffer.from(image, "base64").toString("latin1"),
        "/Type /XObject /Subtype /Image /Width 1200 /Height 1600 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode",
      ),
      stream("q 450 0 0 600 0 0 cm /Photo Do Q"),
    );
  });
  let pdf = "%PDF-1.4\n",
    xref = "xref\n0 9\n0000000000 65535 f \n";
  objects.forEach((value, i) => {
    xref += String(pdf.length).padStart(10, "0") + " 00000 n \n";
    pdf += i + 1 + " 0 obj\n" + value + "\nendobj\n";
  });
  pdf +=
    xref +
    "trailer\n<< /Size 9 /Root 1 0 R >>\nstartxref\n" +
    pdf.length +
    "\n%%EOF";
  return { pdf: [...Buffer.from(pdf, "latin1")], photo: images[1] };
}
