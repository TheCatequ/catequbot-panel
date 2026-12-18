window.__DATA__ = {
  "generated_at": "18.12 12:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "4д 4ч",
    "since": "19:38:43"
  },
  "metrics": {
    "inbound_today": 5,
    "outbound_today": 4,
    "last_reply_at": "12:17",
    "last_reply_chars": 486,
    "disk_free_gb": 339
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
      "value": "339 ГБ свободно"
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
      "hint": "8 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "12:13:08",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "12:13:19",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "12:13:19",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "12:14:53",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "Agent cache idle-TTL evict: session=… (idle=3826s)"
    },
    {
      "t": "12:15:03",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "12:15:03",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "12:15:13",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "12:15:13",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "12:15:34",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "12:15:34",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "12:15:44",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "12:15:44",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "12:16:09",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=36 reply_to_id=None"
    },
    {
      "t": "12:17:07",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=57.2s api_calls=6 response=486 cha"
    },
    {
      "t": "12:17:07",
      "d": "12-18",
      "level": "info",
      "src": "base",
      "text": "Sending response (423 chars) to 882391284"
    },
    {
      "t": "12:17:07",
      "d": "12-18",
      "level": "info",
      "src": "base",
      "text": "Delivering 1 non-image MEDIA attachment(s)"
    }
  ]
};
