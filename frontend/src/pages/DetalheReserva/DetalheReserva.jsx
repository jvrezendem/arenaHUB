import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import DadosHorario from '../../components/DadosHorario'
import DialogoIndisponivel from '../../components/DialogoIndisponivel'
import EtiquetaReserva from '../../components/EtiquetaReserva'
import { ArrowLeftIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { descreverMomento } from '../../utils/datas'
import '../../styles/creditos.css'
import '../../styles/acaoCredito.css'
import '../../styles/quadras.css'
import '../../styles/reservas.css'

export default function DetalheReserva() {
    const { idReserva } = useParams()
    const { dados: reserva, erro, carregando } = useApiGet(endpoints.reservaById(idReserva))
    const [mostrarIndisponivel, setMostrarIndisponivel] = useState(false)

    const doHistorico = reserva && reserva.etiqueta !== 'ATIVA'
    const telaDeReservas = doHistorico ? '/reservas?aba=historico' : '/reservas'

    return (
        <main className="acao">
            <header className="acao__barra">
                <Link to={telaDeReservas} aria-label="Voltar para as reservas">
                    <ArrowLeftIcon />
                </Link>
                <h1 className="acao__titulo">Reserva</h1>
            </header>

            {carregando && <p className="creditos__estado">Carregando...</p>}
            {erro && (
                <p className="creditos__estado creditos__estado--erro" role="alert">
                    Não foi possível carregar a reserva. Tente novamente.
                </p>
            )}

            {reserva && (
                <section className="escolhido">
                    <header className="escolhido__cabecalho">
                        <h2 className="escolhido__cliente">{reserva.nomeCliente}</h2>
                        <EtiquetaReserva etiqueta={reserva.etiqueta} />
                    </header>
                    <DadosHorario
                        quadra={reserva.nomeQuadra}
                        data={reserva.data}
                        horaInicio={reserva.horaInicio}
                        horaFim={reserva.horaFim}
                    />
                    {reserva.criadaEm && (
                        <p className="escolhido__registro">
                            Registrada por {reserva.nomeGestor} · {descreverMomento(reserva.criadaEm)}
                        </p>
                    )}
                </section>
            )}

            {reserva?.etiqueta === 'ATIVA' && (
                <div className="acao__botoes">
                    <button
                        type="button"
                        className="acao__botao acao__botao--secundario"
                        onClick={() => setMostrarIndisponivel(true)}
                    >
                        Alterar reserva
                    </button>
                    <button
                        type="button"
                        className="acao__botao acao__botao--perigo"
                        onClick={() => setMostrarIndisponivel(true)}
                    >
                        Cancelar reserva
                    </button>
                </div>
            )}

            {mostrarIndisponivel && <DialogoIndisponivel onFechar={() => setMostrarIndisponivel(false)} />}
        </main>
    )
}
