import { Link } from 'react-router-dom'
import { SALDO_MAXIMO } from '../utils/creditos'
import Avatar from './Avatar'
import { ArrowLeftIcon } from './icons'
import '../styles/auth.css'
import '../styles/creditos.css'
import '../styles/acaoCredito.css'

export default function TelaAcaoCredito({ titulo, voltarPara, aluno, carregando, erro, children }) {
    return (
        <main className="acao">
            <header className="acao__barra">
                <Link to={voltarPara} aria-label="Voltar para os créditos do aluno">
                    <ArrowLeftIcon />
                </Link>
                <h1 className="acao__titulo">{titulo}</h1>
            </header>

            {carregando && <p className="creditos__estado">Carregando...</p>}
            {erro && (
                <p className="creditos__estado creditos__estado--erro" role="alert">
                    Não foi possível carregar os créditos do aluno. Tente novamente.
                </p>
            )}

            {aluno && (
                <>
                    <div className="acao__aluno">
                        <Avatar nome={aluno.nome} />
                        <div>
                            <p className="acao__nome">{aluno.nome}</p>
                            <p className="acao__saldo">
                                Saldo atual: {aluno.saldoCreditos} de {SALDO_MAXIMO}
                            </p>
                        </div>
                    </div>
                    {children}
                </>
            )}
        </main>
    )
}
