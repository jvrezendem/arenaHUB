import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import DialogoHorarioOcupado from '../../components/DialogoHorarioOcupado'
import GradeDisponibilidade from '../../components/GradeDisponibilidade'
import NavegadorData from '../../components/NavegadorData'
import { ArrowLeftIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import '../../styles/quadras.css'

export default function Quadras() {
    const navigate = useNavigate()
    const [parametros, setParametros] = useSearchParams()
    const dataEscolhida = parametros.get('data')
    const { dados, erro, carregando } = useApiGet(endpoints.disponibilidade(dataEscolhida))
    const [mostrarOcupado, setMostrarOcupado] = useState(false)

    function mudarData(data) {
        setParametros(data === dados.hoje ? {} : { data }, { replace: true })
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
        <main className="quadras">
            <Link to="/" className="quadras__voltar">
                <ArrowLeftIcon />
                Início
            </Link>
            <h1 className="quadras__titulo">Quadras</h1>

            <NavegadorData data={dados?.data} hoje={dados?.hoje} onMudar={mudarData} />

            <div className="legenda">
                <span className="legenda__item">Livre</span>
                <span className="legenda__item legenda__item--ocupado">Ocupado</span>
            </div>
            <p className="quadras__dica">Clique em um horário livre para reservar.</p>

            {carregando && <p className="quadras__estado">Carregando...</p>}
            {erro && (
                <p className="quadras__estado quadras__estado--erro" role="alert">
                    Não foi possível carregar os horários. <Link to="/quadras" replace>Ver hoje</Link>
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
