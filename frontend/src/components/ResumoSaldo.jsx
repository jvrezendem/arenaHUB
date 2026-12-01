import { SALDO_MAXIMO, obterPrimeiroNome } from '../utils/creditos'
import SaldoIndicador from './SaldoIndicador'

export default function ResumoSaldo({ acao, nome, saldoAtual, novoSaldo }) {
    return (
        <div className="acao__resumo">
            <p>
                {acao}
                <br />
                {obterPrimeiroNome(nome)} passa de {saldoAtual} para {novoSaldo} de {SALDO_MAXIMO}.
            </p>
            <SaldoIndicador saldo={novoSaldo} />
        </div>
    )
}
