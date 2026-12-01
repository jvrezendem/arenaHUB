import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import { ArrowLeftIcon, CalendarIcon, ClockIcon, CourtIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { descreverDataCompleta } from '../../utils/datas'
import '../../styles/quadras.css'

export default function NovaReserva() {
    const [parametros] = useSearchParams()
    const data = parametros.get('data')
    const { dados, erro, carregando } = useApiGet(endpoints.disponibilidade(data))

    const quadra = dados?.quadras.find((q) => String(q.idQuadra) === parametros.get('quadra'))
    const horario = quadra?.horarios.find((h) => h.horaInicio === parametros.get('hora'))
    const telaDeQuadras = data ? `/quadras?data=${data}` : '/quadras'

    if (erro || (dados && !horario?.reservavel)) return <Navigate to={telaDeQuadras} replace />

    return (
        <main className="quadras quadras--reserva">
            <Link to={telaDeQuadras} className="quadras__voltar">
                <ArrowLeftIcon />
                Quadras
            </Link>
            <h1 className="quadras__titulo">Nova reserva</h1>

            {carregando && <p className="quadras__estado">Carregando...</p>}
            {horario && (
                <section className="escolhido">
                    <h2 className="escolhido__titulo">Horário escolhido</h2>
                    <p className="escolhido__linha">
                        <CourtIcon />
                        {quadra.nome}
                    </p>
                    <p className="escolhido__linha">
                        <CalendarIcon />
                        {descreverDataCompleta(dados.data)}
                    </p>
                    <p className="escolhido__linha">
                        <ClockIcon />
                        {horario.horaInicio} – {horario.horaFim}
                    </p>
                </section>
            )}
        </main>
    )
}
