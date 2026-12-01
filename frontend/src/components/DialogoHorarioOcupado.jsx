import Dialogo from './Dialogo'
import { AlertIcon } from './icons'

export default function DialogoHorarioOcupado({ onFechar }) {
    return (
        <Dialogo
            icone={<AlertIcon />}
            titulo="Horário ocupado"
            texto="Este horário já tem uma reserva. Escolha um horário marcado como Livre."
            rotulo="Entendi"
            onFechar={onFechar}
        />
    )
}
