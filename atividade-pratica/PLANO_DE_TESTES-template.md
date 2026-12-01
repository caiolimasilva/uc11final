# Plano de Testes — Sistema da Loja (UC11)

**Autora:** [Seu Nome]  
**Data:** [DD/MM/AAAA]  
**Escopo:** Funções `calcularFrete` e `calcularTotal` (`sistema-loja.js`).  
**Tipos de teste:** Caixa Preta (funcional), Caixa Branca (depuração) e Unitário Automatizado (`node:test`).

## Casos de Teste

| ID | Cenário / Entrada | Resultado Esperado | Resultado Obtido (Antes) | Status (Passou/Falhou) |
| :--- | :--- | :--- | :--- | :--- |
| **CT01** | `calcularTotal(50, 2, 0)` | `120` | | |
| **CT02** | `calcularTotal(50, 0, 0)` | Lançar erro de quantidade | | |
| **CT03** | `calcularFrete(150)` | `0` (frete grátis) | | |
| **CT04** | `calcularTotal(50, 1, 100)` | `0` (nunca negativo) | | |
