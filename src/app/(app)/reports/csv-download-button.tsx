"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CsvData {
  filename: string;
  headers: string[];
  rows: (string | number | null)[][];
}

function escapeCell(value: string | number | null): string {
  if (value == null) return "";
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(data: CsvData): string {
  const lines = [data.headers, ...data.rows].map((row) =>
    row.map(escapeCell).join(","),
  );
  return lines.join("\r\n");
}

/**
 * Downloads pre-built CSV data in the browser. Data is computed server-side and
 * passed as plain arrays so nothing crosses the client boundary as a function.
 */
export function CsvDownloadButton({ data }: { data: CsvData | null }) {
  const disabled = !data || data.rows.length === 0;

  const onClick = () => {
    if (!data) return;
    const blob = new Blob([toCsv(data)], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = data.filename.endsWith(".csv")
      ? data.filename
      : `${data.filename}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="outline" size="sm" disabled={disabled} onClick={onClick}>
      <Download size={14} className="mr-1.5" />
      Export CSV
    </Button>
  );
}
