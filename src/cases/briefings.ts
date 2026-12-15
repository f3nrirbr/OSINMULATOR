// Briefings exibidos no pop-up de abertura de cada caso (modos Investigador e
// Atacante; o Analista não vê). Texto personalizado por caso e por modo:
// resumo breve do caso + a primeira coisa a fazer, sem entregar respostas.
// Caso novo: adicione uma entrada aqui com o id dele.

export type BriefingMode = 'investigador' | 'atacante'

export interface CaseBriefingText {
  summary: string
  firstStep: string
}

export const briefings: Record<string, Partial<Record<BriefingMode, CaseBriefingText>>> = {
  case_01: {
    investigador: {
      summary:
        'Lia Andrade, 19, de Vila Serrana, expôs a própria rotina nas redes. Você vai reconstruir o que um estranho consegue descobrir só com a pegada digital pública dela.',
      firstStep:
        'Explore Fotogram, CorreApp e GameChat no celular. Quando estiver pronto, toque em “Iniciar investigação”.',
    },
    atacante: {
      summary:
        'A mesma Lia, do outro lado: você vê como as informações públicas dela viram vetor de ataque, passo a passo, numa simulação educativa — nenhum ataque real é executado.',
      firstStep:
        'Leia a primeira missão no painel à direita e confira as pistas nos apps da alvo, à esquerda, antes de responder.',
    },
  },
  case_02: {
    investigador: {
      summary:
        'Um procurado internacional, Mirosvalikov — o “Baravsholov” — foi relatado em Napoli. Você cruza denúncia, documentos e mapa no Portal AICOI para confirmar identidade e localização atual.',
      firstStep:
        'Entre no portal e abra Mensagens: leia a denúncia e cruze com o Red Wanted e o mandado. Pista não é prova.',
    },
  },
  case_03: {
    investigador: {
      summary:
        'Marie Salles desapareceu aos 5 anos em Londres, em 2000. Vinte e seis anos depois, você reabre os autos de um caso frio — sem inventar uma solução que as evidências não sustentam.',
      firstStep:
        'Entre no portal, comece pelos autos e remonte a cronologia da manhã de 23/04/2000, separando fato, relato e hipótese.',
    },
  },
}
