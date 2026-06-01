import { useRef } from 'react'
import { Button } from 'react-bootstrap'
import QRCodeImport from 'react-qr-code'
import { FiDownload } from 'react-icons/fi'

// CJS + Vite: default-импорт может прийти как объект
const QRCode =
  typeof QRCodeImport === 'function'
    ? QRCodeImport
    : QRCodeImport.default ?? QRCodeImport.QRCode

const SITE_URL =
  import.meta.env.VITE_SITE_URL ||
  (typeof window !== 'undefined' ? window.location.origin + import.meta.env.BASE_URL : 'https://example.com/biterush/')

export default function SiteQRCode() {
  const svgRef = useRef(null)

  const handleDownload = () => {
    const svg = svgRef.current?.querySelector('svg')
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const size = 256
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const img = new Image()
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)

    img.onload = () => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, size, size)
      ctx.drawImage(img, 0, 0, size, size)
      URL.revokeObjectURL(url)
      const link = document.createElement('a')
      link.download = 'biterush-qr.png'
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    img.src = url
  }

  return (
    <div className="qr-wrapper" ref={svgRef}>
      <QRCode value={SITE_URL} size={180} level="M" />
      <p className="small text-muted mt-3 mb-2 text-center">QR-код сайта BiteRush</p>
      <Button variant="outline-primary" size="sm" onClick={handleDownload}>
        <FiDownload className="me-1" /> Скачать PNG
      </Button>
    </div>
  )
}
