import * as fs from 'fs';
import * as path from 'path';
import { Todo } from './types';

export class Storage {
  private readonly filePath: string;

  constructor(filePath?: string) {
    this.filePath = filePath || path.join(process.cwd(), '.todos.json');
  }

  // 讀取待辦事項
  load(): Todo[] {
    try {
      if (!fs.existsSync(this.filePath)) {
        return [];
      }

      const data = fs.readFileSync(this.filePath, 'utf-8');
      const todos: Todo[] = JSON.parse(data);

      // 轉換日期字串為 Date 物件
      return todos.map((todo) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
        completedAt: todo.completedAt ? new Date(todo.completedAt) : undefined,
      }));
    } catch (error) {
      console.error(`讀取待辦事項失敗: ${error}`);
      return [];
    }
  }

  // 儲存待辦事項
  save(todos: Todo[]): void {
    try {
      // 確保目錄存在
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const data = JSON.stringify(todos, null, 2);
      fs.writeFileSync(this.filePath, data, 'utf-8');
    } catch (error) {
      console.error(`儲存待辦事項失敗: ${error}`);
      throw error;
    }
  }

  // 刪除儲存檔案
  delete(): boolean {
    try {
      if (fs.existsSync(this.filePath)) {
        fs.unlinkSync(this.filePath);
        return true;
      }
      return false;
    } catch (error) {
      console.error(`刪除儲存檔案失敗: ${error}`);
      return false;
    }
  }

  // 獲取檔案路徑
  getFilePath(): string {
    return this.filePath;
  }
}
