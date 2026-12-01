const test = require('node:test');
const assert = require('node:assert');
const { calcularFrete, calcularTotal } = require('./sistema-loja');

test('calcula total normal com frete de R$ 20 abaixo de 150', () => {
  assert.strictEqual(calcularTotal(50, 2, 0), 120);
});

test('lanca erro quando quantidade for zero ou negativa', () => {
  assert.throws(() => calcularTotal(50, 0, 0), /Quantidade/);
});

// TODO (Passo 5 - Automacao):
// Adicione abaixo 2 testes:
// 1) calcularFrete(150) deve retornar 0 (frete gratis a partir de 150)
// 2) calcularTotal(50, 1, 100) deve retornar 0 (total nunca pode ser negativo)
