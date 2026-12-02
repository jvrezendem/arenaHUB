import { MOTIVOS_LIBERACAO } from '../utils/creditos'
import { AlertIcon } from './icons'

export default function MotivosLiberacao({ selecionado, erro, onSelecionar }) {
    return (
        <fieldset
            className={erro ? 'motivos motivos--erro' : 'motivos'}
            aria-describedby={erro ? 'motivos-erro' : undefined}
        >
            <legend className="motivos__titulo">Motivo do crédito</legend>

            {erro && (
                <p id="motivos-erro" className="motivos__erro" role="alert">
                    <AlertIcon />
                    {erro}
                </p>
            )}

            {MOTIVOS_LIBERACAO.map((motivo) => (
                <label
                    key={motivo.valor}
                    className={
                        motivo.valor === selecionado ? 'motivos__opcao motivos__opcao--ativa' : 'motivos__opcao'
                    }
                >
                    <input
                        type="radio"
                        name="motivo"
                        value={motivo.valor}
                        checked={motivo.valor === selecionado}
                        onChange={() => onSelecionar(motivo.valor)}
                    />
                    {motivo.rotulo}
                </label>
            ))}
        </fieldset>
    )
}
