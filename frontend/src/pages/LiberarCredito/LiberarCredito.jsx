import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import BotoesConfirmacao from '../../components/BotoesConfirmacao'
import Field from '../../components/Field'
import MotivosLiberacao from '../../components/MotivosLiberacao'
import MovimentacaoRegistrada from '../../components/MovimentacaoRegistrada'
import ResumoSaldo from '../../components/ResumoSaldo'
import TelaAcaoCredito from '../../components/TelaAcaoCredito'
import { useApiGet } from '../../hooks/useApiGet'
import { useRegistrarMovimentacao } from '../../hooks/useRegistrarMovimentacao'
import { MOTIVO_COM_OBSERVACAO, SALDO_MAXIMO } from '../../utils/creditos'

export default function LiberarCredito() {
    const { idAluno } = useParams()
    const navigate = useNavigate()
    const { dados: aluno, erro: erroCarga, carregando } = useApiGet(endpoints.creditosAluno(idAluno))
    const { movimentacao, erro, enviando, registrar } = useRegistrarMovimentacao(
        endpoints.liberarCredito(idAluno),
        'Não foi possível liberar o crédito. Tente novamente.'
    )

    const [motivo, setMotivo] = useState('')
    const [observacao, setObservacao] = useState('')
    const [erroMotivo, setErroMotivo] = useState('')

    const telaDoAluno = `/creditos/${idAluno}`

    function selecionarMotivo(valor) {
        setMotivo(valor)
        setErroMotivo('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!motivo) {
            setErroMotivo('Escolha um motivo para liberar o crédito.')
            return
        }

        registrar({
            motivo,
            observacao: motivo === MOTIVO_COM_OBSERVACAO ? observacao : null,
        })
    }

    if (movimentacao) {
        return (
            <MovimentacaoRegistrada
                titulo="Crédito liberado"
                mensagem={`${aluno.nome} agora tem ${movimentacao.saldoDepois} de ${SALDO_MAXIMO} créditos. Combine a reposição pelo WhatsApp.`}
                idAluno={idAluno}
                nome={aluno.nome}
                movimentacao={movimentacao}
            />
        )
    }

    if (aluno && !aluno.podeLiberar) return <Navigate to={telaDoAluno} replace />

    return (
        <TelaAcaoCredito
            titulo="Liberar crédito"
            voltarPara={telaDoAluno}
            aluno={aluno}
            carregando={carregando}
            erro={erroCarga}
        >
            {aluno && (
                <form className="acao__form" onSubmit={handleSubmit} noValidate>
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

                    <ResumoSaldo
                        acao="Esta ação libera 1 crédito."
                        nome={aluno.nome}
                        saldoAtual={aluno.saldoCreditos}
                        novoSaldo={aluno.saldoCreditos + 1}
                    />

                    <BotoesConfirmacao
                        rotulo="Confirmar"
                        erro={erro}
                        enviando={enviando}
                        onCancelar={() => navigate(telaDoAluno)}
                    />
                </form>
            )}
        </TelaAcaoCredito>
    )
}
