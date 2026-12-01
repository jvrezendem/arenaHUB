import EtiquetaReserva from './EtiquetaReserva'

export default function ReservasDeHoje({ reservas }) {
    return (
        <section className="hoje">
            <header className="hoje__cabecalho">
                <h2 className="hoje__titulo">Reservas de hoje</h2>
                {reservas && <span className="hoje__total">{reservas.length} hoje</span>}
            </header>

            {reservas?.length === 0 && <p className="hoje__vazio">Nenhuma reserva para hoje.</p>}

            <ul>
                {reservas?.map((reserva) => (
                    <li key={reserva.idReserva} className="hoje__item">
                        <span className="hoje__hora">{reserva.horaInicio}</span>
                        <span className="hoje__cliente">{reserva.nomeCliente}</span>
                        <span className="hoje__quadra">{reserva.nomeQuadra}</span>
                        <span className="hoje__situacao">
                            <EtiquetaReserva etiqueta={reserva.etiqueta} />
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    )
}
