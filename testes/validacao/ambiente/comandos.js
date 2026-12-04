import { randomBytes } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const URL_BACKEND = 'http://localhost:8091'

export const URL_LOCAL = 'http://localhost:5180'
export const GESTOR_TESTE = { nome: 'Gestor Teste', email: 'gestor1@gmail.com', senha: 'Senha1234@' }

export function backend() {
    const argumentos = [
        '--server.port=8091',
        '--spring.datasource.url=jdbc:h2:mem:arenahub-teste;DB_CLOSE_DELAY=-1',
        '--spring.datasource.driver-class-name=org.h2.Driver',
        '--spring.datasource.username=sa',
        '--spring.datasource.password=',
        '--spring.jpa.database-platform=org.hibernate.dialect.H2Dialect',
        '--spring.jpa.hibernate.ddl-auto=create-drop',
        '--spring.jpa.show-sql=false',
        `--jwt.key=${randomBytes(32).toString('hex')}`,
        '--jwt.expiration=3600000',
    ].join(' ')
    const mvnw = process.platform === 'win32' ? '.\\mvnw.cmd' : './mvnw'

    return {
        command: `${mvnw} -q spring-boot:run "-Dspring-boot.run.arguments=${argumentos}"`,
        cwd: path.join(RAIZ, 'backend'),
        url: `${URL_BACKEND}/v1/auth/gestorExiste`,
    }
}

export function frontend() {
    return {
        command: 'npx vite --config ../testes/validacao/ambiente/vite.teste.config.js',
        cwd: path.join(RAIZ, 'frontend'),
        url: URL_LOCAL,
    }
}

export default async function cadastrarGestorDeTeste() {
    const resposta = await fetch(`${URL_BACKEND}/v1/auth/registerG`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(GESTOR_TESTE),
    })
    if (!resposta.ok && resposta.status !== 409) {
        throw new Error(`Não foi possível cadastrar o gestor de teste: ${resposta.status}`)
    }
}
