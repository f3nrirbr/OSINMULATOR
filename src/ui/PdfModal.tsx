import { useEffect, useRef, useState } from 'react'
import { IconX } from './icons'

/**
 * Pop-up com o PDF renderizado em canvas (pdf.js).
 * Iframe com PDF não funciona no celular: o Android baixa o arquivo em vez
 * de mostrar. Renderizando as páginas aqui, o documento abre dentro do
 * simulador em qualquer aparelho. O link "abrir em nova aba" continua como
 * alternativa no desktop.
 */
export function PdfModal({ title, url, onClose }: { title: string; url: string; onClose: () => void }) {
  const pagesRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    let cancelled = false
    setState('loading')
    ;(async () => {
      try {
        const pdfjs = await import('pdfjs-dist')
        const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default
        const pdf = await pdfjs.getDocument(url).promise
        const host = pagesRef.current
        if (cancelled || !host) return
        host.innerHTML = ''
        const width = Math.min(host.clientWidth || 800, 900)
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n)
          if (cancelled) return
          const base = page.getViewport({ scale: 1 })
          const scale = (width / base.width) * dpr
          const viewport = page.getViewport({ scale })
          const canvas = document.createElement('canvas')
          canvas.width = viewport.width
          canvas.height = viewport.height
          canvas.className = 'pdfm-page'
          host.appendChild(canvas)
          const ctx = canvas.getContext('2d')
          if (ctx) await page.render({ canvasContext: ctx, viewport }).promise
        }
        if (!cancelled) setState('ready')
      } catch {
        if (!cancelled) setState('error')
      }
    })()
    return () => { cancelled = true }
  }, [url])

  return (
    <div className="pdfm-backdrop" onClick={onClose}>
      <div className="pdfm" onClick={(e) => e.stopPropagation()}>
        <div className="pdfm-bar">
          <span className="pdfm-title">{title}</span>
          <a className="pdfm-ext" href={url} target="_blank" rel="noopener noreferrer">abrir em nova aba ↗</a>
          <button className="pdfm-close" onClick={onClose} aria-label="Fechar"><IconX size={18} /></button>
        </div>
        <div className="pdfm-scroll">
          {state === 'loading' && <p className="pdfm-status">Carregando documento…</p>}
          {state === 'error' && (
            <p className="pdfm-status">
              Não consegui mostrar o documento aqui.{' '}
              <a href={url} target="_blank" rel="noopener noreferrer">Abrir o PDF</a>
            </p>
          )}
          <div ref={pagesRef} className="pdfm-pages" />
        </div>
      </div>
    </div>
  )
}
