import type { CaseDoc } from '../types'

// Autos do CASE_04 ("O Mosaico") — documentos preenchidos vivem só aqui, em
// ./md e ./pdf. Templates genéricos ficam em src/template-case/DEBPI/.
// Casados por um trecho ÚNICO do nome do arquivo (find() compara em MAIÚSCULAS).
const pdfs = import.meta.glob('./pdf/*.pdf', { eager: true, import: 'default' }) as Record<string, string>

function find(part: string): string {
  for (const path in pdfs) {
    if (path.toUpperCase().includes(part)) return pdfs[path]
  }
  return ''
}

export type DocGroup = 'moldura' | 'pacote' | 'remessa'

export interface Case04Doc extends CaseDoc {
  group: DocGroup
  /** Chave do pedido de documento que libera este auto na remessa. */
  requestKey?: string
}

export const docs04: Case04Doc[] = [
  {
    id: 'comunicado',
    group: 'moldura',
    title: 'Comunicado interno — Coordenação de Investigações',
    subtitle: 'Protocolo DEBPI/SA-2026/0147 · 25/11/2026, às 14h30 · sigiloso',
    org: 'DEBPI — Coordenação de Investigações',
    url: find('COMUNICADO'),
  },
  {
    id: 'encaminhamento',
    group: 'pacote',
    title: 'Relatório de encaminhamento',
    subtitle: 'Polícia de Santa Aurora · pedido de apoio especializado',
    org: 'Polícia de Santa Aurora/SP',
    url: find('ENCAMINHAMENTO'),
  },
  {
    id: 'ficha-helena',
    group: 'pacote',
    title: 'Ficha de identificação — Helena',
    subtitle: 'Helena, 8 anos · bairro Parque das Acácias, Santa Aurora/SP',
    org: 'DEBPI — Departamento Especial de Busca e Proteção Infantil',
    url: find('FICHA'),
  },
  {
    id: 'situacao-inicial',
    group: 'pacote',
    title: 'Relatório de situação inicial',
    subtitle: 'Desaparecimento em 24/11/2026 · horários documentados e lacunas',
    org: 'DEBPI — Departamento Especial de Busca e Proteção Infantil',
    url: find('SITUA'),
  },
  {
    id: 'relato-marina',
    group: 'remessa',
    requestKey: 'relatos',
    title: 'Termo de relato — Marina',
    subtitle: 'Mãe de Helena · relato registrado, não é prova sozinho',
    org: 'DEBPI — autos do caso Helena',
    url: find('RELATO MARINA'),
  },
  {
    id: 'relato-rafael',
    group: 'remessa',
    requestKey: 'relatos',
    title: 'Termo de relato — Rafael',
    subtitle: 'Pai de Helena · relato registrado, não é prova sozinho',
    org: 'DEBPI — autos do caso Helena',
    url: find('RELATO RAFAEL'),
  },
  {
    id: 'relato-renata',
    group: 'remessa',
    requestKey: 'relatos',
    title: 'Termo de relato — Renata',
    subtitle: 'Vizinha e amiga próxima da família · relato registrado',
    org: 'DEBPI — autos do caso Helena',
    url: find('RELATO RENATA'),
  },
  {
    id: 'relato-gabriela',
    group: 'remessa',
    requestKey: 'relatos',
    title: 'Termo de relato — Gabriela',
    subtitle: 'Professora de balé · relato registrado',
    org: 'DEBPI — autos do caso Helena',
    url: find('RELATO GABRIELA'),
  },
  {
    id: 'registro-escola',
    group: 'remessa',
    requestKey: 'escola',
    title: 'Registro escolar — presença e saída',
    subtitle: 'Escola Municipal Parque das Acácias · liberação das 14h32',
    org: 'Escola Municipal Parque das Acácias',
    url: find('REGISTRO ESCOLAR'),
  },
  {
    id: 'registro-harmonia',
    group: 'remessa',
    requestKey: 'harmonia',
    title: 'Registro de atividade — Espaço de Dança Harmonia',
    subtitle: 'Turma de terça, 15h–16h · chamada e ausências',
    org: 'Espaço de Dança Harmonia',
    url: find('HARMONIA'),
  },
  {
    id: 'extrato-contatos',
    group: 'remessa',
    requestKey: 'extrato',
    title: 'Extrato de contatos — tarde de 24/11/2026',
    subtitle: 'Ligações e mensagens registradas naquela tarde',
    org: 'DEBPI — autos do caso Helena',
    url: find('EXTRATO'),
  },
  {
    id: 'mapa-regiao',
    group: 'remessa',
    requestKey: 'mapa',
    title: 'Mapa da região — Santa Aurora',
    subtitle: 'Escola, ponto de encontro e Espaço de Dança Harmonia',
    org: 'DEBPI — autos do caso Helena',
    url: find('MAPA'),
  },
]

export const docs: CaseDoc[] = docs04
