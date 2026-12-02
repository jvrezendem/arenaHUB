function CelulaHorario({ quadra, horario, onEscolherLivre, onEscolherOcupado }) {
    if (!horario) return <span className="grade__vazio">—</span>

    const ocupado = horario.situacao === 'OCUPADO'

    return (
        <button
            type="button"
            className={ocupado ? 'grade__horario grade__horario--ocupado' : 'grade__horario'}
            disabled={!ocupado && !horario.reservavel}
            aria-label={`${quadra.nome}, ${horario.horaInicio}: ${ocupado ? 'Ocupado' : 'Livre'}`}
            onClick={() => (ocupado ? onEscolherOcupado() : onEscolherLivre(quadra, horario))}
        >
            {ocupado ? 'Ocupado' : 'Livre'}
        </button>
    )
}

export default function GradeDisponibilidade({ quadras, onEscolherLivre, onEscolherOcupado }) {
    const inicios = [...new Set(quadras.flatMap((quadra) => quadra.horarios.map((h) => h.horaInicio)))].sort()
    const horariosPorQuadra = new Map(quadras.map((quadra) => [
        quadra.idQuadra,
        new Map(quadra.horarios.map((horario) => [horario.horaInicio, horario])),
    ]))

    return (
        <table className="grade">
            <thead>
                <tr>
                    <th className="grade__canto" />
                    {quadras.map((quadra) => (
                        <th key={quadra.idQuadra} scope="col" className="grade__quadra">{quadra.nome}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {inicios.map((inicio) => (
                    <tr key={inicio}>
                        <th scope="row" className="grade__hora">{inicio}</th>
                        {quadras.map((quadra) => (
                            <td key={quadra.idQuadra} className="grade__celula">
                                <CelulaHorario
                                    quadra={quadra}
                                    horario={horariosPorQuadra.get(quadra.idQuadra).get(inicio)}
                                    onEscolherLivre={onEscolherLivre}
                                    onEscolherOcupado={onEscolherOcupado}
                                />
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
