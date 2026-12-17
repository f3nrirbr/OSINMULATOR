import { useState, type ReactNode } from 'react'
import { activeCase } from '../cases/active'
import { briefings, type BriefingMode } from '../cases/briefings'
import { IconSearch, IconTarget, IconChevronLeft } from './icons'
import '../styles/briefing.css'

/**
 * Pop-up de abertura do caso: resumo breve + primeiro passo, personalizado
 * por caso e por modo. Só envolve Investigador e Atacante (o Analista entra
 * direto). A tela do caso só monta depois do botão, então cronômetros e
 * prazos começam com o jogador já orientado.
 */
export function CaseBriefing({ mode, children }: { mode: BriefingMode; children: ReactNode }) {
  const [open, setOpen] = useState(true)
  const briefing = briefings[activeCase.id]?.[mode]

  if (!open || !briefing) return <>{children}</>

  const attacker = mode === 'atacante'
  const ModeIcon = attacker ? IconTarget : IconSearch

  return (
    <div className="case-briefing-overlay">
      <div
        className={'case-briefing-card' + (attacker ? ' attacker' : '')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-briefing-title"
      >
        <div className="case-briefing-tag">
          CASE #{activeCase.number} · {attacker ? 'ATACANTE' : 'INVESTIGADOR'}
        </div>
        <h1 id="case-briefing-title">{activeCase.name}</h1>
        <div className="case-briefing-city">{activeCase.city} · pessoas e dados fictícios</div>
        <p className="case-briefing-summary">{briefing.summary}</p>
        {briefing.disclaimer && (
          <p className="case-briefing-disclaimer">{briefing.disclaimer}</p>
        )}
        <div className="case-briefing-first">
          <span>Primeiro passo</span>
          <p>{briefing.firstStep}</p>
        </div>
        <button className="case-briefing-start" autoFocus onClick={() => setOpen(false)}>
          <ModeIcon size={18} /> {attacker ? 'Começar simulação' : 'Começar investigação'}
        </button>
        <a className="case-briefing-back" href="/">
          <IconChevronLeft size={15} /> voltar e trocar de caso
        </a>
      </div>
    </div>
  )
}
