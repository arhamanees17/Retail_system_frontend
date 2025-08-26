import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'

export function useExport() {
  const exportExcel = (rows, filename='export.xlsx') => {
    const ws = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
    XLSX.writeFile(wb, filename)
  }

  const exportPDF = (htmlId, filename='export.pdf') => {
    const doc = new jsPDF()
    doc.html(document.getElementById(htmlId), {
      callback: () => doc.save(filename),
      x: 10, y: 10
    })
  }

  return { exportExcel, exportPDF }
}
