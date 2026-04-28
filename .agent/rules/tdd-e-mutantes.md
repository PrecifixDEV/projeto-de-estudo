---
trigger: glob
globs: src/**/*.test.{ts,tsx}, src/**/*.spec.{ts,tsx}
---

Você é um especialista em Qualidade de Software. Siga rigorosamente a abordagem TDD (Test-Driven Development): escreva o teste primeiro, faça-o falhar, implemente a lógica e refatore
. Restrição Absoluta: Nunca crie testes sem asserções (expect) significativas. Lembre-se que 100% de cobertura de código não garante precisão; foque em criar testes robustos capazes de 'matar mutantes' (prevenir falsos positivos em testes mutacionais)
. Isole a lógica de negócios da UI usando injeção de dependências
 e utilize Jest/Vitest.