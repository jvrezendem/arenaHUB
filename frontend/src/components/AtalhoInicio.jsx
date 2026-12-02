import { Link } from 'react-router-dom'

export default function AtalhoInicio({ destino, tom, icone, titulo, resumo, valor, legenda }) {
    return (
        <Link to={destino} className={`atalho atalho--${tom}`}>
            <span className="atalho__icone">{icone}</span>
            <span className="atalho__titulo">{titulo}</span>
            <span className="atalho__resumo">{resumo}</span>
            <span className="atalho__destaque">
                <strong className="atalho__valor">{valor ?? '–'}</strong>
                {legenda}
            </span>
        </Link>
    )
}
