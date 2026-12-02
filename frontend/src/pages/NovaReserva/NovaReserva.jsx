import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import BotoesConfirmacao from '../../components/BotoesConfirmacao'
import DadosHorario from '../../components/DadosHorario'
import DialogoHorarioOcupado from '../../components/DialogoHorarioOcupado'
import Field from '../../components/Field'
import ReservaConfirmada from '../../components/ReservaConfirmada'
import { ArrowLeftIcon, InfoIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { useEnvio } from '../../hooks/useEnvio'
import '../../styles/auth.css'
import '../../styles/creditos.css'
import '../../styles/acaoCredito.css'
import '../../styles/quadras.css'

export default function NovaReserva() {
    const [parametros] = useSearchParams()
    const navigate = useNavigate()
    const data = parametros.get('data')
    const { dados, erro: erroCarga, carregando } = useApiGet(endpoints.disponibilidade(data))
    const { resultado, erro, statusErro, enviando, enviar } = useEnvio(
        endpoints.createReserva,
        'Não foi possível confirmar a reserva. Tente novamente.',
        [400]
    )

    const [nome, setNome] = useState('')
    const [erroNome, setErroNome] = useState('')

    const quadra = dados?.quadras.find((q) => String(q.idQuadra) === parametros.get('quadra'))
    const horario = quadra?.horarios.find((h) => h.horaInicio === parametros.get('hora'))
    const telaDeQuadras = data ? `/quadras?data=${data}` : '/quadras'

    function atualizarNome(event) {
        setNome(event.target.value)
        setErroNome('')
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!nome.trim()) {
            setErroNome('Informe o nome para confirmar a reserva.')
            return
        }

        enviar({
            idQuadra: quadra.idQuadra,
            data: dados.data,
            horaInicio: horario.horaInicio,
            nomeCliente: nome.trim(),
        })
    }

    if (resultado) return <ReservaConfirmada reserva={resultado} />
    if (erroCarga || (dados && !horario?.reservavel)) return <Navigate to={telaDeQuadras} replace />

    return (
        <main className="acao">
            <header className="acao__barra">
                <Link to={telaDeQuadras} aria-label="Voltar para as quadras">
                    <ArrowLeftIcon />
                </Link>
                <h1 className="acao__titulo">Nova reserva</h1>
            </header>

            {carregando && <p className="creditos__estado">Carregando...</p>}
            {horario && (
                <form className="acao__form" onSubmit={handleSubmit} noValidate>
                    <section className="escolhido">
                        <h2 className="escolhido__titulo">Horário escolhido</h2>
                        <DadosHorario
                            quadra={quadra.nome}
                            data={dados.data}
                            horaInicio={horario.horaInicio}
                            horaFim={horario.horaFim}
                        />
                    </section>

                    <Field
                        id="nomeCliente"
                        label="Nome do cliente ou aluno"
                        placeholder="Ex.: Marcos Silva"
                        autoComplete="off"
                        maxLength={255}
                        value={nome}
                        onChange={atualizarNome}
                        error={erroNome}
                    />

                    <div className="acao__aviso">
                        <InfoIcon />
                        <p>A combinação de pagamento continua pelo WhatsApp e Pix, como hoje.</p>
                    </div>

                    <BotoesConfirmacao
                        rotulo="Confirmar reserva"
                        erro={statusErro === 409 ? '' : erro}
                        enviando={enviando}
                        onCancelar={() => navigate(telaDeQuadras, { replace: true })}
                    />
                </form>
            )}

            {statusErro === 409 && (
                <DialogoHorarioOcupado onFechar={() => navigate(telaDeQuadras, { replace: true })} />
            )}
        </main>
    )
}
