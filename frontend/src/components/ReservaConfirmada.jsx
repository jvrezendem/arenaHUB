import { Link } from 'react-router-dom'
import DadosHorario from './DadosHorario'
import EtiquetaReserva from './EtiquetaReserva'
import { CheckIcon } from './icons'
import '../styles/acaoCredito.css'
import '../styles/quadras.css'

export default function ReservaConfirmada({ reserva }) {
    return (
        <main className="acao acao--sucesso">
            <span className="sucesso__icone">
                <CheckIcon />
            </span>
            <h1 className="sucesso__titulo">Reserva confirmada</h1>
            <p className="sucesso__texto">
                A {reserva.nomeQuadra} está reservada para {reserva.nomeCliente}. Avise o cliente pelo WhatsApp,
                como de costume.
            </p>

            <section className="escolhido escolhido--resumo">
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
            </section>

            <div className="acao__botoes">
                <Link to="/reservas" replace className="acao__botao acao__botao--primario">
                    Ver minhas reservas
                </Link>
                <Link to="/" replace className="acao__botao acao__botao--secundario">
                    Voltar ao início
                </Link>
            </div>
        </main>
    )
}
