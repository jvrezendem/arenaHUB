import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { api, endpoints } from '../../api/client'
import Avatar from '../../components/Avatar'
import CreditoLiberado from '../../components/CreditoLiberado'
import Field from '../../components/Field'
import MotivosLiberacao from '../../components/MotivosLiberacao'
import SaldoIndicador from '../../components/SaldoIndicador'
import { ArrowLeftIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { MOTIVO_COM_OBSERVACAO, SALDO_MAXIMO, obterPrimeiroNome } from '../../utils/creditos'
import '../../styles/auth.css'
import '../../styles/creditos.css'
import '../../styles/liberacao.css'

export default function LiberarCredito() {
    const { idAluno } = useParams()
    const navigate = useNavigate()
    const { dados: aluno, erro: erroCarga, carregando } = useApiGet(endpoints.creditosAluno(idAluno))

    const [motivo, setMotivo] = useState('')
    const [observacao, setObservacao] = useState('')
    const [erroMotivo, setErroMotivo] = useState('')
    const [erroGeral, setErroGeral] = useState('')
    const [enviando, setEnviando] = useState(false)
    const [liberacao, setLiberacao] = useState(null)

    const telaDoAluno = `/creditos/${idAluno}`

    function selecionarMotivo(valor) {
        setMotivo(valor)
        setErroMotivo('')
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setErroGeral('')

        if (!motivo) {
            setErroMotivo('Escolha um motivo para liberar o crédito.')
            return
        }

        setEnviando(true)
        try {
            const resposta = await api.post(endpoints.liberarCredito(idAluno), {
                motivo,
                observacao: motivo === MOTIVO_COM_OBSERVACAO ? observacao : null,
            })
            setLiberacao(resposta.data)
        } catch (error) {
            setErroGeral(
                error.response?.status === 409
                    ? error.response.data.msg
                    : 'Não foi possível liberar o crédito. Tente novamente.'
            )
        } finally {
            setEnviando(false)
        }
    }

    if (liberacao) return <CreditoLiberado idAluno={idAluno} nome={aluno.nome} liberacao={liberacao} />
    if (aluno && !aluno.podeLiberar) return <Navigate to={telaDoAluno} replace />

    return (
        <main className="acao">
            <header className="acao__barra">
                <Link to={telaDoAluno} aria-label="Voltar para os créditos do aluno">
                    <ArrowLeftIcon />
                </Link>
                <h1 className="acao__titulo">Liberar crédito</h1>
            </header>

            {carregando && <p className="creditos__estado">Carregando...</p>}
            {erroCarga && (
                <p className="creditos__estado creditos__estado--erro" role="alert">
                    Não foi possível carregar os créditos do aluno. Tente novamente.
                </p>
            )}

            {aluno && (
                <form className="acao__form" onSubmit={handleSubmit} noValidate>
                    <div className="acao__aluno">
                        <Avatar nome={aluno.nome} />
                        <div>
                            <p className="acao__nome">{aluno.nome}</p>
                            <p className="acao__saldo">
                                Saldo atual: {aluno.saldoCreditos} de {SALDO_MAXIMO}
                            </p>
                        </div>
                    </div>

                    <MotivosLiberacao selecionado={motivo} erro={erroMotivo} onSelecionar={selecionarMotivo} />

                    {motivo === MOTIVO_COM_OBSERVACAO && (
                        <Field
                            id="observacao"
                            label="Observação (opcional)"
                            maxLength={255}
                            value={observacao}
                            onChange={(e) => setObservacao(e.target.value)}
                        />
                    )}

                    <div className="acao__resumo">
                        <p>
                            Esta ação libera 1 crédito.
                            <br />
                            {obterPrimeiroNome(aluno.nome)} passa de {aluno.saldoCreditos} para{' '}
                            {aluno.saldoCreditos + 1} de {SALDO_MAXIMO}.
                        </p>
                        <SaldoIndicador saldo={aluno.saldoCreditos + 1} />
                    </div>

                    {erroGeral && (
                        <p className="creditos__estado creditos__estado--erro" role="alert">{erroGeral}</p>
                    )}

                    <div className="acao__botoes">
                        <button type="submit" className="acao__botao acao__botao--primario" disabled={enviando}>
                            {enviando ? 'Confirmando...' : 'Confirmar'}
                        </button>
                        <button
                            type="button"
                            className="acao__botao acao__botao--secundario"
                            onClick={() => navigate(telaDoAluno)}
                            disabled={enviando}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            )}
        </main>
    )
}
