window.__DATA__ = {
  "generated_at": "11.12 09:44",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 14508,
    "uptime": "0ч 39м",
    "since": "09:30:31"
  },
  "metrics": {
    "inbound_today": 5,
    "outbound_today": 3,
    "last_reply_at": "08:58",
    "last_reply_chars": 18,
    "disk_free_gb": 352
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 14508"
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
      "value": "352 ГБ свободно"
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
      "t": "09:30:20",
      "d": "12-11",
      "level": "info",
      "src": "adapter",
      "text": "Telegram fallback IPs active: 149.154.166.110, 149.154.167.220"
    },
    {
      "t": "09:30:20",
      "d": "12-11",
      "level": "info",
      "src": "adapter",
      "text": "Connecting to Telegram (attempt 1/8)…"
    },
    {
      "t": "09:30:21",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:30:21",
      "d": "12-11",
      "level": "info",
      "src": "adapter",
      "text": "Cold boot: preserving Telegram updates queued while offline (platforms.telegram.extra.drop_pendi"
    },
    {
      "t": "09:30:31",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:30:31",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
    },
    {
      "t": "09:30:31",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "Connected to Telegram (polling mode)"
    },
    {
      "t": "09:30:31",
      "d": "12-11",
      "level": "ok",
      "src": "run",
      "text": "✓ telegram connected"
    },
    {
      "t": "09:30:33",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
    },
    {
      "t": "09:30:33",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
    },
    {
      "t": "09:30:34",
      "d": "12-11",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
    },
    {
      "t": "09:30:34",
      "d": "12-11",
      "level": "warn",
      "src": "adapter",
      "text": "Telegram menu: 60 commands registered, 49 hidden (over 60 limit). Use /help <page> for the full "
    },
    {
      "t": "09:30:48",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "Gateway running with 1 platform(s)"
    },
    {
      "t": "09:30:50",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "Cron scheduler will tick 5 profile(s): ['default', 'domovoy', 'girl', 'sekretar', 'study']"
    },
    {
      "t": "09:30:50",
      "d": "12-11",
      "level": "ok",
      "src": "run",
      "text": "Gateway housekeeping started (interval=60s)"
    },
    {
      "t": "09:30:55",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "kanban dispatcher: embedded in gateway (interval=60.0s)"
    }
  ]
};
