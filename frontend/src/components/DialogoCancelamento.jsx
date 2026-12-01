import { descreverDataCurta } from '../utils/datas'
import Dialogo from './Dialogo'
import { AlertIcon } from './icons'

export default function DialogoCancelamento({ reserva, enviando, erro, onConfirmar, onManter }) {
    const data = descreverDataCurta(reserva.data).toLowerCase()

    return (
        <Dialogo
            icone={<AlertIcon />}
            titulo={`Cancelar a reserva de ${reserva.nomeCliente}?`}
            texto={`${reserva.nomeQuadra} · ${data} · ${reserva.horaInicio}. O horário voltará a ficar livre para outras reservas.`}
            rotulo={enviando ? 'Cancelando...' : 'Cancelar reserva'}
            rotuloSecundario="Manter reserva"
            perigo
            enviando={enviando}
            erro={erro}
            onConfirmar={onConfirmar}
            onFechar={onManter}
        />
    )
}
