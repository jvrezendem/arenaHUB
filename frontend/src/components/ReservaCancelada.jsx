import { Link } from 'react-router-dom'
import { descreverDataComPreposicao, obterAmanha } from '../utils/datas'
import DadosHorario from './DadosHorario'
import EtiquetaReserva from './EtiquetaReserva'
import { CheckIcon } from './icons'
import '../styles/acaoCredito.css'
import '../styles/quadras.css'

export default function ReservaCancelada({ reserva }) {
    return (
        <main className="acao acao--sucesso">
            <span className="sucesso__icone">
                <CheckIcon />
            </span>
            <h1 className="sucesso__titulo">Reserva cancelada</h1>
            <p className="sucesso__texto">
                O horário da {reserva.nomeQuadra} {descreverDataComPreposicao(reserva.data)}, às{' '}
                {reserva.horaInicio}, está livre de novo. Avise {reserva.nomeCliente} pelo WhatsApp.
            </p>

            <section className="escolhido escolhido--resumo">
                <header className="escolhido__cabecalho">
                    <h2 className="escolhido__cliente">{reserva.nomeCliente}</h2>
                    <EtiquetaReserva etiqueta="CANCELADA" />
                </header>
                <DadosHorario
                    quadra={reserva.nomeQuadra}
                    data={reserva.data}
                    horaInicio={reserva.horaInicio}
                    horaFim={reserva.horaFim}
                />
            </section>

            <div className="acao__botoes">
                <Link to={`/quadras?data=${obterAmanha()}`} replace className="acao__botao acao__botao--primario">
                    Ver horários de amanhã
                </Link>
                <Link to="/reservas?aba=historico" replace className="acao__botao acao__botao--secundario">
                    Ver histórico de reservas
                </Link>
            </div>
        </main>
    )
}
