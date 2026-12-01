// Mini-aplicacao da Loja (UC11) — contem 2 bugs propositais simples para testar, depurar e corrigir.

/**
 * Regra 1: Frete eh R$ 20,00. Acima ou igual a R$ 150,00 o frete eh GRATIS (0).
 */
function calcularFrete(subtotal) {
  if (subtotal > 150) { // BUG 1: exatamente em 150 deveria ser gratis (>= 150)
    return 0;
  }
  return 20;
}

/**
 * Regra 2: Aplica cupom de desconto em valor fixo (R$). O total nunca pode ser menor que 0.
 */
function calcularTotal(precoUnitario, quantidade, descontoEmReais = 0) {
  if (quantidade <= 0) {
    throw new Error('Quantidade deve ser maior que zero');
  }
  const subtotal = precoUnitario * quantidade;
  const frete = calcularFrete(subtotal);
  return subtotal - descontoEmReais + frete; // BUG 2: se desconto > subtotal+frete, retorna negativo!
}

module.exports = { calcularFrete, calcularTotal };
