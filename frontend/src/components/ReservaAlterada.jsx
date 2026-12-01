import { Link } from 'react-router-dom'
import DadosHorario from './DadosHorario'
import { CheckIcon } from './icons'
import '../styles/acaoCredito.css'
import '../styles/quadras.css'

function BlocoHorario({ titulo, reserva }) {
    return (
        <section className="escolhido escolhido--resumo" aria-label={titulo}>
            <h2 className="escolhido__titulo">{titulo}</h2>
            <DadosHorario
                quadra={reserva.nomeQuadra}
                data={reserva.data}
                horaInicio={reserva.horaInicio}
                horaFim={reserva.horaFim}
            />
        </section>
    )
}

export default function ReservaAlterada({ antes, agora }) {
    return (
        <main className="acao acao--sucesso">
            <span className="sucesso__icone">
                <CheckIcon />
            </span>
            <h1 className="sucesso__titulo">Reserva alterada</h1>

            <BlocoHorario titulo="Antes" reserva={antes} />
            <BlocoHorario titulo="Agora" reserva={agora} />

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
