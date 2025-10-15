export function exportToCsv(filename: string, rows: (string | number)[][]) {
  const csvContent = rows
    .map((r) =>
      r
        .map((v) => String(v).replaceAll('"', '""'))
        .map((v) => (/[",\n]/.test(v) ? `"${v}"` : v))
        .join(","),
    )
    .join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
