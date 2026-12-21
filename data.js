window.__DATA__ = {
  "generated_at": "21.12 09:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "7д 0ч",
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
      "t": "08:14:35",
      "d": "12-21",
      "level": "bad",
      "src": "run",
      "text": "Exec approval text prompt send (success=True, outcome=sent, message_id=7d191eea65be4b82bf47b4579"
    },
    {
      "t": "08:24:07",
      "d": "12-21",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=8 reply_to_id=None"
    },
    {
      "t": "08:24:21",
      "d": "12-21",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=13.3s api_calls=1 response=12 char"
    },
    {
      "t": "08:24:21",
      "d": "12-21",
      "level": "info",
      "src": "base",
      "text": "Sending response (12 chars) to 882391284"
    },
    {
      "t": "09:02:00",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "09:02:00",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "09:02:10",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "09:02:10",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:05:03",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "09:05:03",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "09:05:13",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "09:05:13",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:06:58",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "09:06:58",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "09:07:08",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "09:07:08",
      "d": "12-21",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    }
  ]
};
