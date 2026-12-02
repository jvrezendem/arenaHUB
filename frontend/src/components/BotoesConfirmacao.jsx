export default function BotoesConfirmacao({ rotulo, erro, enviando, desabilitado = false, onCancelar }) {
    return (
        <>
            {erro && (
                <p className="creditos__estado creditos__estado--erro" role="alert">{erro}</p>
            )}

            <div className="acao__botoes">
                <button
                    type="submit"
                    className="acao__botao acao__botao--primario"
                    disabled={enviando || desabilitado}
                >
                    {enviando ? 'Confirmando...' : rotulo}
                </button>
                <button
                    type="button"
                    className="acao__botao acao__botao--secundario"
                    onClick={onCancelar}
                    disabled={enviando}
                >
                    Cancelar
                </button>
            </div>
        </>
    )
}
