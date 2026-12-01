import { descreverDataCompleta } from '../utils/datas'
import { CalendarIcon, ClockIcon, CourtIcon } from './icons'

export default function DadosHorario({ quadra, data, horaInicio, horaFim }) {
    return (
        <>
            <p className="escolhido__linha">
                <CourtIcon />
                {quadra}
            </p>
            <p className="escolhido__linha">
                <CalendarIcon />
                {descreverDataCompleta(data)}
            </p>
            <p className="escolhido__linha">
                <ClockIcon />
                {horaInicio} – {horaFim}
            </p>
        </>
    )
}
