import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// Noto Sans SC (Simplified Chinese) trên Google Fonts chứa ĐẦY ĐỦ:
// 1. Chữ Hán giản thể (cho phần title tiếng Trung)
// 2. Bảng chữ cái Latinh + toàn bộ dấu tiếng Việt (cho phần nội dung bảng)
const FONT_REGULAR_URL =
  "https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf";

let cachedFontBase64: string | null = null;
let fontLoadingPromise: Promise<void> | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000; // Xử lý theo từng khối 32KB để tránh lỗi tràn stack với file font CJK lớn
  for (let i = 0; i < bytes.byteLength; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, Array.from(chunk));
  }
  return window.btoa(binary);
}

/**
 * Tải ngầm font Noto Sans SC (hỗ trợ cả tiếng Trung + tiếng Việt) và lưu vào cache
 */
export function preloadPdfFont(): Promise<void> {
  if (cachedFontBase64) {
    return Promise.resolve();
  }
  if (fontLoadingPromise) {
    return fontLoadingPromise;
  }

  fontLoadingPromise = (async () => {
    try {
      const res = await fetch(FONT_REGULAR_URL);
      if (!res.ok) {
        throw new Error(`Không thể tải font từ CDN (HTTP ${res.status})`);
      }
      const buffer = await res.arrayBuffer();
      cachedFontBase64 = arrayBufferToBase64(buffer);
    } catch (error) {
      fontLoadingPromise = null;
      console.error("Lỗi preload font PDF:", error);
    }
  })();

  return fontLoadingPromise;
}
// ... (giữ nguyên toàn bộ phần preloadPdfFont ở trên) ...

/**
 * Hàm nội bộ khởi tạo đối tượng jsPDF đã vẽ đầy đủ tiêu đề và bảng
 */
async function buildLessonPdfDoc(
  lesson: Lesson,
  customTitle?: string,
): Promise<{ doc: jsPDF; fileName: string }> {
  await preloadPdfFont();

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const fontName = "NotoSansSC";

  if (cachedFontBase64) {
    doc.addFileToVFS("NotoSansSC.ttf", cachedFontBase64);
    doc.addFont("NotoSansSC.ttf", fontName, "normal");
    doc.addFont("NotoSansSC.ttf", fontName, "bold");
    doc.setFont(fontName, "normal");
  }

  const displayTitle = (customTitle ?? lesson.title ?? "").trim();
  let tableStartY = 16;

  if (displayTitle) {
    doc.setFont(fontName, "bold");
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);

    const titleLines = doc.splitTextToSize(displayTitle, 182);
    doc.text(titleLines, 14, 18);

    tableStartY = 18 + titleLines.length * 6.5 + 3;
    doc.setFont(fontName, "normal");
  }

  const rows = lesson.items.map((item, index) => [
    index + 1,
    item.speaker ? `${item.speaker}: ${item.vietnamese}` : item.vietnamese,
    "",
  ]);

  autoTable(doc, {
    startY: tableStartY,
    margin: { top: 16, right: 14, bottom: 16, left: 14 },
    head: [["STT", "Tiếng Việt", "Bản dịch"]],
    body: rows,
    theme: "grid",
    styles: {
      font: fontName,
      fontStyle: "normal",
      fontSize: 10,
      textColor: [30, 41, 59],
      lineColor: [203, 213, 225],
      lineWidth: 0.25,
      cellPadding: 4,
      minCellHeight: 15,
      valign: "top",
    },
    headStyles: {
      font: fontName,
      fontStyle: "bold",
      fillColor: [241, 245, 249],
      textColor: [15, 23, 42],
      lineColor: [203, 213, 225],
      lineWidth: 0.25,
      minCellHeight: 10,
      valign: "middle",
    },
    columnStyles: {
      0: { cellWidth: 14, halign: "center" },
      1: { cellWidth: 82 },
      2: { cellWidth: "auto" },
    },
    rowPageBreak: "avoid",
  });

  const safeFileName = (displayTitle || lesson.id || "bai-tap-dich")
    .replace(/[\\/:*?"<>|]/g, "")
    .trim();

  return { doc, fileName: `${safeFileName}.pdf` };
}

/**
 * 1. Tải thẳng file PDF về máy
 */
export async function exportLessonToPdf(
  lesson: Lesson,
  customTitle?: string,
): Promise<void> {
  const { doc, fileName } = await buildLessonPdfDoc(lesson, customTitle);
  doc.save(fileName);
}

/**
 * 2. Mở file PDF ở tab mới để xem trước / in trực tiếp
 */
export async function openLessonPdfInNewTab(
  lesson: Lesson,
  customTitle?: string,
): Promise<void> {
  // Mở tab trống ngay lập tức khi user click để không bao giờ bị chặn pop-up
  const newTab = window.open("", "_blank");
  if (newTab) {
    newTab.document.write(
      "<p style='font-family:sans-serif;padding:20px'>Đang tạo file PDF...</p>",
    );
  }

  const { doc } = await buildLessonPdfDoc(lesson, customTitle);
  const pdfBlob = doc.output("blob");
  const blobUrl = URL.createObjectURL(pdfBlob);

  if (newTab) {
    newTab.location.href = blobUrl;
  } else {
    window.open(blobUrl, "_blank");
  }
}
