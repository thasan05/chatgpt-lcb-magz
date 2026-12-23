import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export async function exportNodeAsPng(node: HTMLElement, fileName = "lcb-magazine-page.png") {
  const dataUrl = await toPng(node, { cacheBust: true, includeQueryParams: true, pixelRatio: 2, backgroundColor: "#fffdf8" });
  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
}

export async function exportNodesAsPdf(nodes: HTMLElement[], fileName = "lcb-magazine.pdf") {
  const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4", compress: true });
  for (let index = 0; index < nodes.length; index += 1) {
    const dataUrl = await toPng(nodes[index], { cacheBust: true, includeQueryParams: true, pixelRatio: 2, backgroundColor: "#fffdf8" });
    if (index > 0) pdf.addPage("a4", "portrait");
    pdf.addImage(dataUrl, "PNG", 0, 0, 595.28, 841.89, undefined, "FAST");
  }
  pdf.save(fileName);
}
