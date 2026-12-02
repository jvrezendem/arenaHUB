import { useNavigate } from 'react-router-dom'
import { SALDO_MAXIMO, obterPrimeiroNome } from '../utils/creditos'
import Avatar from './Avatar'
import HistoricoCreditos from './HistoricoCreditos'
import SaldoIndicador from './SaldoIndicador'

export default function DetalheCreditos({ aluno }) {
    const navigate = useNavigate()
    const primeiroNome = obterPrimeiroNome(aluno.nome)

    return (
        <div className="detalhe">
            <header className="detalhe__cabecalho">
                <Avatar nome={aluno.nome} />
                <h2 className="detalhe__nome">{aluno.nome}</h2>
            </header>

            <div className="detalhe__cartao">
                <div className="detalhe__saldo">
                    <div>
                        <span className="detalhe__rotulo">Saldo de créditos</span>
                        <p className="detalhe__valor">
                            <strong className="detalhe__numero">{aluno.saldoCreditos}</strong> de {SALDO_MAXIMO}
                        </p>
                    </div>
                    <SaldoIndicador saldo={aluno.saldoCreditos} />
                </div>

                <div className="detalhe__acoes">
                    <button
                        type="button"
                        className="detalhe__botao detalhe__botao--liberar"
                        disabled={!aluno.podeLiberar}
                        onClick={() => navigate(`/creditos/${aluno.idCliente}/liberar`)}
                    >
                        Liberar crédito
                    </button>
                    <button
                        type="button"
                        className="detalhe__botao detalhe__botao--baixa"
                        disabled={!aluno.podeDarBaixa}
                        onClick={() => navigate(`/creditos/${aluno.idCliente}/baixa`)}
                    >
                        Dar baixa
                    </button>
                </div>

                {!aluno.podeLiberar && (
                    <p className="detalhe__mensagem">
                        {primeiroNome} já tem {SALDO_MAXIMO} de {SALDO_MAXIMO} créditos.
                    </p>
                )}
                {!aluno.podeDarBaixa && (
                    <p className="detalhe__mensagem">{primeiroNome} não tem créditos para dar baixa.</p>
                )}
            </div>

            <HistoricoCreditos movimentacoes={aluno.historico} />
        </div>
    )
}
