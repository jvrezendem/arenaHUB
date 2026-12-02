import { Link } from 'react-router-dom'
import { SALDO_MAXIMO } from '../utils/creditos'
import Avatar from './Avatar'
import SaldoIndicador from './SaldoIndicador'
import { ChevronRightIcon } from './icons'

export default function ListaAlunos({ alunos, idSelecionado }) {
    return (
        <ul className="alunos">
            {alunos.map((aluno) => (
                <li key={aluno.idCliente}>
                    <Link
                        to={`/creditos/${aluno.idCliente}`}
                        className={
                            aluno.idCliente === idSelecionado
                                ? 'alunos__item alunos__item--ativo'
                                : 'alunos__item'
                        }
                    >
                        <Avatar nome={aluno.nome} />
                        <span className="alunos__dados">
                            <span className="alunos__nome">{aluno.nome}</span>
                            <span className="alunos__saldo">
                                {aluno.saldoCreditos} de {SALDO_MAXIMO} créditos
                            </span>
                        </span>
                        <SaldoIndicador saldo={aluno.saldoCreditos} />
                        <ChevronRightIcon />
                    </Link>
                </li>
            ))}
        </ul>
    )
}
