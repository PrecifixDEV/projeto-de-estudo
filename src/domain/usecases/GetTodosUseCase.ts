import { ITodoRepository } from '../repositories/ITodoRepository';

// 2. O Caso de Uso: A regra de negócio pura.
export class GetTodosUseCase {
    // Injeção de dependência: o caso de uso não sabe de onde vêm os dados
    constructor(private todoRepository: ITodoRepository) { }

    async execute() {
        // Aqui você pode colocar regras de negócio, validações, etc.
        const todos = await this.todoRepository.getTodos();

        if (!todos) throw new Error("Nenhuma tarefa encontrada");

        return todos;
    }
}