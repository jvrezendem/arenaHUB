import { Link, useSearchParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import ItemReserva from '../../components/ItemReserva'
import { ArrowLeftIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import '../../styles/creditos.css'
import '../../styles/reservas.css'

const ABAS = [
    { historico: false, rotulo: 'Ativas', destino: '/reservas' },
    { historico: true, rotulo: 'Histórico', destino: '/reservas?aba=historico' },
]

export default function Reservas() {
    const [parametros] = useSearchParams()
    const historico = parametros.get('aba') === 'historico'
    const { dados: reservas, erro, carregando } = useApiGet(endpoints.reservas(historico))

    return (
        <main className="reservas">
            <Link to="/" className="reservas__voltar">
                <ArrowLeftIcon />
                Início
            </Link>

            <header className="reservas__cabecalho">
                <div>
                    <h1 className="reservas__titulo">Reservas</h1>
                    {!historico && reservas && (
                        <p className="reservas__total">
                            {reservas.length} {reservas.length === 1 ? 'ativa' : 'ativas'}
                        </p>
                    )}
                </div>
                <Link to="/quadras" className="reservas__nova">Nova reserva</Link>
            </header>

            <nav className="abas" aria-label="Situação das reservas">
                {ABAS.map((aba) => (
                    <Link
                        key={aba.rotulo}
                        to={aba.destino}
                        replace
                        className={aba.historico === historico ? 'abas__aba abas__aba--ativa' : 'abas__aba'}
                        aria-current={aba.historico === historico ? 'page' : undefined}
                    >
                        {aba.rotulo}
                    </Link>
                ))}
            </nav>

            {carregando && <p className="reservas__estado">Carregando...</p>}
            {erro && (
                <p className="reservas__estado reservas__estado--erro" role="alert">
                    Não foi possível carregar as reservas. Tente novamente.
                </p>
            )}

            {reservas?.length === 0 && !historico && (
                <p className="reservas__estado">
                    Nenhuma reserva ativa. Acesse <Link to="/quadras" className="reservas__link">Quadras</Link> para
                    fazer uma reserva.
                </p>
            )}
            {reservas?.length === 0 && historico && (
                <p className="reservas__estado">Nenhuma reserva no histórico.</p>
            )}

            {reservas?.length > 0 && (
                <div className="reservas__quadro">
                    <div className="reservas__colunas" aria-hidden="true">
                        <span />
                        <span>Cliente ou aluno</span>
                        <span>Quadra</span>
                        <span>Data</span>
                        <span>Horário</span>
                        <span>Situação</span>
                    </div>
                    <ul className="reservas__lista">
                        {reservas.map((reserva) => (
                            <ItemReserva key={reserva.idReserva} reserva={reserva} />
                        ))}
                    </ul>
                </div>
            )}
        </main>
    )
}
