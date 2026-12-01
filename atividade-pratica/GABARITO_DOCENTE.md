# Gabarito do Docente — Atividade Prática UC11 (2h)

## 1. Mapeamento dos 6 Indicadores da UC11
- **Ind. 1 (Plano de Testes):** `PLANO_DE_TESTES.md` preenchido com CT01–CT04.
- **Ind. 2 (Relata Erros):** 2 Issues abertas no GitHub (ou relato escrito) com passos para reproduzir + esperado vs. obtido.
- **Ind. 3 (Aplica Correções):** Bugs corrigidos em `sistema-loja.js` + suíte passando (regressão).
- **Ind. 4 (Caixa Branca):** Uso do Debugger/leitura de código identificando as linhas exatas (`subtotal > 150` e `return subtotal - descontoEmReais + frete`).
- **Ind. 5 (Caixa Preta):** Execução inicial no terminal preenchendo a coluna *Resultado Obtido* sem olhar o código.
- **Ind. 6 (Automatiza Testes):** Adição dos 2 testes no `sistema-loja.test.js` rodando com `node --test`.

## 2. Solução Esperada

### `sistema-loja.js` corrigido:
```javascript
function calcularFrete(subtotal) {
  if (subtotal >= 150) return 0; // Corrigido: >= 150
  return 20;
}

function calcularTotal(precoUnitario, quantidade, descontoEmReais = 0) {
  if (quantidade <= 0) {
    throw new Error('Quantidade deve ser maior que zero');
  }
  const subtotal = precoUnitario * quantidade;
  const frete = calcularFrete(subtotal);
  return Math.max(0, subtotal - descontoEmReais + frete); // Corrigido: nunca negativo
}
```

### Testes adicionados em `sistema-loja.test.js`:
```javascript
test('frete gratis exatamente em R$ 150', () => {
  assert.strictEqual(calcularFrete(150), 0);
});

test('total nunca fica negativo quando desconto eh maior que a compra', () => {
  assert.strictEqual(calcularTotal(50, 1, 100), 0);
});
```
