const ROTULOS = {
    atual: 'Atual',
    ocupado: 'Ocupado',
    escolhido: 'Livre',
    livre: 'Livre',
}

function classificar(horario, horaAtual, horaEscolhida) {
    if (horario.horaInicio === horaAtual) return 'atual'
    if (horario.situacao === 'OCUPADO') return 'ocupado'
    if (horario.horaInicio === horaEscolhida) return 'escolhido'

    return 'livre'
}

export default function GradeHorariosQuadra({ horarios, horaAtual, horaEscolhida, onEscolher, onAtual, onOcupado }) {
    const acoes = { atual: onAtual, ocupado: onOcupado, escolhido: onEscolher, livre: onEscolher }

    return (
        <ul className="horarios">
            {horarios.map((horario) => {
                const estado = classificar(horario, horaAtual, horaEscolhida)
                const indisponivel = (estado === 'livre' || estado === 'escolhido') && !horario.reservavel

                return (
                    <li key={horario.horaInicio}>
                        <button
                            type="button"
                            className={`horarios__item horarios__item--${estado}`}
                            disabled={indisponivel}
                            aria-pressed={estado === 'escolhido'}
                            aria-label={`${horario.horaInicio}: ${ROTULOS[estado]}`}
                            onClick={() => acoes[estado](horario)}
                        >
                            <strong>{horario.horaInicio}</strong>
                            <span>{ROTULOS[estado]}</span>
                        </button>
                    </li>
                )
            })}
        </ul>
    )
}
