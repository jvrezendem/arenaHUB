import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import BotoesConfirmacao from '../../components/BotoesConfirmacao'
import Field from '../../components/Field'
import MovimentacaoRegistrada from '../../components/MovimentacaoRegistrada'
import ResumoSaldo from '../../components/ResumoSaldo'
import TelaAcaoCredito from '../../components/TelaAcaoCredito'
import { InfoIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { useRegistrarMovimentacao } from '../../hooks/useRegistrarMovimentacao'
import { obterPrimeiroNome } from '../../utils/creditos'

export default function DarBaixa() {
    const { idAluno } = useParams()
    const navigate = useNavigate()
    const { dados: aluno, erro: erroCarga, carregando } = useApiGet(endpoints.creditosAluno(idAluno))
    const { movimentacao, erro, enviando, registrar } = useRegistrarMovimentacao(
        endpoints.darBaixa(idAluno),
        'Não foi possível registrar a baixa. Tente novamente.'
    )

    const [reposicao, setReposicao] = useState('')
    const [erroReposicao, setErroReposicao] = useState('')

    const telaDoAluno = `/creditos/${idAluno}`

    function atualizarReposicao(event) {
        setReposicao(event.target.value)
        setErroReposicao('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!reposicao.trim()) {
            setErroReposicao('Descreva a reposição combinada com o aluno.')
            return
        }

        registrar({ observacao: reposicao.trim() })
    }

    if (movimentacao) {
        return (
            <MovimentacaoRegistrada
                titulo="Baixa registrada"
                mensagem={`O crédito de ${obterPrimeiroNome(aluno.nome)} foi usado na reposição de ${movimentacao.observacao}.`}
                idAluno={idAluno}
                nome={aluno.nome}
                movimentacao={movimentacao}
            />
        )
    }

    if (aluno && !aluno.podeDarBaixa) return <Navigate to={telaDoAluno} replace />

    return (
        <TelaAcaoCredito
            titulo="Dar baixa em crédito"
            voltarPara={telaDoAluno}
            aluno={aluno}
            carregando={carregando}
            erro={erroCarga}
        >
            {aluno && (
                <form className="acao__form" onSubmit={handleSubmit} noValidate>
                    <Field
                        id="reposicao"
                        label="Reposição combinada"
                        placeholder="Ex.: quinta, 12 nov, às 19h"
                        maxLength={255}
                        value={reposicao}
                        onChange={atualizarReposicao}
                        error={erroReposicao}
                    />

                    <div className="acao__aviso">
                        <InfoIcon />
                        <p>A reposição é combinada diretamente com o aluno. Aqui você só registra o uso do crédito.</p>
                    </div>

                    <ResumoSaldo
                        acao="Esta ação usa 1 crédito."
                        nome={aluno.nome}
                        saldoAtual={aluno.saldoCreditos}
                        novoSaldo={aluno.saldoCreditos - 1}
                    />

                    <BotoesConfirmacao
                        rotulo="Confirmar baixa"
                        erro={erro}
                        enviando={enviando}
                        onCancelar={() => navigate(telaDoAluno)}
                    />
                </form>
            )}
        </TelaAcaoCredito>
    )
}
