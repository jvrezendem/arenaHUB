import { defineConfig, devices } from '@playwright/test'
import { backend, frontend, URL_LOCAL } from './ambiente/comandos.js'

export default defineConfig({
    testDir: './casos',
    workers: 1,
    timeout: 60_000,
    expect: { timeout: 10_000 },
    globalSetup: './ambiente/comandos.js',
    outputDir: './resultados/artefatos',
    reporter: [['list'], ['html', { outputFolder: './resultados/relatorio', open: 'never' }]],
    webServer: [
        { ...backend(), timeout: 240_000, stdout: 'ignore', stderr: 'pipe' },
        { ...frontend(), timeout: 60_000, stdout: 'ignore', stderr: 'pipe' },
    ],
    use: {
        baseURL: URL_LOCAL,
        locale: 'pt-BR',
        timezoneId: 'America/Sao_Paulo',
        trace: 'retain-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
