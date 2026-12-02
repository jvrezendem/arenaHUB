import { useEffect, useRef } from 'react'
import '../styles/quadras.css'

export default function Dialogo({
    icone,
    titulo,
    texto,
    rotulo,
    onFechar,
    onConfirmar = onFechar,
    rotuloSecundario,
    perigo = false,
    enviando = false,
    erro,
}) {
    const dialogo = useRef(null)

    useEffect(() => {
        const elemento = dialogo.current
        if (!elemento.open) elemento.showModal()
    }, [])

    return (
        <dialog ref={dialogo} className="dialogo" aria-labelledby="dialogo-titulo" onClose={onFechar}>
            <h2 id="dialogo-titulo" className="dialogo__titulo">
                {icone}
                {titulo}
            </h2>
            <p className="dialogo__texto">{texto}</p>
            {erro && (
                <p className="dialogo__erro" role="alert">{erro}</p>
            )}
            <button
                type="button"
                className={perigo ? 'dialogo__botao dialogo__botao--perigo' : 'dialogo__botao'}
                disabled={enviando}
                onClick={onConfirmar}
            >
                {rotulo}
            </button>
            {rotuloSecundario && (
                <button
                    type="button"
                    className="dialogo__botao dialogo__botao--secundario"
                    disabled={enviando}
                    onClick={onFechar}
                >
                    {rotuloSecundario}
                </button>
            )}
        </dialog>
    )
}
