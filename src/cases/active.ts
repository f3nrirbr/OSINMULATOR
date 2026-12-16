import { cases, defaultCaseId } from './index'

/** Caso ativo, resolvido uma vez a partir da URL (?case=<id>, default case_01).
 *  Trocar de caso é uma navegação (recarrega), então isto não muda em runtime. */
const requestedId = new URLSearchParams(window.location.search).get('case')

/** Id pedido na URL, quando veio um ?case= explícito (null = default). */
export const requestedCaseId = requestedId

/** false quando ?case= traz um id que não existe — o Router mostra erro em vez
 *  de cair no case_01 em silêncio. */
export const requestedCaseKnown = !requestedId || requestedId in cases

export const activeCase = (requestedId && cases[requestedId]) || cases[defaultCaseId]
