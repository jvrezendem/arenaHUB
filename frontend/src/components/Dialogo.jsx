import { useEffect, useRef } from 'react'
import '../styles/quadras.css'

export default function Dialogo({ icone, titulo, texto, rotulo, onFechar }) {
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
            <button type="button" className="dialogo__botao" onClick={onFechar}>
                {rotulo}
            </button>
        </dialog>
    )
}
