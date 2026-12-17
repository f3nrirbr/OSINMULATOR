import type { Case } from '../types'
import type { Persona, PhotoKind, PhotoDetails } from '../../data/types'
import { docs } from './docs'

// CASE_04 ("O Mosaico") usa surface própria documental (DEBPI), como o
// case_03 usa o Portal AICOI. Os campos "sociais" exigidos pelo tipo `Case`
// são placeholders estruturais (nunca renderizados). Os dados jogáveis vivem
// em ./docs, ./fase1 e ./save. Estritamente investigativo: sem Atacante.
const persona: Persona = {
  name: 'Helena',
  age: 8,
  city: 'Santa Aurora',
  fotogram: { handle: '', bio: '', followers: 0, following: 0 },
  correapp: { handle: '', club: '' },
  gamechat: { nick: '', displayName: '', status: '', about: '', server: '', since: '' },
}

const photoDetails: PhotoDetails = {
  employer: '', role: '', houseNumber: '', street: '',
  mother: '', pet: '', birthday: '', password: '',
}

export const case04: Case = {
  id: 'case_04',
  number: '04',
  name: 'O Mosaico',
  city: 'Santa Aurora',
  investigatorBlurb:
    'Para o público. Caso documental do DEBPI: separe fato, relato, hipótese e inferência nos autos do desaparecimento de Helena.',

  kind: 'documental',
  attackerDisabled: true,

  imagesFolder: 'case_04',
  avatar: 'capa',
  photos: {} as Record<PhotoKind, string>,

  // --- placeholders estruturais (não usados pela surface documental) ---
  persona,
  posts: [],
  runs: [],
  chat: [],
  chatUsers: {},
  photoDetails,
  missions: [],
  attackMissions: [],
  graphNodes: [],
  graphEdges: [],
  missionCategory: {},
  attackCategory: {},
  missionConfidence: {},
  // ---------------------------------------------------------------------

  docs,
}
