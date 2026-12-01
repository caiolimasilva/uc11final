# Atividade Prática — UC11: Planejar e Executar Testes (Duração: 2h)

> **Objetivo:** Cobrir na prática todo o ciclo de testes de software (Pesquisa, Plano de Testes, Caixa Preta, Relato de Bugs, Caixa Branca/Depuração, Automação e Correção).

---

## Parte 1 — Pesquisa Rápida (~25 min)

Pesquise na internet e responda **com suas palavras** no arquivo `README.md` do seu repositório:

1. **Conceitos:** Qual a diferença entre **Erro, Defeito e Falha**? E entre teste de **Caixa Preta** e **Caixa Branca**?
2. **Tipos de Teste:** Explique em 1 frase cada: **Teste Unitário**, **Smoke Test** e **Teste de Regressão**.
3. **IA em Testes:** Como usar IA (ChatGPT/Copilot) para sugerir casos de teste com segurança (LGPD) e por que precisamos revisar o que a IA gera?

---

## Parte 2 — Execução Passo a Passo (~95 min)

### Passo 1 — Preparar o ambiente (10 min)
1. Crie um repositório no seu GitHub (ou pasta local) com os arquivos `sistema-loja.js` e `sistema-loja.test.js`.
2. Abra a pasta no **VS Code** e abra o terminal (`Ctrl + '`).

### Passo 2 — Criar o Plano de Testes (15 min) *(Indicador 1)*
1. Crie o arquivo `PLANO_DE_TESTES.md` usando o modelo em `PLANO_DE_TESTES-template.md`.
2. Preencha **4 casos de teste** para as regras da loja:
   - **CT01:** Compra normal abaixo de R$ 150 (ex: `preco=50, qtd=2, desc=0` → esperado `120`).
   - **CT02:** Quantidade inválida `0` (esperado: lançar erro).
   - **CT03 (Valor Limite):** Compra exatamente de R$ 150 (ex: `calcularFrete(150)` → esperado `0`).
   - **CT04 (Negativo):** Desconto maior que o valor da compra (ex: `preco=50, qtd=1, desc=100` → esperado `0`, nunca negativo).

### Passo 3 — Executar Teste de Caixa Preta + Relatar Bugs (20 min) *(Indicadores 5 e 2)*
1. **Sem olhar o código ainda**, rode os 4 casos no terminal do VS Code:
   ```bash
   node -e "const s = require('./sistema-loja'); console.log('CT01:', s.calcularTotal(50,2,0)); console.log('CT03:', s.calcularFrete(150)); console.log('CT04:', s.calcularTotal(50,1,100));"
   ```
2. Anote na tabela do `PLANO_DE_TESTES.md` quais passaram e quais falharam (**CT03** e **CT04** vão falhar!).
3. Abra **2 Issues no GitHub** (ou preencha na seção de Relato de Bugs) para os 2 erros encontrados, informando: *Título, Passos para reproduzir, Resultado Esperado vs. Obtido*.

### Passo 4 — Teste de Caixa Branca & Depuração (15 min) *(Indicador 4)*
1. Abra `sistema-loja.js` no VS Code.
2. Coloque um **breakpoint** (bolinha vermelha) nas linhas do `calcularFrete` e `calcularTotal` e rode no **Debugger (`F5` → Node.js)** para ver exatamente por que os 2 bugs acontecem.

### Passo 5 — Automatizar os Testes (15 min) *(Indicador 6)*
1. Abra `sistema-loja.test.js` e adicione os testes para **CT03** e **CT04**.
2. Rode no terminal:
   ```bash
   node --test sistema-loja.test.js
   ```
3. Confirme que os 2 novos testes **FALHAM** (provando que o teste pegou os bugs).

### Passo 6 — Corrigir e Validar Regressão (20 min) *(Indicador 3)*
1. Corrija os 2 bugs em `sistema-loja.js`.
2. Rode novamente:
   ```bash
   node --test sistema-loja.test.js
   ```
3. Confirme **100% dos testes passando** (zero regressão!).
4. Faça commit no GitHub com mensagem clara (`fix: corrige frete gratis e total negativo`) e feche as 2 Issues.

---

## Checklist Final de Entrega
- [ ] `README.md` com as 3 respostas da pesquisa.
- [ ] `PLANO_DE_TESTES.md` preenchido com os 4 casos de teste.
- [ ] 2 Issues / Relatos de bug registrados e fechados após correção.
- [ ] `sistema-loja.js` corrigido e `node --test sistema-loja.test.js` 100% verde.
