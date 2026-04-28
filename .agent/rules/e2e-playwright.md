---
trigger: glob
globs: e2e/**/*.ts, tests/**/*.spec.ts
---

Ao escrever testes End-to-End utilizando Playwright, você deve OBRIGATORIAMENTE utilizar o padrão Page Object Model (POM)
. Transforme cada página ou grande componente visual em uma classe (Page Object) que guarde todos os seletores e interações (ex: fill(), submit())
. Os arquivos de teste não devem conter seletores diretos, apenas invocações aos métodos do Page Object
. Restrição Absoluta: Nunca utilize pausas fixas (hard coding). Confie no recurso de 'auto-waiting' do Playwright para garantir que o elemento esteja visível, estável e habilitado antes da ação
. Mantenha o estado da aplicação limpo para que os testes sejam executados de forma isolada