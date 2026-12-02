import { Link } from 'react-router-dom'
import { SALDO_MAXIMO, obterPrimeiroNome } from '../utils/creditos'
import SaldoIndicador from './SaldoIndicador'
import { CheckIcon, ChevronRightIcon } from './icons'
import '../styles/creditos.css'
import '../styles/acaoCredito.css'

function SaldoComparado({ rotulo, saldo, destaque }) {
    return (
        <div className={destaque ? 'sucesso__saldo sucesso__saldo--atual' : 'sucesso__saldo'}>
            <span className="sucesso__rotulo">{rotulo}</span>
            <strong className="sucesso__valor">{saldo} de {SALDO_MAXIMO}</strong>
            <SaldoIndicador saldo={saldo} />
        </div>
    )
}

export default function MovimentacaoRegistrada({ titulo, mensagem, idAluno, nome, movimentacao }) {
    return (
        <main className="acao acao--sucesso">
            <span className="sucesso__icone">
                <CheckIcon />
            </span>
            <h1 className="sucesso__titulo">{titulo}</h1>
            <p className="sucesso__texto">{mensagem}</p>

            <div className="sucesso__comparacao">
                <SaldoComparado rotulo="Antes" saldo={movimentacao.saldoAntes} />
                <ChevronRightIcon />
                <SaldoComparado rotulo="Agora" saldo={movimentacao.saldoDepois} destaque />
            </div>

            <div className="acao__botoes">
                <Link to={`/creditos/${idAluno}`} replace className="acao__botao acao__botao--primario">
                    Ver créditos de {obterPrimeiroNome(nome)}
                </Link>
                <Link to="/" replace className="acao__botao acao__botao--secundario">
                    Voltar ao início
                </Link>
            </div>
        </main>
    )
}
