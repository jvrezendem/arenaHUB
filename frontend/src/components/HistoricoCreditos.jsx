const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

function formatarData(registradaEm) {
    if (!registradaEm) return ''

    const data = new Date(registradaEm)
    if (data.toDateString() === new Date().toDateString()) return 'Hoje'

    return `${data.getDate()} ${MESES[data.getMonth()]}`
}

function ItemHistorico({ movimentacao }) {
    const liberacao = movimentacao.tipo === 'LIBERACAO'

    return (
        <li className="historico__item">
            <span className={liberacao ? 'historico__sinal historico__sinal--liberacao' : 'historico__sinal'}>
                {liberacao ? '+1' : '−1'}
            </span>
            <span className="historico__dados">
                <span className="historico__tipo">{liberacao ? 'Crédito liberado' : 'Baixa de crédito'}</span>
                <span className="historico__detalhe">
                    {liberacao ? movimentacao.motivo : `Reposição: ${movimentacao.observacao}`}
                </span>
            </span>
            <span className="historico__data">{formatarData(movimentacao.registradaEm)}</span>
        </li>
    )
}

export default function HistoricoCreditos({ movimentacoes }) {
    return (
        <section className="historico">
            <h2 className="historico__titulo">Histórico</h2>

            {movimentacoes.length === 0 ? (
                <p className="historico__vazio">Nenhuma movimentação ainda.</p>
            ) : (
                <ul className="historico__lista">
                    {movimentacoes.map((movimentacao) => (
                        <ItemHistorico key={movimentacao.idMovimentacao} movimentacao={movimentacao} />
                    ))}
                </ul>
            )}
        </section>
    )
}
