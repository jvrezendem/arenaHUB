import { useState } from 'react'
import { api } from '../api/client'

export function useEnvio(url, mensagemFalha, statusComMensagem = [409], metodo = 'post') {
    const [resultado, setResultado] = useState(null)
    const [falha, setFalha] = useState(null)
    const [enviando, setEnviando] = useState(false)

    async function enviar(dados) {
        setFalha(null)
        setEnviando(true)
        try {
            const resposta = await api[metodo](url, dados)
            setResultado(resposta.data)
        } catch (error) {
            const status = error.response?.status
            setFalha({
                status,
                mensagem: statusComMensagem.includes(status) ? error.response.data.msg : mensagemFalha,
            })
        } finally {
            setEnviando(false)
        }
    }

    return {
        resultado,
        erro: falha?.mensagem ?? '',
        statusErro: falha?.status,
        enviando,
        enviar,
        limparErro: () => setFalha(null),
    }
}
