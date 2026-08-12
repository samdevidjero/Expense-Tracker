import type { Expense } from "@/types/expense";
import type { BuiltExport, ExportContext } from "@/lib/export/types";
import { withExtension } from "@/lib/export/sanitizeFilename";
import { formatCurrency, formatDate } from "@/lib/utils";
import { summarize } from "@/lib/export/filterForExport";

function escapeCsvField(value: string | number): string {
  const str = String(value);
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function buildCsv(expenses: Expense[]): BuiltExport & { filename: string } {
  const header = ["Date", "Category", "Amount", "Description"];
  const rows = expenses.map((e) => [e.date, e.category, e.amount.toFixed(2), e.description]);
  const csv = [header, ...rows].map((row) => row.map(escapeCsvField).join(",")).join("\n");
  return { blob: new Blob([csv], { type: "text/csv;charset=utf-8;" }), filename: "" };
}

function buildJson(ctx: ExportContext): BuiltExport & { filename: string } {
  const { count, total } = summarize(ctx.expenses);
  const payload = {
    generatedAt: ctx.generatedAt.toISOString(),
    filters: {
      startDate: ctx.filters.startDate || null,
      endDate: ctx.filters.endDate || null,
      categories: Array.from(ctx.filters.categories),
    },
    recordCount: count,
    totalAmount: Number(total.toFixed(2)),
    expenses: ctx.expenses.map((e) => ({
      id: e.id,
      date: e.date,
      category: e.category,
      amount: e.amount,
      description: e.description,
    })),
  };
  return {
    blob: new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" }),
    filename: "",
  };
}

async function buildPdf(ctx: ExportContext): Promise<BuiltExport & { filename: string }> {
  const [{ default: JsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new JsPDF({ unit: "pt", format: "a4" });
  const { count, total } = summarize(ctx.expenses);

  const marginX = 40;
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Expense Report", marginX, 48);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100);
  doc.text(`Generated ${ctx.generatedAt.toLocaleString("en-US")}`, marginX, 66);

  const rangeLabel =
    ctx.filters.startDate || ctx.filters.endDate
      ? `${ctx.filters.startDate ? formatDate(ctx.filters.startDate) : "Beginning"} – ${
          ctx.filters.endDate ? formatDate(ctx.filters.endDate) : "Today"
        }`
      : "All time";
  const categoryLabel =
    ctx.filters.categories.size === 6
      ? "All categories"
      : Array.from(ctx.filters.categories).join(", ") || "None";
  doc.text(`Date range: ${rangeLabel}`, marginX, 80);
  doc.text(`Categories: ${categoryLabel}`, marginX, 94);

  autoTable(doc, {
    startY: 112,
    head: [["Date", "Category", "Amount", "Description"]],
    body: ctx.expenses.map((e) => [
      formatDate(e.date),
      e.category,
      formatCurrency(e.amount),
      e.description,
    ]),
    styles: { fontSize: 9, cellPadding: 6 },
    headStyles: { fillColor: [11, 11, 11], textColor: 255 },
    columnStyles: { 2: { halign: "right" } },
    margin: { left: marginX, right: marginX },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const finalY = (doc as any).lastAutoTable?.finalY ?? 112;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(20);
  doc.setFontSize(11);
  doc.text(`Total: ${formatCurrency(total)}`, marginX, finalY + 24);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(`${count} record${count === 1 ? "" : "s"}`, marginX, finalY + 40);

  return { blob: doc.output("blob"), filename: "" };
}

export async function buildExport(
  format: "csv" | "json" | "pdf",
  ctx: ExportContext
): Promise<BuiltExport> {
  const built =
    format === "csv" ? buildCsv(ctx.expenses) : format === "json" ? buildJson(ctx) : await buildPdf(ctx);
  return { blob: built.blob, filename: withExtension(ctx.filename, format) };
}
