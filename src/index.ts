#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { TodoManager } from './todoManager';
import { Storage } from './storage';
import { UI } from './ui';
import { Priority } from './types';

const program = new Command();
const storage = new Storage();
const manager = new TodoManager();

// 基本資訊
program
  .name('todo-cli')
  .description('📝 簡單的待辦事項清單工具')
  .version('1.0.0');

// 載入待辦事項
function loadTodos() {
  const todos = storage.load();
  manager.setTodos(todos);
}

// 儲存待辦事項
function saveTodos() {
  const todos = manager.getAll();
  storage.save(todos);
}

// list 指令 - 顯示列表
program
  .command('list')
  .description('顯示所有待辦事項')
  .option('-c, --completed', '顯示已完成的事項')
  .action((options) => {
    UI.showTitle();
    loadTodos();

    const todos = options.completed ? manager.getCompleted() : manager.getPending();
    const allTodos = manager.getAll();

    if (!options.completed) {
      UI.showStats(manager.getStats());
    }

    UI.showTodos(todos, options.completed);
    UI.showHint(`資料檔案: ${storage.getFilePath()}`);
  });

// add 指令 - 新增待辦事項
program
  .command('add')
  .description('新增待辦事項')
  .option('-t, --title <title>', '事項標題')
  .option('-d, --description <desc>', '事項描述')
  .option('-p, --priority <level>', '優先級 (high|medium|low)', 'medium')
  .option('--due <date>', '截止日期 (YYYY-MM-DD 或 YYYY-MM-DD HH:MM)')
  .action(async (options) => {
    loadTodos();

    // 如果沒有提供標題，使用互動式輸入
    let title = options.title;
    let description = options.description;
    let priority = options.priority as Priority;
    let dueDate: Date | undefined;

    if (!title) {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'title',
          message: '請輸入事項標題:',
          validate: (input: string) => input.trim() ? true : '標題不能為空',
        },
      ]);

      title = answers.title;
    }

    if (!description) {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'description',
          message: '請輸入事項描述 (選填):',
        },
      ]);

      description = answers.description || undefined;
    }

    if (!['high', 'medium', 'low'].includes(priority)) {
      UI.showError('無效的優先級，請使用 high、medium 或 low');
      process.exit(1);
    }

    if (options.due) {
      dueDate = new Date(options.due);
      if (isNaN(dueDate.getTime())) {
        UI.showError('無效的日期格式');
        process.exit(1);
      }
    }

    // 新增待辦事項
    const todo = manager.add(
      title,
      priority as Priority,
      description,
      dueDate
    );

    saveTodos();
    UI.showSuccess(`已新增待辦事項: [${todo.id}] ${title}`);
  });

// complete 指令 - 標記完成
program
  .command('complete <id>')
  .description('標記待辦事項為已完成')
  .action((id) => {
    loadTodos();

    const success = manager.complete(parseInt(id));

    if (success) {
      saveTodos();
      const todo = manager.getById(parseInt(id));
      UI.showSuccess(`已完成: [${id}] ${todo?.title}`);
    } else {
      UI.showError(`找不到 ID 為 ${id} 的待辦事項`);
    }
  });

// uncomplete 指令 - 取消完成
program
  .command('uncomplete <id>')
  .description('取消待辦事項的完成狀態')
  .action((id) => {
    loadTodos();

    const success = manager.uncomplete(parseInt(id));

    if (success) {
      saveTodos();
      const todo = manager.getById(parseInt(id));
      UI.showSuccess(`已恢復: [${id}] ${todo?.title}`);
    } else {
      UI.showError(`找不到 ID 為 ${id} 的待辦事項`);
    }
  });

// delete 指令 - 刪除待辦事項
program
  .command('delete <id>')
  .description('刪除待辦事項')
  .action((id) => {
    loadTodos();

    const success = manager.delete(parseInt(id));

    if (success) {
      saveTodos();
      UI.showSuccess(`已刪除待辦事項: [${id}]`);
    } else {
      UI.showError(`找不到 ID 為 ${id} 的待辦事項`);
    }
  });

// clear 指令 - 清空已完成的事項
program
  .command('clear')
  .description('清空所有已完成的事項')
  .action(() => {
    loadTodos();

    const count = manager.clearCompleted();

    if (count > 0) {
      saveTodos();
      UI.showSuccess(`已清空 ${count} 個已完成的事項`);
    } else {
      UI.showWarning('沒有已完成的事項需要清空');
    }
  });

// reset 指令 - 重置所有待辦事項
program
  .command('reset')
  .description('刪除所有待辦事項（危險操作！）')
  .action(async () => {
    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: '確定要刪除所有待辦事項嗎？此操作無法恢復！',
        default: false,
      },
    ]);

    if (confirm) {
      storage.delete();
      manager.setTodos([]);
      UI.showSuccess('已重置所有待辦事項');
    } else {
      UI.showWarning('操作已取消');
    }
  });

// 顯示說明
if (process.argv.length === 2) {
  program.help();
}

// 解析參數
program.parse(process.argv);
