import { SALDO_MAXIMO } from '../utils/creditos'

export default function SaldoIndicador({ saldo }) {
    return (
        <span className="saldo" aria-hidden="true">
            {Array.from({ length: SALDO_MAXIMO }, (_, posicao) => (
                <span
                    key={posicao}
                    className={posicao < saldo ? 'saldo__ponto saldo__ponto--cheio' : 'saldo__ponto'}
                />
            ))}
        </span>
    )
}
