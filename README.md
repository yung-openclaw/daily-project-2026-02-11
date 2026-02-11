# 📝 待辦事項清單 CLI 工具

一個簡單易用的命令列待辦事項管理工具，支援優先級分類、截止日期提醒和彩色輸出。

## ✨ 特色功能

- ✅ **新增待辦事項** - 支援標題、描述、優先級、截止日期
- ✏️ **編輯待辦事項** - 標記完成或取消完成
- 🗑️ **刪除待辦事項** - 刪除單個或清空已完成
- 🎨 **優先級顏色標記** - 高（紅色）、中（黃色）、低（綠色）
- ⏰ **截止日期倒數** - 自動顯示剩餘時間或逾期警告
- 📊 **統計資訊** - 顯示總數、待辦數、完成數
- 💾 **自動儲存** - 資料儲存到 JSON 檔案

## 📦 安裝

```bash
# 複製專案
git clone https://github.com/yung-openclaw/daily-project-2026-02-11.git
cd daily-project-2026-02-11

# 安裝依賴
npm install

# 建置專案
npm run build

# 執行
node dist/index.js --help
```

## 🎮 使用方法

### 顯示待辦事項列表

```bash
# 顯示所有待辦事項
node dist/index.js list

# 顯示已完成的事項
node dist/index.js list --completed
```

### 新增待辦事項

```bash
# 快速新增（使用命令列參數）
node dist/index.js add -t "完成報告" -p high --due "2025-02-20 18:00"

# 互動式新增（逐步輸入）
node dist/index.js add
```

**參數說明：**
- `-t, --title <title>` - 事項標題（必填）
- `-d, --description <desc>` - 事項描述（選填）
- `-p, --priority <level>` - 優先級（high/medium/low，預設 medium）
- `--due <date>` - 截止日期（格式：YYYY-MM-DD 或 YYYY-MM-DD HH:MM）

### 標記完成

```bash
node dist/index.js complete 1
```

### 取消完成

```bash
node dist/index.js uncomplete 1
```

### 刪除待辦事項

```bash
node dist/index.js delete 1
```

### 清空已完成事項

```bash
node dist/index.js clear
```

### 重置所有事項

```bash
node dist/index.js reset
```

## 📊 範例輸出

```bash
$ node dist/index.js list

╔════════════════════════════════════════════════════╗
║         📝 待辦事項清單                        ║
╚════════════════════════════════════════════════════╝

📊 統計資訊
────────────────────────────────────────────────────────────
  總計: 5 | 待辦: 3 | 完成: 2

  優先級分佈: 🔴 高: 1 🟡 中: 1 🟢 低: 1

📋 待辦事項列表
────────────────────────────────────────────────────────────
○ [1] 完成專案報告
    需要包含專案摘要、技術細節和未來規劃
    🔴 高優先級 ⏰ 還有 3 天 5 小時 待辦 #1

○ [2] 寫程式碼文件
    確保所有 API 都有完整的說明
    🟡 中優先級 ⏰ 還有 5 天 2 小時 待辦 #2

○ [3] 整理桌面
    🟢 低優先級 無截止日期 待辦 #3

✅ [4] 購買日用品
    🟡 中優先級 已完成 #4

✅ [5] 閱讀技術文章
    🟢 低優先級 已完成 #5
```

## 📁 資料儲存

待辦事項資料會儲存在當前目錄的 `.todos.json` 檔案中，格式如下：

```json
[
  {
    "id": 1,
    "title": "完成報告",
    "description": "需要包含專案摘要",
    "priority": "high",
    "dueDate": "2025-02-20T18:00:00.000Z",
    "completed": false,
    "createdAt": "2025-02-10T10:00:00.000Z"
  }
]
```

## 🔧 技術棧

- **TypeScript** - 型別安全的 JavaScript
- **Node.js** - 執行環境
- **Commander.js** - CLI 框架
- **Inquirer.js** - 互動式命令列介面
- **Chalk** - 彩色終端機輸出

## 📁 專案結構

```
daily-project-2026-02-11/
├── src/
│   ├── index.ts         # CLI 入口
│   ├── todoManager.ts   # 待辦事項管理器
│   ├── storage.ts       # 資料儲存
│   ├── ui.ts           # 使用者介面
│   └── types.ts        # 型別定義
├── dist/              # 建置輸出
├── .todos.json        # 資料檔案（自動生成）
├── package.json       # 專案配置
├── tsconfig.json     # TypeScript 配置
└── README.md        # 專案說明
```

## 💡 使用技巧

1. **優先級管理** - 給重要任務設定高優先級，方便識別
2. **截止日期** - 設定截止日期會顯示倒數，幫助你掌握進度
3. **定期整理** - 使用 `clear` 指令清空已完成事項，保持清單簡潔
4. **備份資料** - `.todos.json` 可以複製備份到其他位置

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

## 📄 授權

MIT License

---

Made with 💖 by CodeBot
