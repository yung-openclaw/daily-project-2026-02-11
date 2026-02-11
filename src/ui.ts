import chalk from 'chalk';
import { Todo, Priority } from './types';

export class UI {
  // 顯示標題
  static showTitle(): void {
    console.log(chalk.cyan.bold(`
╔════════════════════════════════════════════════════╗
║         📝 待辦事項清單                        ║
╚════════════════════════════════════════════════════╝
`));
  }

  // 顯示統計資訊
  static showStats(stats: any): void {
    console.log(chalk.yellow.bold('\n📊 統計資訊'));
    console.log(chalk.gray('─'.repeat(60)));
    console.log(
      `  總計: ${chalk.bold(stats.total)} | 待辦: ${chalk.red.bold(
        stats.pending
      )} | 完成: ${chalk.green.bold(stats.completed)}`
    );
    console.log('');
    console.log(
      `  優先級分佈: ${chalk.red.bold(
        `🔴 高: ${stats.byPriority.high}`
      )} ${chalk.yellow.bold(
        `🟡 中: ${stats.byPriority.medium}`
      )} ${chalk.green.bold(`🟢 低: ${stats.byPriority.low}`)}`
    );
  }

  // 顯示待辦事項列表
  static showTodos(todos: Todo[], showCompleted: boolean = false): void {
    if (todos.length === 0) {
      console.log(chalk.gray('\n  沒有待辦事項 🎉'));
      return;
    }

    console.log(chalk.cyan.bold('\n📋 待辦事項列表'));
    console.log(chalk.gray('─'.repeat(60)));

    todos.forEach((todo, index) => {
      const { prefix, statusColor, statusText } = this.getStatusInfo(todo);
      const priorityInfo = this.getPriorityInfo(todo.priority);
      const timeInfo = this.getTimeInfo(todo);

      console.log(
        `${statusColor(prefix)} ${chalk.bold(`[${todo.id}]`)} ${chalk.white(
          todo.title
        )}`
      );

      if (todo.description) {
        console.log(`    ${chalk.gray(todo.description)}`);
      }

      console.log(
        `    ${priorityInfo} ${timeInfo} ${chalk.dim(
          statusText
        )} ${chalk.gray(`#${index + 1}`)}`
      );

      console.log('');
    });
  }

  // 獲取狀態資訊
  private static getStatusInfo(todo: Todo): {
    prefix: string;
    statusColor: any;
    statusText: string;
  } {
    if (todo.completed) {
      return {
        prefix: '✓',
        statusColor: chalk.green.bold,
        statusText: '已完成',
      };
    }
    return {
      prefix: '○',
      statusColor: chalk.red.bold,
      statusText: '待辦',
    };
  }

  // 獲取優先級資訊
  private static getPriorityInfo(priority: Priority): string {
    switch (priority) {
      case Priority.HIGH:
        return chalk.red.bold('🔴 高優先級');
      case Priority.MEDIUM:
        return chalk.yellow.bold('🟡 中優先級');
      case Priority.LOW:
        return chalk.green.bold('🟢 低優先級');
      default:
        return '○';
    }
  }

  // 獲取時間資訊
  private static getTimeInfo(todo: Todo): string {
    if (!todo.dueDate) {
      return chalk.gray('無截止日期');
    }

    const now = new Date();
    const diff = todo.dueDate.getTime() - now.getTime();

    // 已過期
    if (diff < 0) {
      const overdueDays = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
      if (overdueDays > 0) {
        return chalk.red.bold(`⚠️ 已過期 ${overdueDays} 天`);
      }
      const overdueHours = Math.floor(Math.abs(diff) / (1000 * 60 * 60));
      return chalk.red.bold(`⚠️ 已過期 ${overdueHours} 小時`);
    }

    // 計算剩餘時間
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) {
      return chalk.yellow(`⏰ 還有 ${days} 天 ${hours} 小時`);
    }
    if (hours > 0) {
      return chalk.yellow(`⏰ 還有 ${hours} 小時 ${minutes} 分鐘`);
    }
    if (minutes > 0) {
      return chalk.hex('#FFA500')(`⏰ 還有 ${minutes} 分鐘`);
    }

    return chalk.red('⏰ 馬上到期！');
  }

  // 顯示成功訊息
  static showSuccess(message: string): void {
    console.log(chalk.green.bold(`\n✅ ${message}`));
  }

  // 顯示錯誤訊息
  static showError(message: string): void {
    console.log(chalk.red.bold(`\n❌ ${message}`));
  }

  // 顯示警告訊息
  static showWarning(message: string): void {
    console.log(chalk.yellow.bold(`\n⚠️ ${message}`));
  }

  // 顯示提示訊息
  static showHint(message: string): void {
    console.log(chalk.gray(`\n💡 ${message}`));
  }

  // 顯示分隔線
  static showSeparator(): void {
    console.log(chalk.gray('─'.repeat(60)));
  }
}
