window.__DATA__ = {
  "generated_at": "31.12 15:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "17д 7ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 0,
    "outbound_today": 0,
    "last_reply_at": null,
    "last_reply_chars": null,
    "disk_free_gb": 331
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
      "value": "331 ГБ свободно"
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
      "hint": "11 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "15:36:18",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "15:36:18",
      "d": "12-31",
      "level": "info",
      "src": "adapter",
      "text": "Connect attempt 3/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 4"
    },
    {
      "t": "15:36:22",
      "d": "12-31",
      "level": "info",
      "src": "adapter",
      "text": "Connecting to Telegram (attempt 4/8)…"
    },
    {
      "t": "15:36:22",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "15:36:22",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "15:36:22",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
    },
    {
      "t": "15:36:22",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "15:36:22",
      "d": "12-31",
      "level": "info",
      "src": "adapter",
      "text": "Connect attempt 4/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 8"
    },
    {
      "t": "15:36:30",
      "d": "12-31",
      "level": "info",
      "src": "adapter",
      "text": "Connecting to Telegram (attempt 5/8)…"
    },
    {
      "t": "15:36:30",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "15:36:30",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "15:36:30",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
    },
    {
      "t": "15:36:30",
      "d": "12-31",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "15:36:30",
      "d": "12-31",
      "level": "info",
      "src": "adapter",
      "text": "Connect attempt 5/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 1"
    },
    {
      "t": "15:36:45",
      "d": "12-31",
      "level": "ok",
      "src": "adapter",
      "text": "Disconnected from Telegram"
    },
    {
      "t": "15:36:45",
      "d": "12-31",
      "level": "bad",
      "src": "run",
      "text": "Reconnect telegram error: telegram connect timed out after 30s, next retry in 300s"
    }
  ]
};
