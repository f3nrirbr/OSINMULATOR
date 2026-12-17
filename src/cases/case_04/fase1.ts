// Sketch da Fase 1 do CASE_04 ("O Mosaico") — dados da primeira tarefa do
// jogador, descritos por dados (sem texto solto na interface).
// Fonte: desenho da primeira tarefa (classificar → linha do tempo → pedir
// documentos), pacote inicial aprovado e cronologia da terça aprovada.
// Nada aqui revela rede, outras cidades, B. Zardo ou mérito.

export type StatementKind = 'fato' | 'relato' | 'hipotese' | 'inferencia'

export const statementKinds: { key: StatementKind; label: string; hint: string }[] = [
  { key: 'fato', label: 'Fato', hint: 'está registrado' },
  { key: 'relato', label: 'Relato', hint: 'alguém contou' },
  { key: 'hipotese', label: 'Hipótese', hint: 'possibilidade a testar' },
  { key: 'inferencia', label: 'Inferência', hint: 'conclusão a partir das peças' },
]

export interface Statement {
  id: string
  text: string
  correct: StatementKind
  source: string
  feedback: string
}

export const statements: Statement[] = [
  {
    id: 'liberacao-1432',
    text: 'O registro da escola marca a liberação da Helena às 14h32, sem nome de acompanhante.',
    correct: 'fato',
    source: 'Relatório de situação inicial',
    feedback: 'É um registro: prova a saída da escola, não uma entrega a alguém.',
  },
  {
    id: 'aula-15h',
    text: 'A aula de balé começou às 15h sem Helena e sem Isabela.',
    correct: 'fato',
    source: 'Relatório de situação inicial',
    feedback: 'É o registro de presença/ausência do Harmonia resumido no relatório.',
  },
  {
    id: 'inspetora-1430',
    text: 'A inspetora viu Helena seguir em direção ao ponto por volta das 14h30.',
    correct: 'relato',
    source: 'Relatório de situação inicial',
    feedback: 'É o que uma pessoa diz ter visto, com horário aproximado — relato, não registro.',
  },
  {
    id: 'renata-aguardava',
    text: 'Renata aguardava no ponto e Helena não chegou.',
    correct: 'relato',
    source: 'Relatório de situação inicial',
    feedback: 'Neste momento, a fonte é o relato da Renata; ainda falta confirmação independente completa.',
  },
  {
    id: 'conhecia-rotina',
    text: 'Alguém conhecia a rotina específica da terça-feira.',
    correct: 'hipotese',
    source: 'Leitura do analista',
    feedback: 'É uma possibilidade forte a testar — o pacote inicial ainda não prova isso.',
  },
  {
    id: 'renata-atrasou',
    text: 'Renata se atrasou e por isso não encontrou Helena.',
    correct: 'hipotese',
    source: 'Leitura do analista',
    feedback: 'Não há suporte no pacote inicial. Hipótese sem suporte não vira fato só porque explica uma parte.',
  },
  {
    id: 'entregue-renata',
    text: 'Helena foi entregue à Renata na saída da escola.',
    correct: 'inferencia',
    source: 'Leitura do analista',
    feedback: 'O registro prova que Helena saiu. Ele não registra entrega a ninguém: liberada não é entregue.',
  },
  {
    id: 'interrupcao-trajeto',
    text: 'A interrupção aconteceu entre a escola e o ponto.',
    correct: 'inferencia',
    source: 'Leitura do analista',
    feedback: 'É a melhor conclusão provisória a partir da liberação e da não chegada — ainda depende dos próximos documentos.',
  },
]

export type TimelineKind = 'registrado' | 'relatado' | 'esperado'

export interface TimelineEvent {
  id: string
  time: string
  text: string
  source: string
  kind: TimelineKind
}

/** Ordem correta (cronologia documentada aprovada). */
export const timelineEvents: TimelineEvent[] = [
  {
    id: 'inspetora',
    time: 'por volta das 14h30',
    text: 'Inspetora vê Helena seguir em direção ao ponto',
    source: 'relato da inspetora',
    kind: 'relatado',
  },
  {
    id: 'liberacao',
    time: '14h32',
    text: 'Escola registra a liberação de Helena em direção ao ponto autorizado',
    source: 'registro da escola',
    kind: 'registrado',
  },
  {
    id: 'nao-chegada',
    time: 'por volta das 14h35',
    text: 'Horário normal de chegada ao ponto — Helena não chega',
    source: 'rotina + relato da Renata',
    kind: 'esperado',
  },
  {
    id: 'renata-escola',
    time: '14h40',
    text: 'Renata liga para a secretaria da escola',
    source: 'registro de contato',
    kind: 'registrado',
  },
  {
    id: 'aula',
    time: '15h00',
    text: 'Aula de balé começa sem Helena e sem Isabela',
    source: 'registro do Harmonia',
    kind: 'registrado',
  },
  {
    id: 'gabriela-renata',
    time: '15h04',
    text: 'Gabriela liga para Renata',
    source: 'registro de contato',
    kind: 'registrado',
  },
  {
    id: 'gabriela-marina',
    time: '15h07',
    text: 'Gabriela liga para Marina',
    source: 'registro de contato',
    kind: 'registrado',
  },
  {
    id: 'policia',
    time: '15h22',
    text: 'Família aciona a polícia local',
    source: 'registro da chamada',
    kind: 'registrado',
  },
]

/** Ordem inicial embaralhada (fixa, para o sketch ser reproduzível). */
export const timelineStartOrder: string[] = [
  'aula',
  'liberacao',
  'gabriela-marina',
  'inspetora',
  'policia',
  'nao-chegada',
  'gabriela-renata',
  'renata-escola',
]

export interface GapOption {
  id: string
  label: string
  correct: boolean
  feedback: string
}

export const gapOptions: GapOption[] = [
  {
    id: 'antes-escola',
    label: 'Antes da saída da escola',
    correct: false,
    feedback: 'A saída está registrada às 14h32 e a inspetora viu Helena seguir em direção ao ponto. A lacuna vem depois disso.',
  },
  {
    id: 'escola-ponto',
    label: 'Entre a liberação das 14h32 e a não chegada por volta das 14h35',
    correct: true,
    feedback: 'Isso. Último ponto confirmado: saída da escola. Primeira ausência: não chegada ao ponto. Entre os dois, ainda não sabemos o que aconteceu.',
  },
  {
    id: 'depois-aula',
    label: 'Depois do começo da aula, às 15h',
    correct: false,
    feedback: 'Às 15h a ausência já estava confirmada no destino. A interrupção da sequência foi antes.',
  },
]

export interface DocumentRequest {
  key: string
  title: string
  detail: string
}

export const documentRequests: DocumentRequest[] = [
  {
    key: 'relatos',
    title: 'Relatos completos',
    detail: 'Marina, Rafael, Renata e Gabriela — quatro versões, cada uma com origem e data.',
  },
  {
    key: 'escola',
    title: 'Registro completo da escola',
    detail: 'Presença, liberação e procedimento de saída daquela tarde.',
  },
  {
    key: 'harmonia',
    title: 'Registro do Espaço de Dança Harmonia',
    detail: 'Chamada da turma, horário da aula e ausências registradas.',
  },
  {
    key: 'extrato',
    title: 'Extrato de contatos da tarde',
    detail: 'Horários de ligações e mensagens entre Renata, Gabriela e Marina.',
  },
  {
    key: 'mapa',
    title: 'Mapa da região',
    detail: 'Escola, ponto de encontro e Harmonia, com as distâncias do trajeto.',
  },
]
