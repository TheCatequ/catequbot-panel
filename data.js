window.__DATA__ = {
  "generated_at": "17.12 19:38",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "3д 11ч",
    "since": "19:38:43"
  },
  "metrics": {
    "inbound_today": 3,
    "outbound_today": 3,
    "last_reply_at": "08:16",
    "last_reply_chars": 1831,
    "disk_free_gb": 341
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 4124"
    },
    {
      "name": "Поллинг Telegram",
      "ok": true,
      "value": "активен"
    },
    {
      "name": "Профили на шлюзе",
      "ok": true,
      "value": "5 · маршрут girl"
    },
    {
      "name": "Диск C:",
      "ok": true,
      "value": "341 ГБ свободно"
    }
  ],
  "actions": [
    {
      "id": "token",
      "title": "Сменить токен",
      "hint": "проверить → записать → переподключить",
      "kind": "danger"
    },
    {
      "id": "access",
      "title": "Доступ",
      "hint": "2 человека · 0 групп",
      "value": "allowlist"
    },
    {
      "id": "backup",
      "title": "Бэкап .env и конфига",
      "hint": "локально, с ротацией 7 дней"
    },
    {
      "id": "logs",
      "title": "Логи и диагностика",
      "hint": "4 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "19:38:41",
      "d": "12-17",
      "level": "info",
      "src": "adapter",
      "text": "Telegram fallback IPs active: 149.154.166.110, 149.154.167.220"
    },
    {
      "t": "19:38:41",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "19:38:41",
      "d": "12-17",
      "level": "info",
      "src": "adapter",
      "text": "Connecting to Telegram (attempt 1/8)…"
    },
    {
      "t": "19:38:41",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "19:38:42",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "19:38:42",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "Connected to Telegram (polling mode)"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "ok",
      "src": "run",
      "text": "⚠ telegram reconnected in degraded mode (receive path not yet confirmed)"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
    },
    {
      "t": "19:38:43",
      "d": "12-17",
      "level": "warn",
      "src": "adapter",
      "text": "Telegram menu: 60 commands registered, 50 hidden (over 60 limit). Use /help <page> for the full "
    },
    {
      "t": "19:38:45",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "Timed out after 5.0s while disconnecting telegram adapter; continuing shutdown"
    },
    {
      "t": "19:38:53",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "19:38:53",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
    }
  ]
};
