window.__DATA__ = {
  "generated_at": "23.12 04:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "8д 20ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 0,
    "outbound_today": 0,
    "last_reply_at": null,
    "last_reply_chars": null,
    "disk_free_gb": 337
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 4124"
    },
    {
      "name": "Поллинг Telegram",
      "ok": false,
      "value": "нет данных"
    },
    {
      "name": "Профили на шлюзе",
      "ok": true,
      "value": "5 · маршрут girl"
    },
    {
      "name": "Диск C:",
      "ok": true,
      "value": "337 ГБ свободно"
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
      "hint": "3 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "04:11:29",
      "d": "12-23",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "04:11:29",
      "d": "12-23",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "04:11:39",
      "d": "12-23",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "04:11:39",
      "d": "12-23",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "04:12:59",
      "d": "12-23",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error, scheduling reconnect: Bad Gateway"
    },
    {
      "t": "04:12:59",
      "d": "12-23",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: Bad Gateway"
    },
    {
      "t": "04:13:24",
      "d": "12-23",
      "level": "info",
      "src": "telegram_network",
      "text": "Retired the 149.154.166.110 pool after a failure past the request write"
    },
    {
      "t": "04:13:24",
      "d": "12-23",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling reconnect failed: Timed out"
    },
    {
      "t": "04:13:24",
      "d": "12-23",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 2/10), reconnecting in 10s. Error: Timed out"
    },
    {
      "t": "04:13:45",
      "d": "12-23",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "04:13:45",
      "d": "12-23",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 2); health pending getUpdates progress"
    },
    {
      "t": "04:13:55",
      "d": "12-23",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling recovered: getUpdates progressing (generation 5)"
    },
    {
      "t": "04:30:51",
      "d": "12-23",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "04:30:51",
      "d": "12-23",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "04:30:51",
      "d": "12-23",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "04:30:51",
      "d": "12-23",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
