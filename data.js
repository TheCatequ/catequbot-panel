window.__DATA__ = {
  "generated_at": "17.12 08:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "2д 23ч",
    "since": "03:12:37"
  },
  "metrics": {
    "inbound_today": 1,
    "outbound_today": 1,
    "last_reply_at": "08:10",
    "last_reply_chars": 600,
    "disk_free_gb": 342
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
      "value": "342 ГБ свободно"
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
      "hint": "2 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "03:12:37",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "Connected to Telegram (polling mode)"
    },
    {
      "t": "03:12:37",
      "d": "12-17",
      "level": "ok",
      "src": "run",
      "text": "⚠ telegram reconnected in degraded mode (receive path not yet confirmed)"
    },
    {
      "t": "03:12:38",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "Timed out after 5.0s while disconnecting telegram adapter; continuing shutdown"
    },
    {
      "t": "03:12:40",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
    },
    {
      "t": "03:12:40",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
    },
    {
      "t": "03:12:40",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
    },
    {
      "t": "03:12:40",
      "d": "12-17",
      "level": "warn",
      "src": "adapter",
      "text": "Telegram menu: 60 commands registered, 50 hidden (over 60 limit). Use /help <page> for the full "
    },
    {
      "t": "03:12:47",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "03:12:47",
      "d": "12-17",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
    },
    {
      "t": "08:06:02",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "08:06:02",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "08:06:02",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "08:06:02",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "08:09:47",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=32 reply_to_id=None"
    },
    {
      "t": "08:10:12",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=25.5s api_calls=2 response=600 cha"
    },
    {
      "t": "08:10:13",
      "d": "12-17",
      "level": "info",
      "src": "base",
      "text": "Sending response (600 chars) to 882391284"
    }
  ]
};
