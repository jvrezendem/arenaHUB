import { useEffect, useRef } from 'react'
import { AlertIcon } from './icons'

export default function DialogoHorarioOcupado({ onFechar }) {
    const dialogo = useRef(null)

    useEffect(() => {
        const elemento = dialogo.current
        if (!elemento.open) elemento.showModal()
    }, [])

    return (
        <dialog ref={dialogo} className="dialogo" aria-labelledby="dialogo-titulo" onClose={onFechar}>
            <h2 id="dialogo-titulo" className="dialogo__titulo">
                <AlertIcon />
                Horário ocupado
            </h2>
            <p className="dialogo__texto">
                Este horário já tem uma reserva. Escolha um horário marcado como Livre.
            </p>
            <button type="button" className="dialogo__botao" onClick={onFechar}>
                Entendi
            </button>
        </dialog>
    )
}
