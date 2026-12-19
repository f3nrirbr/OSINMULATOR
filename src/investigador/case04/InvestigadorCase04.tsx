import { useEffect, useMemo, useState } from 'react'
import { docs04, type Case04Doc } from '../../cases/case_04/docs'
import {
  statements, statementKinds, timelineEvents, timelineStartOrder,
  gapOptions, documentRequests, type StatementKind,
} from '../../cases/case_04/fase1'
import {
  loadSave, storeSave, clearSave, emptySave,
  type Case04Save, type SketchStep,
} from '../../cases/case_04/save'
import { debpiLogo } from '../../cases/case_04/logo'
import { PdfModal } from '../../ui/PdfModal'
import { DebpiLogin } from './DebpiLogin'
import { BackButton } from '../../ui/BackButton'
import {
  IconFile, IconCheck, IconLock, IconChevronLeft, IconChevronRight, IconShield,
} from '../../ui/icons'
import '../../styles/case04.css'

// Sketch da Fase 1 do CASE_04 ("O Mosaico"): abertura documental do DEBPI.
// Fluxo: portal de login do DEBPI (como nos cases 02/03) → autos (comunicado + pacote inicial) → classificar afirmações →
// linha do tempo documentada + lacuna → pedir 3 documentos prioritários →
// primeira remessa liberada. Save versionado em localStorage; sem mérito,
// sem B. Zardo e sem rede nesta etapa, como fechado no desenho do case.

const steps: { key: SketchStep; label: string }[] = [
  { key: 'autos', label: 'Autos' },
  { key: 'classificar', label: 'Classificar' },
  { key: 'linha', label: 'Linha do tempo' },
  { key: 'pedir', label: 'Pedir documentos' },
  { key: 'remessa', label: 'Remessa' },
]

