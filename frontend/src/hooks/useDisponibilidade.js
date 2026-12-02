import { useEffect, useState } from 'react'
import { consultarDisponibilidade } from '../api/client'

export function useDisponibilidade(data, versao = 0) {
    const chave = data || ''
    const chaveDaRequisicao = `${chave}:${versao}`
    const [resposta, setResposta] = useState({ chave: null, dados: null, ultimoDado: null, erro: false })
    const atual = resposta.chave === chaveDaRequisicao

    useEffect(() => {
        let ativo = true

        consultarDisponibilidade(chave || undefined)
            .then((dados) => {
                if (ativo) setResposta({
                    chave: chaveDaRequisicao,
                    dados,
                    ultimoDado: dados,
                    erro: false,
                })
            })
            .catch(() => {
                if (ativo) setResposta((atual) => ({
                    chave: chaveDaRequisicao,
                    dados: null,
                    ultimoDado: atual.ultimoDado || atual.dados,
                    erro: true,
                }))
            })

        return () => {
            ativo = false
        }
    }, [chave, chaveDaRequisicao])

    return {
        dados: atual ? resposta.dados : null,
        dadosAnteriores: resposta.ultimoDado,
        erro: atual && resposta.erro,
        carregando: !atual || (!resposta.dados && !resposta.erro),
    }
}
