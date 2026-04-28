// src/data/repositories/SupabaseTodoRepository.ts
import { ITodoRepository } from '../../domain/repositories/ITodoRepository';
import { Todo } from '../../domain/models/Todo';
// Assumindo um cliente Supabase exportado de algum arquivo de infraestrutura
import { supabase } from '../../shared/api/supabaseClient';

export class SupabaseTodoRepository implements ITodoRepository {
    async getTodos(): Promise<Todo[]> {
        const { data, error } = await supabase.from('todos').select('*');

        if (error) throw new Error(error.message);

        // Mapeamento: garante que o retorno do banco respeita o contrato do Domínio
        return data as Todo[];
    }
}