import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

/**
 * Exporta un reporte de asistencia a PDF
 * @param {Object} listData - Datos de la lista
 * @param {Array} attendances - Array de asistencias
 */
export const exportAttendancePDF = async (listData, attendances) => {
  const doc = new jsPDF('landscape', 'mm', 'a4')
  
  // Header con gradiente simulado
  doc.setFillColor(0, 73, 145) // Azul UNICOMFACAUCA
  doc.rect(0, 0, 297, 30, 'F')
  
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('UNICOMFACAUCA', 148, 15, { align: 'center' })
  doc.setFontSize(14)
  doc.text('UniCheck - Reporte de Asistencia', 148, 22, { align: 'center' })
  
  // Información de la lista
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(`Lista: ${listData.name}`, 15, 45)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text(`Responsable: ${listData.responsable}`, 15, 52)
  doc.text(`Motivo: ${listData.purpose}`, 15, 58)
  doc.text(`Fecha: ${listData.date}`, 15, 64)
  
  // Tabla de asistencias
  let y = 75
  const pageHeight = 210
  const rowHeight = 15
  
  // Headers de la tabla
  doc.setFillColor(255, 107, 53) // Naranja
  doc.rect(15, y - 5, 267, 8, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text('#', 18, y)
  doc.text('Nombre', 30, y)
  doc.text('Documento', 100, y)
  doc.text('Correo', 140, y)
  doc.text('Programa', 190, y)
  doc.text('Fecha/Hora', 240, y)
  doc.text('Método', 270, y)
  
  // Datos de la tabla
  doc.setTextColor(0, 0, 0)
  doc.setFont('helvetica', 'normal')
  
  attendances.forEach((attendance, index) => {
    if (y > pageHeight - 20) {
      doc.addPage()
      y = 20
    }
    
    const bgColor = index % 2 === 0 ? [245, 245, 245] : [255, 255, 255]
    doc.setFillColor(...bgColor)
    doc.rect(15, y, 267, rowHeight, 'F')
    
    doc.setFontSize(8)
    doc.text((index + 1).toString(), 18, y + 10)
    doc.text(attendance.studentName, 30, y + 10)
    doc.text(`${attendance.documentType} ${attendance.documentNumber}`, 100, y + 10)
    doc.text(attendance.email, 140, y + 10)
    doc.text(attendance.program, 190, y + 10)
    doc.text(`${attendance.date} ${attendance.time}`, 240, y + 10)
    doc.text(attendance.method, 270, y + 10)
    
    y += rowHeight
  })
  
  // Footer
  const totalPages = doc.internal.pages.length - 1
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(128, 128, 128)
    doc.text(
      `Generado el ${new Date().toLocaleDateString('es-CO')} - Página ${i} de ${totalPages}`,
      148,
      pageHeight - 5,
      { align: 'center' }
    )
  }
  
  // Guardar PDF
  doc.save(`asistencia_${listData.name}_${listData.date}.pdf`)
}

