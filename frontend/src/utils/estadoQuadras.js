const CHAVE_DATA_QUADRAS = 'arenaHub.quadras.data'

export function obterDataQuadrasSalva() {
    return sessionStorage.getItem(CHAVE_DATA_QUADRAS)
}

export function salvarDataQuadras(data, hoje) {
    if (!data || data === hoje) {
        sessionStorage.removeItem(CHAVE_DATA_QUADRAS)
        return
    }

    sessionStorage.setItem(CHAVE_DATA_QUADRAS, data)
}
