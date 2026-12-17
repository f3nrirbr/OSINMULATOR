import type { StatementKind } from './fase1'

// Save do CASE_04: pausa/retomada só em localStorage, versionado.
// Sem ranking, sem contas, sem exportar/importar save.
// O save guarda escolhas do jogador — nunca um número de mérito.

export const SAVE_KEY = 'osinmulator:case_04:save'
export const SAVE_VERSION = 1

export type SketchStep = 'autos' | 'classificar' | 'linha' | 'pedir' | 'remessa'

export interface Case04Save {
  version: number
  step: SketchStep
  readDocs: string[]
  classifications: Record<string, StatementKind>
  timelineOrder: string[]
  timelineChecked: boolean
  gapId: string | null
  /** Chaves dos pedidos, em ordem de prioridade (máx. 3 na primeira remessa). */
  priorities: string[]
  updatedAt: string
}

export function emptySave(timelineOrder: string[]): Case04Save {
  return {
    version: SAVE_VERSION,
    step: 'autos',
    readDocs: [],
    classifications: {},
    timelineOrder,
    timelineChecked: false,
    gapId: null,
    priorities: [],
    updatedAt: new Date().toISOString(),
  }
}

export function loadSave(timelineOrder: string[]): Case04Save {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY)
    if (!raw) return emptySave(timelineOrder)
    const parsed = JSON.parse(raw) as Partial<Case04Save>
    if (parsed.version !== SAVE_VERSION) return emptySave(timelineOrder)
    return { ...emptySave(timelineOrder), ...parsed, version: SAVE_VERSION }
  } catch {
    return emptySave(timelineOrder)
  }
}

export function storeSave(save: Case04Save): void {
  try {
    window.localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({ ...save, updatedAt: new Date().toISOString() }),
    )
  } catch {
    // localStorage indisponível (modo privado etc.): o sketch segue sem pausa.
  }
}

export function clearSave(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY)
  } catch {
    // idem
  }
}
