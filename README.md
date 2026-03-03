# CloudXact 主題開發 - Dashactyl (客製化主題)

這個專案為 CloudXact 舊版服務 (基於 Dashactyl) 的客製化主題開發範本。

**快速說明**

- 專案目的：為 CloudXact / Dashactyl 提供客製化主題與範例設定。

**開始使用**

1. 複製範本設定檔並填入你自己的值：

```bash
cp settings.example.json settings.json
# 在 Windows (PowerShell):
# Copy-Item .\settings.example.json .\settings.json
```

2. 編輯 `settings.json`，填入你的 API Key、Discord Token、Webhook、OAuth2 等值。
3. 安裝相依套件並啟動：

```bash
npm install
npm run dashactyl
```

**專案結構重點**

- `themes/`：主題檔案所在
- `assets/`：靜態資源
- `api/`：後端 API 路由
- `index.js`：啟動點
