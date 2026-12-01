import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { endpoints } from '../../api/client'
import BotoesConfirmacao from '../../components/BotoesConfirmacao'
import DadosHorario from '../../components/DadosHorario'
import DialogoHorarioOcupado from '../../components/DialogoHorarioOcupado'
import GradeHorariosQuadra from '../../components/GradeHorariosQuadra'
import NavegadorData from '../../components/NavegadorData'
import ReservaAlterada from '../../components/ReservaAlterada'
import SeletorQuadra from '../../components/SeletorQuadra'
import { ArrowLeftIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import { useEnvio } from '../../hooks/useEnvio'
import '../../styles/creditos.css'
import '../../styles/acaoCredito.css'
import '../../styles/quadras.css'
import '../../styles/reservas.css'

export default function AlterarReserva() {
    const { idReserva } = useParams()
    const navigate = useNavigate()
    const { dados: reserva, erro: erroReserva } = useApiGet(endpoints.reservaById(idReserva))

    const [dataEscolhida, setDataEscolhida] = useState(null)
    const [quadraEscolhida, setQuadraEscolhida] = useState(null)
    const [escolha, setEscolha] = useState(null)
    const [versao, setVersao] = useState(0)
    const [mostrarOcupado, setMostrarOcupado] = useState(false)

    const data = dataEscolhida ?? reserva?.data
    const { dados: disponibilidade, erro: erroGrade } = useApiGet(
        reserva ? endpoints.disponibilidade(data) : null,
        versao
    )
    const { resultado, erro, statusErro, enviando, enviar, limparErro } = useEnvio(
        endpoints.updateReserva(idReserva),
        'Não foi possível salvar a alteração. Tente novamente.',
        [400],
        'put'
    )

    const telaDoDetalhe = `/reservas/${idReserva}`
    const idQuadra = quadraEscolhida ?? reserva?.idQuadra
    const quadra =
        disponibilidade?.quadras.find((q) => q.idQuadra === idQuadra) ?? disponibilidade?.quadras[0]
    const gradeAtual = quadra?.idQuadra === reserva?.idQuadra && data === reserva?.data
    const gradeEscolhida = quadra?.idQuadra === escolha?.idQuadra && data === escolha?.data

    function mudarQuadra(novaQuadra) {
        setQuadraEscolhida(novaQuadra)
        setEscolha(null)
    }

    function mudarData(novaData) {
        setDataEscolhida(novaData)
        setEscolha(null)
    }

    function escolherHorario(horario) {
        setEscolha({ idQuadra: quadra.idQuadra, data, horaInicio: horario.horaInicio })
    }

    function fecharConflito() {
        limparErro()
        setEscolha(null)
        setVersao((anterior) => anterior + 1)
    }

    function handleSubmit(event) {
        event.preventDefault()
        if (escolha) enviar(escolha)
    }

    if (resultado) return <ReservaAlterada antes={reserva} agora={resultado} />
    if (reserva && reserva.etiqueta !== 'ATIVA') return <Navigate to={telaDoDetalhe} replace />

    return (
        <main className="acao">
            <header className="acao__barra">
                <Link to={telaDoDetalhe} aria-label="Voltar para o detalhe da reserva">
                    <ArrowLeftIcon />
                </Link>
                <h1 className="acao__titulo">Alterar reserva</h1>
            </header>

            {(erroReserva || erroGrade) && (
                <p className="creditos__estado creditos__estado--erro" role="alert">
                    Não foi possível carregar os dados da reserva. Tente novamente.
                </p>
            )}
            {!reserva && !erroReserva && <p className="creditos__estado">Carregando...</p>}

            {reserva && (
                <form className="acao__form" onSubmit={handleSubmit} noValidate>
                    <section className="escolhido">
                        <h2 className="escolhido__cliente">{reserva.nomeCliente}</h2>
                        <DadosHorario
                            quadra={reserva.nomeQuadra}
                            data={reserva.data}
                            horaInicio={reserva.horaInicio}
                            horaFim={reserva.horaFim}
                        />
                    </section>

                    {disponibilidade && (
                        <SeletorQuadra
                            quadras={disponibilidade.quadras}
                            idSelecionado={quadra?.idQuadra}
                            onSelecionar={mudarQuadra}
                        />
                    )}

                    <NavegadorData data={data} hoje={disponibilidade?.hoje} onMudar={mudarData} />

                    {!disponibilidade && !erroGrade && <p className="creditos__estado">Carregando...</p>}
                    {quadra && (
                        <GradeHorariosQuadra
                            horarios={quadra.horarios}
                            horaAtual={gradeAtual ? reserva.horaInicio : null}
                            horaEscolhida={gradeEscolhida ? escolha.horaInicio : null}
                            onEscolher={escolherHorario}
                            onAtual={() => setEscolha(null)}
                            onOcupado={() => setMostrarOcupado(true)}
                        />
                    )}

                    <BotoesConfirmacao
                        rotulo="Salvar alteração"
                        erro={statusErro === 409 ? '' : erro}
                        enviando={enviando}
                        desabilitado={!escolha}
                        onCancelar={() => navigate(telaDoDetalhe, { replace: true })}
                    />
                </form>
            )}

            {mostrarOcupado && <DialogoHorarioOcupado onFechar={() => setMostrarOcupado(false)} />}
            {statusErro === 409 && <DialogoHorarioOcupado onFechar={fecharConflito} />}
        </main>
    )
}
