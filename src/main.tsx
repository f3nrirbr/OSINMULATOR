import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Investigador } from './investigador/Investigador'
import { InvestigadorCase02 } from './investigador/case02/InvestigadorCase02'
import { InvestigadorCase03 } from './investigador/case03/InvestigadorCase03'
import { InvestigadorCase04 } from './investigador/case04/InvestigadorCase04'
import { Kali } from './kali/Kali'
import { AnalistaCase02 } from './kali/case02/AnalistaCase02'
import { AnalistaCase03 } from './kali/case03/AnalistaCase03'
import { Atc } from './atc/Atc'
import { ModeUnavailable, CaseUnavailable } from './ui/ModeUnavailable'
import { NotFound } from './ui/NotFound'
import { CaseBriefing } from './ui/CaseBriefing'
import { IconSearch, IconTerminal, IconTarget, IconShield, IconGithub, IconChevronLeft } from './ui/icons'
import { caseList, type Case } from './cases'
import { activeCase, requestedCaseId, requestedCaseKnown } from './cases/active'
import { caseImage } from './cases/images'
import logoUrl from '../imgs/logos/osinmulator_logo.png'
import './styles/base.css'

const GITHUB_URL = 'https://github.com/f3nrirbr/OSINMULATOR'

function Landing() {
  const [picked, setPicked] = useState<Case | null>(null)

  return (
    <div className="landing">
      <div className="landing-hero">
        <img src={logoUrl} alt="OSINMULATOR — Simulador de OSINT" />
      </div>
      <div className="landing-tag">Observe. Correlacione. Investigue.</div>

      {!picked ? (
        <>
          <p>Escolha um caso para investigar.</p>
          <div className="case-cards">
            {caseList.map((c) => (
              <button key={c.id} className="case-card" onClick={() => setPicked(c)}>
                <span className="case-thumb">
                  {caseImage(c.imagesFolder, c.avatar) && <img src={caseImage(c.imagesFolder, c.avatar)} alt="" />}
                </span>
                <span className="case-tag">CASE #{c.number}</span>
                <b>{c.name}</b>
                <small>{c.city} · {c.kind === 'documental' ? 'investigação documental' : `${c.missions.length} pistas`}</small>
              </button>
            ))}
            <div className="case-card soon"><span>+ em breve</span></div>
          </div>
        </>
      ) : (
        <>
          <button className="case-back" onClick={() => setPicked(null)}>
            <IconChevronLeft size={16} /> trocar caso
          </button>
          <div className="case-current">CASE #{picked.number} · {picked.name} · {picked.city}</div>
          <p>Escolha uma visão.</p>
          <div className="landing-cards">
            <a className="lc lc-phone" href={`?investigador&case=${picked.id}`}>
              <span className="lc-ico"><IconSearch size={28} /></span>
              <b>Investigador</b>
              <small>{picked.investigatorBlurb}</small>
            </a>
            <a className="lc lc-kali" href={`?kali&case=${picked.id}`}>
              <span className="lc-ico"><IconTerminal size={28} /></span>
              <b>Analista</b>
              <small>Para o palestrante. Controle a investigação, demonstre técnicas e acompanhe as evidências.</small>
            </a>
            {picked.attackerDisabled ? (
              <div className="lc lc-atc disabled" aria-disabled="true">
                <span className="lc-ico"><IconTarget size={28} /></span>
                <b>Atacante</b>
                <small>Indisponível neste caso — investigação documental, sem rota de atacante.</small>
              </div>
            ) : (
              <a className="lc lc-atc" href={`?atc&case=${picked.id}`}>
                <span className="lc-ico"><IconTarget size={28} /></span>
                <b>Atacante</b>
                <small>Para simulações controladas de ataque e demonstrações educacionais.</small>
              </a>
            )}
          </div>
        </>
      )}

      <a className="gh-btn" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
        <IconGithub size={18} /> Ver projeto no GitHub
      </a>
      <p className="landing-foot"><IconShield size={15} /> Pessoas e dados 100% fictícios.</p>
    </div>
  )
}

function Router() {
  const q = window.location.search
  // Rota desconhecida (pathname fora da raiz) cai na 404 oficial do
  // simulador. O fallback SPA do vercel.json serve o app nessas rotas;
  // as rotas por query em "/" seguem intactas.
  const unknownPath = window.location.pathname !== '/' && window.location.pathname !== ''

  // Título da aba acompanha a tela (home, case/modo, erros).
  const modeLabel = q.includes('investigador') ? 'Investigador'
    : q.includes('atc') ? 'Atacante'
    : q.includes('kali') ? 'Analista' : null
  const title = unknownPath
    ? 'Página não encontrada | OSINMULATOR'
    : !requestedCaseKnown && requestedCaseId
    ? 'Caso não encontrado | OSINMULATOR'
    : modeLabel && q.includes('atc') && activeCase.attackerDisabled
      ? `Atacante indisponível — Case ${activeCase.number} · ${activeCase.name} | OSINMULATOR`
      : modeLabel
        ? `Case ${activeCase.number} — ${activeCase.name} · ${modeLabel} | OSINMULATOR`
        : 'OSINMULATOR'
  useEffect(() => { document.title = title }, [title])
  if (unknownPath) return <NotFound />
  if (!requestedCaseKnown && requestedCaseId) return <CaseUnavailable requestedId={requestedCaseId} />
  if (q.includes('investigador')) {
    const view =
      activeCase.kind !== 'documental' ? <Investigador />
      : activeCase.id === 'case_04' ? <InvestigadorCase04 />
      : activeCase.id === 'case_03' ? <InvestigadorCase03 />
      : <InvestigadorCase02 />
    return <CaseBriefing mode="investigador">{view}</CaseBriefing>
  }
  if (q.includes('atc')) {
    if (activeCase.attackerDisabled) return <ModeUnavailable />
    return (
      <CaseBriefing mode="atacante">
        <Atc />
      </CaseBriefing>
    )
  }
  // Analista (kali) entra direto, sem pop-up de briefing.
  if (q.includes('kali')) {
    if (activeCase.kind !== 'documental') return <Kali />
    if (activeCase.id === 'case_04') return <InvestigadorCase04 analyst />
    return activeCase.id === 'case_03' ? <AnalistaCase03 /> : <AnalistaCase02 />
  }
  return <Landing />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router />
  </StrictMode>,
)
