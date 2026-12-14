window.__DATA__ = {
  "generated_at": "14.12 09:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 19948,
    "uptime": "0ч 56м",
    "since": "08:20:43"
  },
  "metrics": {
    "inbound_today": 5,
    "outbound_today": 6,
    "last_reply_at": "08:35",
    "last_reply_chars": 109,
    "disk_free_gb": 344
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 19948"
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
      "value": "344 ГБ свободно"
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
      "hint": "5 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "08:32:11",
      "d": "12-14",
      "level": "info",
      "src": "base",
      "text": "Sending response (139 chars) to 882391284"
    },
    {
      "t": "08:33:42",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=22 reply_to_id=None"
    },
    {
      "t": "08:35:55",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=133.1s api_calls=4 response=109 ch"
    },
    {
      "t": "08:35:55",
      "d": "12-14",
      "level": "info",
      "src": "base",
      "text": "Sending response (109 chars) to 882391284"
    },
    {
      "t": "08:43:22",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "08:43:22",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "08:43:33",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "08:43:33",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "08:47:51",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "08:47:51",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "08:47:52",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "08:47:52",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:10:36",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "09:10:36",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectTimeout('')"
    },
    {
      "t": "09:10:46",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectTimeou"
    },
    {
      "t": "09:10:46",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    }
  ]
};
