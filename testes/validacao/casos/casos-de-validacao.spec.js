import { test, expect } from '@playwright/test'
import { GESTOR_TESTE } from '../ambiente/comandos.js'

const { email: EMAIL, senha: SENHA } = GESTOR_TESTE
const QUADRA = 'Quadra Teste A'
const CLIENTE = 'Marcos Teste'
const HORARIO = '19:00'

let page

function amanhaEmSaoPaulo() {
    const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
    const data = new Date(`${hoje}T00:00:00Z`)
    data.setUTCDate(data.getUTCDate() + 1)
    return data.toISOString().slice(0, 10)
}

async function print(testInfo, nome) {
    await testInfo.attach(nome, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
}

test.describe.configure({ mode: 'serial' })

test.beforeAll(async ({ browser }) => {
    page = await (await browser.newContext()).newPage()
})

test.afterAll(async () => {
    await page?.context().close()
})

test('CT-01 Realizar Login', async ({}, testInfo) => {
    await test.step('Abrir a tela de login', async () => {
        await page.goto('/login')
        await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible()
    })

    await test.step('Tentar entrar com a senha errada', async () => {
        await page.getByRole('textbox', { name: 'E-mail' }).fill(EMAIL)
        await page.getByRole('textbox', { name: 'Senha' }).fill(`${SENHA}errada`)
        await page.getByRole('button', { name: 'Entrar' }).click()
        await expect(page.getByRole('alert')).toHaveText('E-mail ou senha incorretos.')
        await expect(page).toHaveURL(/\/login$/)
        await print(testInfo, 'senha errada')
    })

    await test.step('Entrar com a senha correta', async () => {
        await page.getByRole('textbox', { name: 'Senha' }).fill(SENHA)
        await page.getByRole('button', { name: 'Entrar' }).click()
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^Olá, \S+/)
        const atalhos = page.locator('.inicio__atalhos')
        await expect(atalhos.locator('a[href="/quadras"]')).toBeVisible()
        await expect(atalhos.locator('a[href="/reservas"]')).toBeVisible()
        await expect(atalhos.locator('a[href="/creditos"]')).toBeVisible()
        await print(testInfo, 'tela inicial')
    })
})

test('CT-02 Cadastrar Quadra', async ({}, testInfo) => {
    await test.step('Cadastrar a quadra', async () => {
        await page.getByRole('link', { name: 'Gerenciar quadras' }).click()
        await page.getByRole('button', { name: 'Nova quadra' }).click()
        await page.getByRole('textbox', { name: 'Nome da quadra' }).fill(QUADRA)
        await page.getByRole('textbox', { name: 'Abre às' }).fill('17:00')
        await page.getByRole('textbox', { name: 'Fecha às' }).fill('22:00')
        await page.locator('form').getByRole('button', { name: 'Cadastrar quadra' }).click()
    })

    await test.step('Conferir a quadra na lista', async () => {
        await expect(page.getByRole('status')).toHaveText('Quadra cadastrada com sucesso.')
        await expect(page.getByRole('heading', { name: 'Nova quadra' })).toBeHidden()
        const item = page.locator('.gerenciar-quadras__item').filter({
            has: page.getByRole('heading', { name: QUADRA, exact: true }),
        })
        await expect(item).toContainText('Ativa')
        await expect(item).toContainText('Funcionamento: 17:00–22:00')
        await print(testInfo, 'quadra cadastrada')
    })

    await test.step('Conferir a quadra na tela Quadras', async () => {
        await page.getByRole('link', { name: 'Quadras', exact: true }).click()
        await expect(page.getByRole('columnheader', { name: QUADRA, exact: true })).toBeVisible()
    })
})

test('CT-03 Cadastrar Quadra com nome repetido', async ({}, testInfo) => {
    await test.step('Cadastrar outra quadra com o mesmo nome', async () => {
        await page.getByRole('link', { name: 'Gerenciar quadras' }).click()
        await page.getByRole('button', { name: 'Nova quadra' }).click()
        await page.getByRole('textbox', { name: 'Nome da quadra' }).fill(QUADRA)
        await page.getByRole('textbox', { name: 'Abre às' }).fill('08:00')
        await page.getByRole('textbox', { name: 'Fecha às' }).fill('12:00')
        await page.locator('form').getByRole('button', { name: 'Cadastrar quadra' }).click()
    })

    await test.step('Conferir a mensagem de erro', async () => {
        await expect(page.locator('#quadra-nome-erro')).toHaveText('Já possui uma quadra com esse nome')
        await expect(page.getByRole('heading', { name: 'Nova quadra' })).toBeVisible()
        await expect(page.getByRole('heading', { name: QUADRA, exact: true })).toHaveCount(1)
        await print(testInfo, 'nome repetido')
        await page.locator('form').getByRole('button', { name: 'Cancelar' }).click()
    })
})

test('CT-04 Cadastrar Reserva', async ({}, testInfo) => {
    const amanha = amanhaEmSaoPaulo()
    const livre = page.getByRole('button', { name: `${QUADRA}, ${HORARIO}: Livre`, exact: true })
    const ocupado = page.getByRole('button', { name: `${QUADRA}, ${HORARIO}: Ocupado`, exact: true })

    await test.step('Abrir a grade de amanhã', async () => {
        await page.getByRole('link', { name: 'Início' }).click()
        await page.getByRole('link', { name: 'horários livres hoje' }).click()
        await page.getByRole('button', { name: 'Próximo dia' }).click()
        await expect(page).toHaveURL(new RegExp(`data=${amanha}`))
        await expect(page.locator('.navegador__dia')).toHaveText('Amanhã')

        try {
            await expect(livre).toBeVisible({ timeout: 5_000 })
        } catch {
            testInfo.annotations.push({ type: 'contorno', description: 'A grade ficou carregando e a página foi recarregada.' })
            await page.reload()
            await expect(livre).toBeVisible()
        }
    })

    await test.step('Fazer a reserva', async () => {
        await livre.click()
        await expect(page.locator('.escolhido')).toContainText(`${HORARIO} – 20:00`)
        await page.getByRole('textbox', { name: 'Nome do cliente ou aluno' }).fill(CLIENTE)
        await page.getByRole('button', { name: 'Confirmar reserva' }).click()
    })

    await test.step('Conferir a reserva confirmada', async () => {
        await expect(page.getByRole('heading', { name: 'Reserva confirmada' })).toBeVisible()
        const resumo = page.locator('.escolhido--resumo')
        await expect(resumo.getByRole('heading', { name: CLIENTE })).toBeVisible()
        await expect(resumo.locator('.etiqueta')).toHaveText('Ativa')
        await expect(resumo).toContainText(QUADRA)
        await expect(resumo).toContainText(`${HORARIO} – 20:00`)
        await expect(page.getByRole('link', { name: 'Voltar ao início' })).toBeVisible()
        await print(testInfo, 'reserva confirmada')
    })

    await test.step('Conferir o horário ocupado', async () => {
        await page.getByRole('link', { name: 'Ver minhas reservas' }).click()
        await expect(page.getByRole('main')).toContainText(CLIENTE)
        await page.goto(`/quadras?data=${amanha}`)
        await expect(ocupado).toBeVisible()
        await print(testInfo, 'horário ocupado')
    })
})
