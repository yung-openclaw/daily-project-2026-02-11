import { Todo, Priority } from './types';

export class TodoManager {
  private todos: Todo[] = [];
  private nextId: number = 1;

  // 新增待辦事項
  add(
    title: string,
    priority: Priority = Priority.MEDIUM,
    description?: string,
    dueDate?: Date
  ): Todo {
    const todo: Todo = {
      id: this.nextId++,
      title,
      priority,
      description,
      dueDate,
      completed: false,
      createdAt: new Date(),
    };

    this.todos.push(todo);
    return todo;
  }

  // 刪除待辦事項
  delete(id: number): boolean {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return false;
    }
    this.todos.splice(index, 1);
    return true;
  }

  // 標記完成
  complete(id: number): boolean {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      return false;
    }
    todo.completed = true;
    todo.completedAt = new Date();
    return true;
  }

  // 取消完成
  uncomplete(id: number): boolean {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      return false;
    }
    todo.completed = false;
    delete todo.completedAt;
    return true;
  }

  // 獲取所有待辦事項
  getAll(): Todo[] {
    return this.todos;
  }

  // 獲取未完成的待辦事項
  getPending(): Todo[] {
    return this.todos.filter((t) => !t.completed);
  }

  // 獲取已完成的待辦事項
  getCompleted(): Todo[] {
    return this.todos.filter((t) => t.completed);
  }

  // 根據 ID 獲取待辦事項
  getById(id: number): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  // 清空所有已完成的事項
  clearCompleted(): number {
    const count = this.getCompleted().length;
    this.todos = this.todos.filter((t) => !t.completed);
    return count;
  }

  // 設定待辦事項
  setTodos(todos: Todo[]): void {
    this.todos = todos;
    // 更新 nextId
    const maxId = Math.max(0, ...todos.map((t) => t.id));
    this.nextId = maxId + 1;
  }

  // 統計資訊
  getStats(): {
    total: number;
    pending: number;
    completed: number;
    byPriority: Record<string, number>;
  } {
    return {
      total: this.todos.length,
      pending: this.getPending().length,
      completed: this.getCompleted().length,
      byPriority: {
        high: this.getPending().filter((t) => t.priority === Priority.HIGH).length,
        medium: this.getPending().filter((t) => t.priority === Priority.MEDIUM).length,
        low: this.getPending().filter((t) => t.priority === Priority.LOW).length,
      },
    };
  }
}
