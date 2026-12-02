import { useEffect, useState } from 'react'
import { consultarDisponibilidade } from '../api/client'

export function useDisponibilidade(data) {
    const chave = data || ''
    const [resposta, setResposta] = useState({ chave: null, dados: null, erro: false })
    const atual = resposta.chave === chave

    useEffect(() => {
        let ativo = true

        consultarDisponibilidade(chave || undefined)
            .then((dados) => {
                if (ativo) setResposta({ chave, dados, erro: false })
            })
            .catch(() => {
                if (ativo) setResposta({ chave, dados: null, erro: true })
            })

        return () => {
            ativo = false
        }
    }, [chave])

    return {
        dados: atual ? resposta.dados : null,
        erro: atual && resposta.erro,
        carregando: !atual || (!resposta.dados && !resposta.erro),
    }
}
