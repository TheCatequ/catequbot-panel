window.__DATA__ = {
  "generated_at": "30.12 08:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "16д 0ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 11,
    "outbound_today": 11,
    "last_reply_at": "08:03",
    "last_reply_chars": 780,
    "disk_free_gb": 333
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
      "value": "333 ГБ свободно"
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
      "t": "08:21:02",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
    },
    {
      "t": "08:21:02",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts f"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling reconnect failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed"
    },
    {
      "t": "08:21:06",
      "d": "12-30",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 2/10), reconnecting in 10s. Error: httpx.ConnectError: [Errno 11"
    },
    {
      "t": "08:21:16",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError"
    },
    {
      "t": "08:21:16",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "08:21:16",
      "d": "12-30",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 2); health pending getUpdates progress"
    },
    {
      "t": "08:21:26",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError"
    },
    {
      "t": "08:21:26",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "08:21:26",
      "d": "12-30",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling recovered: getUpdates progressing (generation 12)"
    },
    {
      "t": "08:33:24",
      "d": "12-30",
      "level": "info",
      "src": "run",
      "text": "Cache-expiry offload: session=…"
    }
  ]
};
