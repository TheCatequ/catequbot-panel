window.__DATA__ = {
  "generated_at": "11.12 11:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 6176,
    "uptime": "2ч 35м",
    "since": "11:33:10"
  },
  "metrics": {
    "inbound_today": 30,
    "outbound_today": 30,
    "last_reply_at": "11:00",
    "last_reply_chars": 192,
    "disk_free_gb": 345
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 6176"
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
      "value": "345 ГБ свободно"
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
      "hint": "0 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "11:33:10",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
    },
    {
      "t": "11:33:10",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "Connected to Telegram (polling mode)"
    },
    {
      "t": "11:33:10",
      "d": "12-11",
      "level": "ok",
      "src": "run",
      "text": "✓ telegram connected"
    },
    {
      "t": "11:33:11",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
    },
    {
      "t": "11:33:11",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
    },
    {
      "t": "11:33:11",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
    },
    {
      "t": "11:33:11",
      "d": "12-11",
      "level": "warn",
      "src": "adapter",
      "text": "Telegram menu: 60 commands registered, 49 hidden (over 60 limit). Use /help <page> for the full "
    },
    {
      "t": "11:33:13",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "Gateway running with 1 platform(s)"
    },
    {
      "t": "11:33:15",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "Sent home-channel startup notification to telegram:882391284"
    },
    {
      "t": "11:33:15",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "Cron scheduler will tick 5 profile(s): ['default', 'domovoy', 'girl', 'sekretar', 'study']"
    },
    {
      "t": "11:33:15",
      "d": "12-11",
      "level": "ok",
      "src": "run",
      "text": "Gateway housekeeping started (interval=60s)"
    },
    {
      "t": "11:33:20",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "kanban dispatcher: embedded in gateway (interval=60.0s)"
    },
    {
      "t": "11:37:59",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "11:37:59",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "11:38:09",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "11:38:09",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    }
  ]
};
