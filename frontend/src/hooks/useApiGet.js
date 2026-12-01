import { useEffect, useState } from 'react'
import { api } from '../api/client'


export function useApiGet(url){
    const[resposta, setResposta] = useState({url: null, dados: null, erro: false})

    useEffect(() => {
        if(!url) return
        let ativo = true
        
        api.get(url)
            .then((res) => {
                if(ativo) setResposta({url, dados: res.data, erro: false })
            })
            .catch(() => {
                if(ativo) setResposta({url, dados: null, erro: true})
            })
        
        return () => {
            ativo = false
        }
    }, [url])

    const atual = resposta.url === url

    return {
        dados: atual ? resposta.dados : null,
        erro: atual && resposta.erro,
        carregando: Boolean(url) && !atual,
    }
}