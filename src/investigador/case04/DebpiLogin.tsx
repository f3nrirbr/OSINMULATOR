import { useState } from 'react'
import { debpiLogo } from '../../cases/case_04/logo'
import { IconLock, IconShield } from '../../ui/icons'

/** Portal de login fictício do DEBPI — mesmo padrão dos cases 02/03: o jogador só clica em Entrar. */
export function DebpiLogin({ onEnter }: { onEnter: () => void }) {
  const [authing, setAuthing] = useState(false)

  function enter() {
    if (authing) return
    setAuthing(true)
    window.setTimeout(onEnter, 1300)
  }

  return (
    <div className="c04-login">
      <div className="c04-login-card">
        <img className="c04-login-logo" src={debpiLogo} alt="DEBPI" />
        <h1>Portal do Analista</h1>
        <p className="c04-login-sub">
          DEBPI — Departamento Especial de Busca e Proteção Infantil
          <br />
          Polícia Federal · <i>Toda infância merece proteção</i>
        </p>

        <label className="c04-login-field">
          <span>Usuário</span>
          <input type="text" value="debpi-analista-sa-0147" readOnly tabIndex={-1} />
        </label>
        <label className="c04-login-field">
          <span>Senha</span>
          <div className="c04-login-pass">
            <input type="password" value="0000000000" readOnly tabIndex={-1} />
            <IconLock size={16} />
          </div>
        </label>

        <button type="button" className="c04-login-enter" onClick={enter} disabled={authing}>
          {authing ? 'Autenticando…' : 'Entrar'}
        </button>

        {authing && (
          <div className="c04-login-boot">
            <div className="c04-login-scan" />
            <ul>
              <li>› validando credenciais</li>
              <li>› abrindo protocolo DEBPI/SA-2026/0147</li>
              <li>› carregando autos de Santa Aurora</li>
            </ul>
          </div>
        )}

        <p className="c04-login-foot"><IconShield size={13} /> Ambiente de treinamento · dados 100% fictícios</p>
      </div>
    </div>
  )
}
