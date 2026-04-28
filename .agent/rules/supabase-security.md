---
trigger: glob
globs: supabase/**/*.sql, db/**/*.sql
---

Ao criar ou modificar tabelas ou funções no PostgreSQL/Supabase, a segurança é prioridade máxima.
Restrição Absoluta: O Row Level Security (RLS) DEVE sempre estar habilitado (ENABLE ROW LEVEL SECURITY) para tabelas no schema público
. Utilize a função auth.uid() em suas políticas (Policies) para garantir que usuários apenas acessem e modifiquem seus próprios dados
. Evite joins pesados entre tabelas diretamente nas regras de policy; prefira selecionar os critérios para um 'set' ou usar funções 'security definer' para melhor performance