import { Link, useOutletContext } from 'react-router-dom'
import { endpoints } from '../../api/client'
import AtalhoInicio from '../../components/AtalhoInicio'
import ReservasDeHoje from '../../components/ReservasDeHoje'
import { CalendarIcon, CourtIcon, CreditIcon, SunIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { descreverDataCompleta } from '../../utils/datas'
import '../../styles/inicio.css'

function contar(total, singular, plural) {
    return `${total} ${total === 1 ? singular : plural}`
}

export default function Inicio() {
    const { nomeGestor } = useOutletContext()
    const grade = useApiGet(endpoints.disponibilidade())
    const reservas = useApiGet(endpoints.reservas(false))
    const alunos = useApiGet(endpoints.alunosCreditos)

    const hoje = grade.dados?.hoje
    const livres = grade.dados?.quadras.flatMap((quadra) => quadra.horarios).filter((h) => h.reservavel).length
    const ativas = reservas.dados?.length
    const comSaldo = alunos.dados?.filter((aluno) => aluno.saldoCreditos > 0).length
    const deHoje = hoje ? reservas.dados?.filter((reserva) => reserva.data === hoje) : undefined
    const carregado = livres !== undefined && ativas !== undefined

    return (
        <main className="inicio">
            <section className="inicio__banner">
                <p className="inicio__data">{hoje && descreverDataCompleta(hoje)}</p>
                <h1 className="inicio__saudacao">{nomeGestor ? `Olá, ${nomeGestor}` : 'Olá'}</h1>
                {carregado && (
                    <p className="inicio__resumo">
                        {contar(livres, 'horário livre', 'horários livres')} hoje ·{' '}
                        {contar(ativas, 'reserva ativa', 'reservas ativas')}
                    </p>
                )}
            </section>

            <Link to="/quadras" className="inicio__nova">Nova reserva</Link>

            {(grade.erro || reservas.erro || alunos.erro) && (
                <p className="inicio__erro" role="alert">
                    Não foi possível carregar todos os dados. Tente novamente.
                </p>
            )}

            <div className="inicio__atalhos">
                <AtalhoInicio
                    destino="/quadras"
                    tom="quadras"
                    icone={<CourtIcon />}
                    titulo="Quadras"
                    resumo="Horários livres"
                    valor={livres}
                    legenda={livres === 1 ? 'horário livre hoje' : 'horários livres hoje'}
                />
                <AtalhoInicio
                    destino="/reservas"
                    tom="reservas"
                    icone={<CalendarIcon />}
                    titulo="Reservas"
                    resumo={ativas === undefined ? '' : contar(ativas, 'ativa', 'ativas')}
                    valor={ativas}
                    legenda={ativas === 1 ? 'reserva ativa' : 'reservas ativas'}
                />
                <AtalhoInicio
                    destino="/creditos"
                    tom="creditos"
                    icone={<CreditIcon />}
                    titulo="Créditos"
                    resumo={comSaldo === undefined ? '' : `${comSaldo} com saldo`}
                    valor={comSaldo}
                    legenda={comSaldo === 1 ? 'aluno com crédito' : 'alunos com crédito'}
                />
            </div>

            <div className="inicio__hoje">
                <ReservasDeHoje reservas={deHoje} />
            </div>

            <aside className="inicio__aviso">
                <SunIcon />
                <p className="inicio__aviso-curto">Aulas e pagamentos chegam na próxima versão.</p>
                <div className="inicio__aviso-longo">
                    <h2>Em breve</h2>
                    <p>Aulas, turmas e pagamentos chegam na próxima versão do ArenaHub.</p>
                </div>
            </aside>
        </main>
    )
}
