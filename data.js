window.__DATA__ = {
  "generated_at": "21.12 00:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "6д 16ч",
    "since": "19:38:43"
  },
  "metrics": {
    "inbound_today": 0,
    "outbound_today": 0,
    "last_reply_at": null,
    "last_reply_chars": null,
    "disk_free_gb": 340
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
      "value": "340 ГБ свободно"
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
      "hint": "12 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "03:29:15",
      "d": "12-20",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "03:29:15",
      "d": "12-20",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "03:29:15",
      "d": "12-20",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
    },
    {
      "t": "03:29:15",
      "d": "12-20",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "03:29:15",
      "d": "12-20",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling reconnect failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed"
    },
    {
      "t": "03:29:15",
      "d": "12-20",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 3/10), reconnecting in 20s. Error: httpx.ConnectError: [Errno 11"
    },
    {
      "t": "00:38:00",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError"
    },
    {
      "t": "00:38:00",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "00:38:00",
      "d": "12-21",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 3); health pending getUpdates progress"
    },
    {
      "t": "00:38:11",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError"
    },
    {
      "t": "00:38:11",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "00:38:11",
      "d": "12-21",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling recovered: getUpdates progressing (generation 6)"
    },
    {
      "t": "00:38:44",
      "d": "12-21",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "00:38:44",
      "d": "12-21",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "00:38:44",
      "d": "12-21",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "00:38:44",
      "d": "12-21",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
