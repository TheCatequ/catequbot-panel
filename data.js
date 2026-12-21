window.__DATA__ = {
  "generated_at": "21.12 10:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "7д 1ч",
    "since": "03:29:48"
  },
  "metrics": {
    "inbound_today": 1,
    "outbound_today": 1,
    "last_reply_at": "08:24",
    "last_reply_chars": 12,
    "disk_free_gb": 343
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
      "value": "343 ГБ свободно"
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
      "hint": "13 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "09:35:19",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "09:35:19",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:55:14",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Retired the 149.154.166.110 pool after a failure past the request write"
    },
    {
      "t": "09:55:14",
      "d": "12-21",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error, scheduling reconnect: httpx.ReadError:"
    },
    {
      "t": "09:55:14",
      "d": "12-21",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: httpx.ReadError:"
    },
    {
      "t": "09:55:19",
      "d": "12-21",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 1); health pending getUpdates progress"
    },
    {
      "t": "09:55:30",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:55:30",
      "d": "12-21",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling recovered: getUpdates progressing (generation 2)"
    },
    {
      "t": "10:07:13",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "10:07:13",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "10:07:23",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "10:07:23",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "10:08:17",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "10:08:17",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "10:08:17",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "10:08:17",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    }
  ]
};
