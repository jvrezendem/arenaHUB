-- Verificação de integridade da carga inicial de alunos (tipo 0 = ALUNO, 1 = AVULSO).
-- A primeira consulta lista os alunos e seus créditos; as demais devem retornar 0 linhas.

-- Alunos e créditos em ordem alfabética (RF-012)
SELECT id_cliente, nome, saldo_creditos FROM cliente WHERE tipo = 0 ORDER BY nome;

-- Aluno sem movimentação com saldo diferente do inicial (0)
SELECT c.id_cliente, c.nome, c.saldo_creditos FROM cliente c
WHERE c.tipo = 0 AND c.saldo_creditos <> 0
  AND NOT EXISTS (SELECT 1 FROM movimentacao_credito m WHERE m.id_cliente = c.id_cliente);

-- Saldo fora do intervalo 0 a 2 (RN-001)
SELECT id_cliente, nome, saldo_creditos FROM cliente
WHERE tipo = 0 AND (saldo_creditos < 0 OR saldo_creditos > 2);

-- Nomes de alunos duplicados
SELECT nome, COUNT(*) FROM cliente WHERE tipo = 0 GROUP BY nome HAVING COUNT(*) > 1;

-- Aluno sem nome
SELECT id_cliente FROM cliente WHERE tipo = 0 AND (nome IS NULL OR TRIM(nome) = '');

-- Movimentação de crédito ligada a cliente que não é aluno (RN-010)
SELECT m.id_movimentacao FROM movimentacao_credito m
JOIN cliente c ON c.id_cliente = m.id_cliente WHERE c.tipo <> 0;

-- Saldo atual diferente da última movimentação registrada
SELECT c.id_cliente, c.nome, c.saldo_creditos, m.saldo_depois
FROM cliente c
JOIN movimentacao_credito m ON m.id_movimentacao = (
    SELECT MAX(id_movimentacao) FROM movimentacao_credito WHERE id_cliente = c.id_cliente)
WHERE c.tipo = 0 AND c.saldo_creditos <> m.saldo_depois;
