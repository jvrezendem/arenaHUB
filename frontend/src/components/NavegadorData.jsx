import { descreverData, nomearDia, somarDias } from '../utils/datas'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'

export default function NavegadorData({ data, hoje, onMudar }) {
    const carregado = Boolean(data && hoje)

    return (
        <div className="navegador">
            <button
                type="button"
                className="navegador__seta"
                aria-label="Dia anterior"
                disabled={!carregado || data <= hoje}
                onClick={() => onMudar(somarDias(data, -1))}
            >
                <ChevronLeftIcon />
            </button>

            <div className="navegador__data" aria-live="polite">
                {carregado && (
                    <>
                        <strong className="navegador__dia">{nomearDia(data, hoje)}</strong>
                        <span className="navegador__descricao">{descreverData(data)}</span>
                    </>
                )}
            </div>

            <button
                type="button"
                className="navegador__seta"
                aria-label="Próximo dia"
                disabled={!carregado}
                onClick={() => onMudar(somarDias(data, 1))}
            >
                <ChevronRightIcon />
            </button>
        </div>
    )
}