export function InvestigadorCase04({ analyst = false }: { analyst?: boolean }) {
  const [entered, setEntered] = useState(analyst)
  const [save, setSave] = useState<Case04Save>(() => loadSave(timelineStartOrder))
  const [openDoc, setOpenDoc] = useState<Case04Doc | null>(null)
  const [gapFeedback, setGapFeedback] = useState<string | null>(null)

  useEffect(() => { storeSave(save) }, [save])

  const patch = (p: Partial<Case04Save>) => setSave((s) => ({ ...s, ...p }))
  const go = (step: SketchStep) => patch({ step })

  const openingDocs = docs04.filter((d) => d.group !== 'remessa')
  const readCount = openingDocs.filter((d) => save.readDocs.includes(d.id)).length
  const autosDone = readCount === openingDocs.length

  const correctCount = statements.filter(
    (st) => save.classifications[st.id] === st.correct,
  ).length
  const classifyDone = correctCount === statements.length

  const timelineById = useMemo(
    () => Object.fromEntries(timelineEvents.map((e) => [e.id, e])),
    [],
  )
  const orderCorrect = save.timelineOrder.every(
    (id, i) => timelineEvents[i]?.id === id,
  )
  const correctPositions = save.timelineOrder.filter(
    (id, i) => timelineEvents[i]?.id === id,
  ).length
  const gap = gapOptions.find((g) => g.id === save.gapId)
  const linhaDone = save.timelineChecked && orderCorrect && !!gap?.correct

  const pedirDone = save.priorities.length === 3

  const stepDone: Record<SketchStep, boolean> = {
    autos: autosDone,
    classificar: classifyDone,
    linha: linhaDone,
    pedir: pedirDone,
    remessa: pedirDone,
  }
  const stepIndex = steps.findIndex((s) => s.key === save.step)
  const canOpen = (i: number) =>
    i === 0 || steps.slice(0, i).every((s) => stepDone[s.key])

  function openDocument(doc: Case04Doc) {
    setOpenDoc(doc)
    if (!save.readDocs.includes(doc.id)) {
      patch({ readDocs: [...save.readDocs, doc.id] })
    }
  }

  function moveTimeline(index: number, dir: -1 | 1) {
    const next = [...save.timelineOrder]
    const target = index + dir
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    patch({ timelineOrder: next, timelineChecked: false })
  }

  function togglePriority(key: string) {
    if (save.priorities.includes(key)) {
      patch({ priorities: save.priorities.filter((k) => k !== key) })
    } else if (save.priorities.length < 3) {
      patch({ priorities: [...save.priorities, key] })
    }
  }

  function restart() {
    clearSave()
    setSave(emptySave(timelineStartOrder))
    setGapFeedback(null)
  }

  const logo = debpiLogo

  if (!entered) {
    return (
      <div className="c04 c04-loginwrap">
        <DebpiLogin onEnter={() => setEntered(true)} />
      </div>
    )
  }

  return (
    <div className="c04">
      <header className="c04-head">
        <BackButton />
        {logo && <img className="c04-logo" src={logo} alt="DEBPI" />}
        <div className="c04-head-text">
          <div className="c04-org">DEBPI — Departamento Especial de Busca e Proteção Infantil</div>
          <div className="c04-slogan">Polícia Federal · <i>Toda infância merece proteção</i></div>
          <div className="c04-case">
            CASE #04 · O Mosaico · Santa Aurora
            {analyst ? ' · Analista (entra direto, sem briefing)' : ' · Investigador'}
            {' · sketch da Fase 1'}
          </div>
        </div>
      </header>

      <nav className="c04-steps" aria-label="Etapas da Fase 1">
        {steps.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className={
              'c04-step' +
              (save.step === s.key ? ' active' : '') +
              (stepDone[s.key] ? ' done' : '')
            }
            disabled={!canOpen(i)}
            onClick={() => go(s.key)}
          >
            {stepDone[s.key] ? <IconCheck size={14} /> : <span>{i + 1}</span>}
            {s.label}
          </button>
        ))}
      </nav>

      <main className="c04-main">
        {save.step === 'autos' && (
          <section>
            <h1>Autos de abertura</h1>
            <p className="c04-lead">
              Leia o comunicado do Coordenador e os 3 documentos do pacote inicial.
              Nada além disso está disponível agora — o resto entra aos poucos,
              conforme a investigação avança.
            </p>
            <div className="c04-docs">
              {openingDocs.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  className="c04-doc"
                  onClick={() => openDocument(doc)}
                >
                  <IconFile size={22} />
                  <span className="c04-doc-text">
                    <b>{doc.title}</b>
                    <small>{doc.subtitle}</small>
                    <small className="c04-doc-org">{doc.org}</small>
                  </span>
                  {save.readDocs.includes(doc.id)
                    ? <span className="c04-read"><IconCheck size={14} /> lido</span>
                    : <span className="c04-unread">abrir</span>}
                </button>
              ))}
            </div>
            <div className="c04-actions">
              <span className="c04-progress">{readCount} de {openingDocs.length} documentos abertos</span>
              <button
                type="button"
                className="c04-primary"
                disabled={!autosDone}
                onClick={() => go('classificar')}
              >
                Classificar afirmações <IconChevronRight size={16} />
              </button>
            </div>
          </section>
        )}

        {save.step === 'classificar' && (
          <section>
            <h1>Fato, relato, hipótese ou inferência?</h1>
            <p className="c04-lead">
              Classifique cada afirmação do pacote inicial. Errar não bloqueia nem
              pune: a tela mostra a fonte e você classifica de novo.
            </p>
            <div className="c04-statements">
              {statements.map((st) => {
                const picked = save.classifications[st.id]
                const right = picked === st.correct
                return (
                  <article key={st.id} className={'c04-statement' + (right ? ' right' : '')}>
                    <p>{st.text}</p>
                    <small className="c04-source">Fonte: {st.source}</small>
                    <div className="c04-kinds" role="group" aria-label="Classificação">
                      {statementKinds.map((k) => (
                        <button
                          key={k.key}
                          type="button"
                          className={'c04-kind' + (picked === k.key ? ' picked' : '')}
                          title={k.hint}
                          onClick={() =>
                            patch({
                              classifications: {
                                ...save.classifications,
                                [st.id]: k.key as StatementKind,
                              },
                            })
                          }
                        >
                          {k.label}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <p className={'c04-feedback' + (right ? ' ok' : '')}>
                        {right ? 'Isso. ' : 'Ainda não. '}{st.feedback}
                      </p>
                    )}
                  </article>
                )
              })}
            </div>
            <div className="c04-actions">
              <button type="button" className="c04-ghost" onClick={() => go('autos')}>
                <IconChevronLeft size={16} /> Autos
              </button>
              <span className="c04-progress">{correctCount} de {statements.length} classificadas</span>
              <button
                type="button"
                className="c04-primary"
                disabled={!classifyDone}
                onClick={() => go('linha')}
              >
                Montar a linha do tempo <IconChevronRight size={16} />
              </button>
            </div>
          </section>
        )}

        {save.step === 'linha' && (
          <section>
            <h1>Linha do tempo documentada</h1>
            <p className="c04-lead">
              Ordene a tarde de 24/11/2026 usando só o que o pacote inicial
              documenta. Horário relatado é aproximado; horário registrado é exato.
            </p>
            <ol className="c04-timeline">
              {save.timelineOrder.map((id, i) => {
                const ev = timelineById[id]
                if (!ev) return null
                return (
                  <li key={id} className="c04-event">
                    <span className="c04-event-pos">{i + 1}</span>
                    <span className="c04-event-text">
                      <b>{ev.time}</b> — {ev.text}
                      <small>{ev.source} · {ev.kind}</small>
                    </span>
                    <span className="c04-event-move">
                      <button
                        type="button"
                        aria-label={`Mover para cima: ${ev.text}`}
                        disabled={i === 0}
                        onClick={() => moveTimeline(i, -1)}
                      >↑</button>
                      <button
                        type="button"
                        aria-label={`Mover para baixo: ${ev.text}`}
                        disabled={i === save.timelineOrder.length - 1}
                        onClick={() => moveTimeline(i, 1)}
                      >↓</button>
                    </span>
                  </li>
                )
              })}
            </ol>
            <div className="c04-actions">
              <button
                type="button"
                className="c04-ghost"
                onClick={() => patch({ timelineChecked: true })}
              >
                Conferir a ordem
              </button>
              {save.timelineChecked && (
                <span className="c04-progress">
                  {orderCorrect
                    ? 'Ordem fechada: a sequência documentada está montada.'
                    : `${correctPositions} de ${timelineEvents.length} cartões no lugar. Compare horário registrado com horário relatado e tente de novo.`}
                </span>
              )}
            </div>

            {save.timelineChecked && orderCorrect && (
              <div className="c04-gap">
                <h2>Onde está a lacuna?</h2>
                <div className="c04-gap-options">
                  {gapOptions.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      className={'c04-gap-option' + (save.gapId === g.id ? ' picked' : '')}
                      onClick={() => {
                        patch({ gapId: g.id })
                        setGapFeedback(g.feedback)
                      }}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
                {gapFeedback && (
                  <p className={'c04-feedback' + (gap?.correct ? ' ok' : '')}>{gapFeedback}</p>
                )}
              </div>
            )}

            <div className="c04-actions">
              <button type="button" className="c04-ghost" onClick={() => go('classificar')}>
                <IconChevronLeft size={16} /> Classificar
              </button>
              <button
                type="button"
                className="c04-primary"
                disabled={!linhaDone}
                onClick={() => go('pedir')}
              >
                Pedir os próximos documentos <IconChevronRight size={16} />
              </button>
            </div>
          </section>
        )}

        {save.step === 'pedir' && (
          <section>
            <h1>Quais documentos pedir primeiro?</h1>
            <p className="c04-lead">
              Marque 3 prioridades para a primeira remessa, na ordem em que quer
              ler. Não existe ordem errada: a escolha muda a ordem de leitura,
              não fecha caminho. Os outros 2 chegam depois do primeiro ponto
              de controle.
            </p>
            <div className="c04-requests">
              {documentRequests.map((req) => {
                const rank = save.priorities.indexOf(req.key)
                return (
                  <button
                    key={req.key}
                    type="button"
                    className={'c04-request' + (rank >= 0 ? ' picked' : '')}
                    onClick={() => togglePriority(req.key)}
                  >
                    <span className="c04-rank">{rank >= 0 ? rank + 1 : '—'}</span>
                    <span className="c04-doc-text">
                      <b>{req.title}</b>
                      <small>{req.detail}</small>
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="c04-actions">
              <button type="button" className="c04-ghost" onClick={() => go('linha')}>
                <IconChevronLeft size={16} /> Linha do tempo
              </button>
              <span className="c04-progress">{save.priorities.length} de 3 prioridades</span>
              <button
                type="button"
                className="c04-primary"
                disabled={!pedirDone}
                onClick={() => go('remessa')}
              >
                Receber a primeira remessa <IconChevronRight size={16} />
              </button>
            </div>
          </section>
        )}

        {save.step === 'remessa' && (
          <section>
            <h1>Primeira remessa liberada</h1>
            <p className="c04-lead">
              Conclusão provisória registrada: último ponto confirmado é a saída
              da escola às 14h32; primeira ausência é a não chegada ao ponto por
              volta das 14h35; entre os dois, ainda não sabemos o que aconteceu.
            </p>
            {documentRequests.map((req) => {
              const released = save.priorities.includes(req.key)
              const groupDocs = docs04.filter((d) => d.requestKey === req.key)
              return (
                <div key={req.key} className="c04-remessa-group">
                  <h2>
                    {released
                      ? `${save.priorities.indexOf(req.key) + 1}ª prioridade — ${req.title}`
                      : `${req.title} · segunda remessa`}
                  </h2>
                  <div className="c04-docs">
                    {groupDocs.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        className="c04-doc"
                        disabled={!released}
                        onClick={() => openDocument(doc)}
                      >
                        {released ? <IconFile size={22} /> : <IconLock size={22} />}
                        <span className="c04-doc-text">
                          <b>{doc.title}</b>
                          <small>{doc.subtitle}</small>
                        </span>
                        <span className={released ? 'c04-unread' : 'c04-locked'}>
                          {released ? 'abrir' : 'após o ponto de controle'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
            <p className="c04-lead">
              Fim do sketch da Fase 1. A investigação continua a partir da
              primeira remessa — o progresso fica salvo neste navegador e você
              pode pausar e retomar daqui.
            </p>
            <div className="c04-actions">
              <button type="button" className="c04-ghost" onClick={() => go('pedir')}>
                <IconChevronLeft size={16} /> Mudar prioridades
              </button>
              <button type="button" className="c04-ghost" onClick={restart}>
                Reiniciar o sketch (apaga o save)
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="c04-foot">
        <IconShield size={15} /> Pessoas e dados 100% fictícios. Progresso salvo
        automaticamente neste navegador (etapa {stepIndex + 1} de {steps.length}).
      </footer>

      {openDoc && (
        <PdfModal title={openDoc.title} url={openDoc.url} onClose={() => setOpenDoc(null)} />
      )}
    </div>
  )
}
