import axios from 'axios'

export const api = axios.create({
    baseURL: '/v1',
    headers: { 'Content-Type': 'application/json' },
})

const DISPONIBILIDADE_TTL_MS = 3_000
const disponibilidadeCache = new Map()
let versaoDisponibilidade = 0

export const endpoints = {
    login: '/auth/loginG',
    register: '/auth/registerG',
    gestorExiste: '/auth/gestorExiste',
    gestorAtual: '/gestor/me',
    quadras: '/quadra/getAll',
    quadraById: (id) => `/quadra/getById/${id}`,
    quadraByNome: (nome) => `/quadra/getByNome/${nome}`,
    createQuadra: '/quadra/create',
    updateQuadra: (id) => `/quadra/update/${id}`,
    deleteQuadra: (id) => `/quadra/delete/${id}`,
    alunosCreditos: '/credito/alunos',
    creditosAluno: (id) => `/credito/alunos/${id}`,
    liberarCredito: (id) => `/credito/alunos/${id}/liberacoes`,
    darBaixa: (id) => `/credito/alunos/${id}/baixas`,
    createReserva: '/reserva/create',
    updateReserva: (id) => `/reserva/update/${id}`,
    cancelReserva: (id) => `/reserva/cancel/${id}`,
    reservas: (historico) => `/reserva/getAll?historico=${historico}`,
    reservaById: (id) => `/reserva/getById/${id}`,
    disponibilidade: (data) => (data ? `/reserva/disponibilidade?data=${data}` : '/reserva/disponibilidade'),
}

export function consultarDisponibilidade(data) {
    const chave = data || ''
    const atual = disponibilidadeCache.get(chave)

    if (atual?.versao === versaoDisponibilidade
        && atual.dados
        && Date.now() - atual.carregadaEm < DISPONIBILIDADE_TTL_MS) {
        return Promise.resolve(atual.dados)
    }
    if (atual?.versao === versaoDisponibilidade && atual.promessa) return atual.promessa

    const versaoDaConsulta = versaoDisponibilidade
    const entrada = { dados: null, carregadaEm: 0, promessa: null, versao: versaoDaConsulta }
    entrada.promessa = api.get(endpoints.disponibilidade(data))
        .then(({ data: resposta }) => {
            if (versaoDaConsulta !== versaoDisponibilidade) {
                if (disponibilidadeCache.get(chave) === entrada) disponibilidadeCache.delete(chave)
                return consultarDisponibilidade(data)
            }
            entrada.dados = resposta
            entrada.carregadaEm = Date.now()
            entrada.promessa = null
            return resposta
        })
        .catch((error) => {
            if (disponibilidadeCache.get(chave) === entrada) disponibilidadeCache.delete(chave)
            throw error
        })

    disponibilidadeCache.set(chave, entrada)
    return entrada.promessa
}

export function precargarDisponibilidade(data) {
    return consultarDisponibilidade(data).catch(() => undefined)
}

function invalidarDisponibilidadeAposMutacao(config) {
    const url = config?.url || ''
    const metodo = config?.method?.toLowerCase()
    const alterouReserva = /\/reserva\/(create|update\/|cancel\/)/.test(url)
        && ['post', 'put'].includes(metodo)

    if (alterouReserva) {
        versaoDisponibilidade += 1
        disponibilidadeCache.clear()
    }
}

// Interceptor: Token JWT
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// 401 → logout
api.interceptors.response.use(
    (res) => {
        invalidarDisponibilidadeAposMutacao(res.config)
        return res
    },
    (error) => {
        const isAuthRoute = error.config?.url?.startsWith('/auth')
        if (error.response?.status === 401 && !isAuthRoute) {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)
