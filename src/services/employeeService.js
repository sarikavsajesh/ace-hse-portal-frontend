import { loadExcel } from "../data/excelService";

export const getCurrentEmployee =
  async () => {
    const employeeId =
      localStorage.getItem("employeeId");

    const employees =
      await loadExcel("/Employee.xlsx");

    return employees.find(
      (employee) =>
        String(employee.ID)
          .trim()
          .toUpperCase() ===
        String(employeeId)
          .trim()
          .toUpperCase()
    );
  };