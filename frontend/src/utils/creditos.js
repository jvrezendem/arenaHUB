export const SALDO_MAXIMO = 2

export const MOTIVO_COM_OBSERVACAO = 'OUTRO_MOTIVO_COMBINADO'

export const MOTIVOS_LIBERACAO = [
    { valor: 'CANCELOU_NO_PRAZO', rotulo: 'Cancelou a aula dentro do prazo' },
    { valor: 'AULA_CANCELADA_PELA_ARENA', rotulo: 'Aula cancelada pela arena (chuva ou imprevisto)' },
    { valor: MOTIVO_COM_OBSERVACAO, rotulo: 'Outro motivo combinado' },
]

export function obterPrimeiroNome(nome) {
    return nome.trim().split(/\s+/)[0]
}
