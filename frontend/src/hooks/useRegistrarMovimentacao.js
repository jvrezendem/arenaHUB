import { useState } from 'react'
import { api } from '../api/client'

export function useRegistrarMovimentacao(url, mensagemFalha) {
    const [movimentacao, setMovimentacao] = useState(null)
    const [erro, setErro] = useState('')
    const [enviando, setEnviando] = useState(false)

    async function registrar(dados) {
        setErro('')
        setEnviando(true)
        try {
            const resposta = await api.post(url, dados)
            setMovimentacao(resposta.data)
        } catch (error) {
            setErro(error.response?.status === 409 ? error.response.data.msg : mensagemFalha)
        } finally {
            setEnviando(false)
        }
    }

    return { movimentacao, erro, enviando, registrar }
}
