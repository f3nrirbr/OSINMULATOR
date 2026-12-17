import logoUrl from '../../imgs/logos/osinmulator_logo.png'
import { IconShield } from './icons'

/** Página 404 com a identidade oficial do simulador: mesma logo, tag e
 *  fundo da landing, e botão no padrão das telas de erro (.mu-btn).
 *  Mostrada pelo Router quando o pathname não é a raiz. */
export function NotFound() {
  return (
    <div className="landing not-found">
      <div className="landing-hero nf-hero">
        <img src={logoUrl} alt="OSINMULATOR — Simulador de OSINT" />
      </div>
      <div className="landing-tag">Observe. Correlacione. Investigue.</div>
      <div className="nf-code" aria-hidden="true">404</div>
      <h1 className="nf-title">Página não encontrada</h1>
      <p>
        O endereço que você procura não existe ou foi movido. Confira o link
        ou volte para a tela inicial e escolha um caso.
      </p>
      <a className="mu-btn" href="/">Ver casos disponíveis</a>
      <p className="landing-foot"><IconShield size={15} /> Pessoas e dados 100% fictícios.</p>
    </div>
  )
}
