import '../styles/reservas.css'

const ROTULOS = {
    ATIVA: 'Ativa',
    CONCLUIDA: 'Concluída',
    CANCELADA: 'Cancelada',
}

export default function EtiquetaReserva({ etiqueta }) {
    return <span className={`etiqueta etiqueta--${etiqueta.toLowerCase()}`}>{ROTULOS[etiqueta]}</span>
}
