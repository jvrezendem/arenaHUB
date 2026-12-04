# Testes de validação

Casos CT-01 a CT-04 do documento de casos de teste, automatizados com Playwright.
Os testes sobem uma cópia do ArenaHub com banco em memória, então não alteram o banco de produção.

É preciso ter Java e Node instalados.

```
npm install
npx playwright install chromium
npm test
```

Outros comandos:

- `npm run test:visivel` roda os testes com o navegador aberto
- `npm run relatorio` abre o relatório da última execução
- `npm run gravar` abre o gravador do Playwright
