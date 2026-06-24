import * as XLSX from "xlsx";

export const loadExcel = async (
  filePath,
  headerRow = 0
) => {
  const response = await fetch(filePath);

  const arrayBuffer =
    await response.arrayBuffer();

  const workbook = XLSX.read(
    arrayBuffer,
    {
      type: "array",
      cellDates: true,
    }
  );

  const sheet =
    workbook.Sheets[
      workbook.SheetNames[0]
    ];

  return XLSX.utils.sheet_to_json(
    sheet,
    {
      range: headerRow,
      raw: false,
    }
  );
};