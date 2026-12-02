import { Link } from 'react-router-dom'
import { abreviarDiaDaSemana, abreviarHora, descreverDataCurta, obterDiaDoMes } from '../utils/datas'
import Avatar from './Avatar'
import EtiquetaReserva from './EtiquetaReserva'
import { ChevronRightIcon } from './icons'

export default function ItemReserva({ reserva }) {
    const ativa = reserva.etiqueta === 'ATIVA'

    return (
        <li>
            <Link to={`/reservas/${reserva.idReserva}`} className="reserva">
                <span className={ativa ? 'reserva__dia' : 'reserva__dia reserva__dia--historico'}>
                    <span className="reserva__semana">{abreviarDiaDaSemana(reserva.data)}</span>
                    <strong className="reserva__numero">{obterDiaDoMes(reserva.data)}</strong>
                </span>
                <span className="reserva__avatar">
                    <Avatar nome={reserva.nomeCliente} />
                </span>
                <span className="reserva__cliente">{reserva.nomeCliente}</span>
                <span className="reserva__resumo">
                    {reserva.nomeQuadra} · {abreviarHora(reserva.horaInicio)}
                </span>
                <span className="reserva__coluna reserva__coluna--quadra">{reserva.nomeQuadra}</span>
                <span className="reserva__coluna reserva__coluna--data">{descreverDataCurta(reserva.data)}</span>
                <span className="reserva__coluna reserva__coluna--horario">
                    {reserva.horaInicio} – {reserva.horaFim}
                </span>
                <span className="reserva__situacao">
                    <EtiquetaReserva etiqueta={reserva.etiqueta} />
                </span>
                <span className="reserva__seta">
                    <ChevronRightIcon />
                </span>
            </Link>
        </li>
    )
}
