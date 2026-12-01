import { SALDO_MAXIMO } from '../utils/creditos'
import Avatar from './Avatar'
import HistoricoCreditos from './HistoricoCreditos'
import SaldoIndicador from './SaldoIndicador'

export default function DetalheCreditos({ aluno }) {
    const primeiroNome = aluno.nome.trim().split(/\s+/)[0]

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

                {/* As ações destes botões pertencem ao RF-013 e ao RF-014; aqui só o estado deles */}
                <div className="detalhe__acoes">
                    <button type="button" className="detalhe__botao detalhe__botao--liberar" disabled={!aluno.podeLiberar}>
                        Liberar crédito
                    </button>
                    <button type="button" className="detalhe__botao detalhe__botao--baixa" disabled={!aluno.podeDarBaixa}>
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
