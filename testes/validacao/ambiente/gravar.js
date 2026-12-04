import { spawn, spawnSync } from 'node:child_process'
import cadastrarGestorDeTeste, { backend, frontend, GESTOR_TESTE, URL_LOCAL } from './comandos.js'

const processos = []

async function subir(servidor, segundos) {
    processos.push(spawn(servidor.command, { cwd: servidor.cwd, shell: true, stdio: 'ignore' }))
    for (let i = 0; i < segundos; i++) {
        try {
            if ((await fetch(servidor.url)).ok) return
        } catch {}
        await new Promise((r) => setTimeout(r, 1000))
    }
    throw new Error(`${servidor.url} não respondeu em ${segundos} s`)
}

function desligar() {
    for (const p of processos) {
        if (p.exitCode !== null) continue
        if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(p.pid), '/T', '/F'], { stdio: 'ignore' })
        else p.kill('SIGTERM')
    }
}

process.on('SIGINT', () => { desligar(); process.exit(130) })

try {
    console.log('Subindo o ArenaHub de teste...')
    await subir(backend(), 240)
    await subir(frontend(), 60)
    await cadastrarGestorDeTeste()
    console.log(`Entre com ${GESTOR_TESTE.email} / ${GESTOR_TESTE.senha}. Feche o navegador para terminar.`)
    spawnSync('npx', ['playwright', 'codegen', URL_LOCAL, '--output', 'gravacoes/gravacao.spec.js',
        '--lang', 'pt-BR', '--timezone', 'America/Sao_Paulo', '--viewport-size', '1280,720'],
    { stdio: 'inherit', shell: true })
} finally {
    desligar()
}
