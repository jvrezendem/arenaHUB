import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import DialogoHorarioOcupado from '../../components/DialogoHorarioOcupado'
import GradeDisponibilidade from '../../components/GradeDisponibilidade'
import NavegadorData from '../../components/NavegadorData'
import { useDisponibilidade } from '../../hooks/useDisponibilidade'
import { obterDataQuadrasSalva, salvarDataQuadras } from '../../utils/estadoQuadras'
import '../../styles/quadras.css'

export default function Quadras() {
    const navigate = useNavigate()
    const [parametros, setParametros] = useSearchParams()
    const [forcarHoje, setForcarHoje] = useState(false)
    const dataDaUrl = parametros.get('data')
    const dataEscolhida = dataDaUrl || (!forcarHoje && obterDataQuadrasSalva()) || undefined
    const { dados, erro, carregando } = useDisponibilidade(dataEscolhida)
    const [mostrarOcupado, setMostrarOcupado] = useState(false)

    useEffect(() => {
        if (dataDaUrl && dados?.hoje) salvarDataQuadras(dataDaUrl, dados.hoje)
    }, [dataDaUrl, dados?.hoje])

    function mudarData(data) {
        setForcarHoje(false)
        salvarDataQuadras(data, dados?.hoje)
        setParametros(data === dados.hoje ? {} : { data }, { replace: true })
    }

    function voltarParaHoje(event) {
        event.preventDefault()
        salvarDataQuadras(null)
        setForcarHoje(true)
        setParametros({}, { replace: true })
    }

    function abrirNovaReserva(quadra, horario) {
        const reserva = new URLSearchParams({
            quadra: quadra.idQuadra,
            data: dados.data,
            hora: horario.horaInicio,
        })
        navigate(`/reservas/nova?${reserva}`)
    }

    return (
        <main className="quadras" aria-busy={carregando}>
            <h1 className="quadras__titulo">Quadras</h1>

            <NavegadorData data={dados?.data} hoje={dados?.hoje} onMudar={mudarData} />

            <div className="legenda">
                <span className="legenda__item">Livre</span>
                <span className="legenda__item legenda__item--ocupado">Ocupado</span>
            </div>
            <p className="quadras__dica">Clique em um horário livre para reservar.</p>

            {carregando && (
                <div className="quadras__carregando" role="status" aria-live="polite">
                    <span className="quadras__indicador" aria-hidden="true" />
                    <span>Carregando disponibilidade...</span>
                </div>
            )}
            {erro && (
                <p className="quadras__estado quadras__estado--erro" role="alert">
                    Não foi possível carregar os horários. <Link to="/quadras" replace onClick={voltarParaHoje}>Ver hoje</Link>
                </p>
            )}
            {dados && dados.quadras.length === 0 && <p className="quadras__estado">Nenhuma quadra ativa.</p>}
            {dados && dados.quadras.length > 0 && (
                <div className="quadras__grade">
                    <GradeDisponibilidade
                        quadras={dados.quadras}
                        onEscolherLivre={abrirNovaReserva}
                        onEscolherOcupado={() => setMostrarOcupado(true)}
                    />
                </div>
            )}

            {mostrarOcupado && <DialogoHorarioOcupado onFechar={() => setMostrarOcupado(false)} />}
        </main>
    )
}
