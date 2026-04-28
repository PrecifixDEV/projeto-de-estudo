import { Todo } from '../models/Todo';

export interface ITodoRepository {
    getTodos(): Promise<Todo[]>;
}

// 1. O Contrato: Define o que precisamos, mas não como será feito.
export interface ITodoRepository {
    getTodos(): Promise<Todo[]>;
}