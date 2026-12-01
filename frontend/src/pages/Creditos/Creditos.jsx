import { Link, useParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import DetalheCreditos from '../../components/DetalheCreditos'
import ListaAlunos from '../../components/ListaAlunos'
import { ArrowLeftIcon, InfoIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import '../../styles/creditos.css'

export default function Creditos() {
    const { idAluno } = useParams()
    const lista = useApiGet(endpoints.alunosCreditos)
    const detalhe = useApiGet(idAluno ? endpoints.creditosAluno(idAluno) : null)

    return (
        <main className={idAluno ? 'creditos creditos--com-aluno' : 'creditos'}>
            <section className="creditos__lista">
                <Link to="/" className="creditos__voltar">
                    <ArrowLeftIcon />
                    Início
                </Link>

                <h1 className="creditos__titulo">Créditos</h1>
                <p className="creditos__subtitulo">Créditos de reposição dos alunos</p>

                <div className="creditos__aviso">
                    <InfoIcon />
                    <p>
                        Aluno que cancela a aula dentro do prazo ganha 1 crédito, até no máximo 2. A reposição é
                        combinada direto com você; aqui você só registra.
                    </p>
                </div>

                {lista.carregando && <p className="creditos__estado">Carregando...</p>}
                {lista.erro && (
                    <p className="creditos__estado creditos__estado--erro" role="alert">
                        Não foi possível carregar os alunos. Tente novamente.
                    </p>
                )}
                {lista.dados && <ListaAlunos alunos={lista.dados} idSelecionado={Number(idAluno)} />}
            </section>

            {idAluno && (
                <section className="creditos__aluno">
                    <Link to="/creditos" className="creditos__voltar creditos__voltar--aluno">
                        <ArrowLeftIcon />
                        Créditos
                    </Link>

                    {detalhe.carregando && <p className="creditos__estado">Carregando...</p>}
                    {detalhe.erro && (
                        <p className="creditos__estado creditos__estado--erro" role="alert">
                            Não foi possível carregar os créditos do aluno. Tente novamente.
                        </p>
                    )}
                    {detalhe.dados && <DetalheCreditos aluno={detalhe.dados} />}
                </section>
            )}
        </main>
    )
}
