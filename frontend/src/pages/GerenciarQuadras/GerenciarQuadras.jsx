import { useState } from 'react'
import { api, endpoints } from '../../api/client'
import Dialogo from '../../components/Dialogo'
import Field from '../../components/Field'
import { EditIcon, ManageCourtIcon, PlusIcon, TrashIcon } from '../../components/icons'
import { useApiGet } from '../../hooks/useApiGet'
import '../../styles/gerenciarQuadras.css'

const FORM_VAZIO = {
    nome: '',
    horaAbertura: '08:00',
    horaFechamento: '22:00',
    ativa: true,
}

function obterMensagemErro(error, fallback) {
    return error.response?.data?.msg || fallback
}

export default function GerenciarQuadras() {
    const [versao, setVersao] = useState(0)
    const { dados: quadras, erro: erroCarga, carregando } = useApiGet(endpoints.quadras, versao)
    const [formAberto, setFormAberto] = useState(false)
    const [quadraEditando, setQuadraEditando] = useState(null)
    const [form, setForm] = useState(FORM_VAZIO)
    const [erros, setErros] = useState({})
    const [erroGeral, setErroGeral] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [salvando, setSalvando] = useState(false)
    const [quadraParaExcluir, setQuadraParaExcluir] = useState(null)
    const [erroExclusao, setErroExclusao] = useState('')
    const [excluindo, setExcluindo] = useState(false)

    function abrirCadastro() {
        setQuadraEditando(null)
        setForm(FORM_VAZIO)
        setErros({})
        setErroGeral('')
        setMensagem('')
        setFormAberto(true)
    }

    function abrirEdicao(quadra) {
        setQuadraEditando(quadra)
        setForm({
            nome: quadra.nome,
            horaAbertura: quadra.horaAbertura,
            horaFechamento: quadra.horaFechamento,
            ativa: quadra.ativa,
        })
        setErros({})
        setErroGeral('')
        setMensagem('')
        setFormAberto(true)
    }

    function fecharFormulario() {
        if (salvando) return
        setFormAberto(false)
        setQuadraEditando(null)
        setErros({})
        setErroGeral('')
    }

    function atualizar(campo, valor) {
        setForm((atual) => ({ ...atual, [campo]: valor }))
        setErros((atuais) => ({ ...atuais, [campo]: '' }))
    }

    function validarFormulario() {
        const novosErros = {}

        if (!form.nome.trim()) novosErros.nome = 'Informe o nome da quadra.'
        if (!form.horaAbertura) novosErros.horaAbertura = 'Informe o horário de abertura.'
        if (!form.horaFechamento) novosErros.horaFechamento = 'Informe o horário de fechamento.'
        else if (form.horaAbertura && form.horaFechamento <= form.horaAbertura) {
            novosErros.horaFechamento = 'O fechamento deve ser depois da abertura.'
        }

        return novosErros
    }

    async function salvar(event) {
        event.preventDefault()
        setMensagem('')
        setErroGeral('')

        const novosErros = validarFormulario()
        setErros(novosErros)
        if (Object.values(novosErros).some(Boolean)) return

        const dados = {
            nome: form.nome.trim(),
            horaAbertura: form.horaAbertura,
            horaFechamento: form.horaFechamento,
            ativa: form.ativa,
        }

        setSalvando(true)
        try {
            if (quadraEditando) {
                await api.put(endpoints.updateQuadra(quadraEditando.idQuadra), dados)
                setMensagem('Quadra atualizada com sucesso.')
            } else {
                await api.post(endpoints.createQuadra, dados)
                setMensagem('Quadra cadastrada com sucesso.')
            }

            setFormAberto(false)
            setQuadraEditando(null)
            setVersao((atual) => atual + 1)
        } catch (error) {
            const status = error.response?.status
            if (status === 409) {
                setErros({ nome: obterMensagemErro(error, 'Já existe uma quadra com esse nome.') })
            } else if (status === 400) {
                setErroGeral(obterMensagemErro(error, 'Confira os dados e tente novamente.'))
            } else {
                setErroGeral(obterMensagemErro(error, 'Não foi possível salvar a quadra. Tente novamente.'))
            }
        } finally {
            setSalvando(false)
        }
    }

    async function excluirQuadra() {
        if (!quadraParaExcluir) return

        setExcluindo(true)
        setErroExclusao('')
        try {
            await api.delete(endpoints.deleteQuadra(quadraParaExcluir.idQuadra))
            setMensagem(`Quadra ${quadraParaExcluir.nome} excluída.`)
            setQuadraParaExcluir(null)
            setVersao((atual) => atual + 1)
        } catch (error) {
            setErroExclusao(obterMensagemErro(error, 'Não foi possível excluir a quadra. Verifique se há reservas vinculadas.'))
        } finally {
            setExcluindo(false)
        }
    }

    function abrirConfirmacaoExclusao(quadra) {
        setMensagem('')
        setErroExclusao('')
        setQuadraParaExcluir(quadra)
    }

    return (
        <main className="gerenciar-quadras">
            <header className="gerenciar-quadras__cabecalho">
                <div>
                    <h1 className="gerenciar-quadras__titulo">Gerenciar quadras</h1>
                    <p className="gerenciar-quadras__subtitulo">
                        Cadastre quadras, ajuste o funcionamento e controle quais estão disponíveis para reserva.
                    </p>
                </div>
                {!formAberto && (
                    <button type="button" className="gerenciar-quadras__nova" onClick={abrirCadastro}>
                        <PlusIcon />
                        Nova quadra
                    </button>
                )}
            </header>

            {mensagem && <p className="gerenciar-quadras__mensagem" role="status">{mensagem}</p>}

            {formAberto && (
                <section className="gerenciar-quadras__formulario" aria-labelledby="formulario-quadra-titulo">
                    <div className="gerenciar-quadras__formulario-cabecalho">
                        <div className="gerenciar-quadras__formulario-titulo">
                            <ManageCourtIcon />
                            <h2 id="formulario-quadra-titulo">{quadraEditando ? 'Editar quadra' : 'Nova quadra'}</h2>
                        </div>
                        <button
                            type="button"
                            className="gerenciar-quadras__fechar"
                            onClick={fecharFormulario}
                            disabled={salvando}
                        >
                            Cancelar
                        </button>
                    </div>

                    {erroGeral && <p className="gerenciar-quadras__erro-geral" role="alert">{erroGeral}</p>}

                    <form className="gerenciar-quadras__campos" onSubmit={salvar} noValidate>
                        <Field
                            id="quadra-nome"
                            label="Nome da quadra"
                            placeholder="Ex.: Quadra Central"
                            maxLength={255}
                            autoComplete="off"
                            value={form.nome}
                            onChange={(event) => atualizar('nome', event.target.value)}
                            error={erros.nome}
                            autoFocus
                        />

                        <div className="gerenciar-quadras__horarios">
                            <Field
                                id="quadra-abertura"
                                label="Abre às"
                                type="time"
                                value={form.horaAbertura}
                                onChange={(event) => atualizar('horaAbertura', event.target.value)}
                                error={erros.horaAbertura}
                            />
                            <Field
                                id="quadra-fechamento"
                                label="Fecha às"
                                type="time"
                                value={form.horaFechamento}
                                onChange={(event) => atualizar('horaFechamento', event.target.value)}
                                error={erros.horaFechamento}
                            />
                        </div>

                        <label className="gerenciar-quadras__status">
                            <input
                                type="checkbox"
                                checked={form.ativa}
                                onChange={(event) => atualizar('ativa', event.target.checked)}
                            />
                            <span>
                                <strong>Quadra ativa</strong>
                                <small>Quadras ativas aparecem na disponibilidade para reservas.</small>
                            </span>
                        </label>

                        <div className="gerenciar-quadras__acoes-formulario">
                            <button type="submit" className="btn btn--primary" disabled={salvando}>
                                {salvando ? 'Salvando...' : quadraEditando ? 'Salvar alterações' : 'Cadastrar quadra'}
                            </button>
                            <button
                                type="button"
                                className="btn btn--outline"
                                onClick={fecharFormulario}
                                disabled={salvando}
                            >
                                Cancelar
                            </button>
                        </div>
                    </form>
                </section>
            )}

            <section className="gerenciar-quadras__lista" aria-labelledby="lista-quadras-titulo">
                <div className="gerenciar-quadras__lista-cabecalho">
                    <h2 id="lista-quadras-titulo">Quadras cadastradas</h2>
                    {quadras && <span>{quadras.length} {quadras.length === 1 ? 'quadra' : 'quadras'}</span>}
                </div>

                {carregando && <p className="gerenciar-quadras__estado">Carregando quadras...</p>}
                {erroCarga && (
                    <div className="gerenciar-quadras__estado gerenciar-quadras__estado--erro" role="alert">
                        <span>Não foi possível carregar as quadras.</span>
                        <button type="button" onClick={() => setVersao((atual) => atual + 1)}>Tentar novamente</button>
                    </div>
                )}

                {quadras?.length === 0 && !carregando && !erroCarga && (
                    <div className="gerenciar-quadras__vazio">
                        <ManageCourtIcon />
                        <h3>Nenhuma quadra cadastrada</h3>
                        <p>Cadastre a primeira quadra para configurar os horários de reserva da arena.</p>
                        <button type="button" className="gerenciar-quadras__nova" onClick={abrirCadastro}>
                            <PlusIcon />
                            Cadastrar quadra
                        </button>
                    </div>
                )}

                {quadras?.length > 0 && (
                    <ul className="gerenciar-quadras__itens">
                        {quadras.map((quadra) => (
                            <li key={quadra.idQuadra} className="gerenciar-quadras__item">
                                <div className="gerenciar-quadras__dados">
                                    <div className="gerenciar-quadras__nome-status">
                                        <h3>{quadra.nome}</h3>
                                        <span className={quadra.ativa
                                            ? 'gerenciar-quadras__badge gerenciar-quadras__badge--ativa'
                                            : 'gerenciar-quadras__badge'}>
                                            {quadra.ativa ? 'Ativa' : 'Inativa'}
                                        </span>
                                    </div>
                                    <p>Funcionamento: {quadra.horaAbertura}–{quadra.horaFechamento}</p>
                                </div>
                                <div className="gerenciar-quadras__acoes-item">
                                    <button
                                        type="button"
                                        className="gerenciar-quadras__acao"
                                        onClick={() => abrirEdicao(quadra)}
                                        aria-label={`Editar ${quadra.nome}`}
                                    >
                                        <EditIcon />
                                        Editar
                                    </button>
                                    <button
                                        type="button"
                                        className="gerenciar-quadras__acao gerenciar-quadras__acao--perigo"
                                        onClick={() => abrirConfirmacaoExclusao(quadra)}
                                        aria-label={`Excluir ${quadra.nome}`}
                                    >
                                        <TrashIcon />
                                        Excluir
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {quadraParaExcluir && (
                <Dialogo
                    icone={<TrashIcon />}
                    titulo="Excluir quadra?"
                    texto={`A quadra ${quadraParaExcluir.nome} será removida. Se houver reservas vinculadas, a exclusão pode ser impedida.`}
                    rotulo={excluindo ? 'Excluindo...' : 'Excluir quadra'}
                    rotuloSecundario="Cancelar"
                    perigo
                    enviando={excluindo}
                    erro={erroExclusao}
                    onFechar={() => {
                        if (!excluindo) {
                            setQuadraParaExcluir(null)
                            setErroExclusao('')
                        }
                    }}
                    onConfirmar={excluirQuadra}
                />
            )}
        </main>
    )
}
