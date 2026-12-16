import { useEffect } from 'react'

/** Avisa antes de recarregar/fechar a aba enquanto `active` (progresso em
 *  andamento). O MVP não tem save: sem o aviso, recarregar apaga tudo em
 *  silêncio. Navegação interna do SPA não dispara beforeunload. */
export function useBeforeUnload(active: boolean) {
  useEffect(() => {
    if (!active) return
    function onBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [active])
}
