import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import DadosHorario from '../../components/DadosHorario'
import DialogoCancelamento from '../../components/DialogoCancelamento'
import EtiquetaReserva from '../../components/EtiquetaReserva'
import ReservaCancelada from '../../components/ReservaCancelada'
import { ArrowLeftIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { useEnvio } from '../../hooks/useEnvio'
import { descreverMomento } from '../../utils/datas'
import '../../styles/creditos.css'
import '../../styles/acaoCredito.css'
import '../../styles/quadras.css'
import '../../styles/reservas.css'

export default function DetalheReserva() {
    const { idReserva } = useParams()
    const { dados: reserva, erro, carregando } = useApiGet(endpoints.reservaById(idReserva))
    const cancelamento = useEnvio(
        endpoints.cancelReserva(idReserva),
        'Não foi possível cancelar a reserva. Tente novamente.',
        [400],
        'put'
    )
    const [confirmando, setConfirmando] = useState(false)

    const doHistorico = reserva && reserva.etiqueta !== 'ATIVA'
    const telaDeReservas = doHistorico ? '/reservas?aba=historico' : '/reservas'

    function manterReserva() {
        cancelamento.limparErro()
        setConfirmando(false)
    }

    if (cancelamento.resultado) return <ReservaCancelada reserva={reserva} />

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
                    <Link
                        to={`/reservas/${reserva.idReserva}/alterar`}
                        className="acao__botao acao__botao--secundario"
                    >
                        Alterar reserva
                    </Link>
                    <button
                        type="button"
                        className="acao__botao acao__botao--perigo"
                        onClick={() => setConfirmando(true)}
                    >
                        Cancelar reserva
                    </button>
                </div>
            )}

            {confirmando && (
                <DialogoCancelamento
                    reserva={reserva}
                    enviando={cancelamento.enviando}
                    erro={cancelamento.erro}
                    onConfirmar={() => cancelamento.enviar()}
                    onManter={manterReserva}
                />
            )}
        </main>
    )
}
