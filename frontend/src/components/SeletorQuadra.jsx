export default function SeletorQuadra({ quadras, idSelecionado, onSelecionar }) {
    return (
        <div className="seletor" role="group" aria-label="Quadra">
            {quadras.map((quadra) => (
                <button
                    key={quadra.idQuadra}
                    type="button"
                    className={
                        quadra.idQuadra === idSelecionado ? 'seletor__opcao seletor__opcao--ativa' : 'seletor__opcao'
                    }
                    aria-pressed={quadra.idQuadra === idSelecionado}
                    onClick={() => onSelecionar(quadra.idQuadra)}
                >
                    {quadra.nome}
                </button>
            ))}
        </div>
    )
}
