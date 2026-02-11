// 優先級類型
export enum Priority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

// 待辦事項介面
export interface Todo {
  id: number;
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: Date;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
}
