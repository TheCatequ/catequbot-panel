window.__DATA__ = {
  "generated_at": "11.12 08:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 10428,
    "uptime": "11ч 32м",
    "since": "08:13:05"
  },
  "metrics": {
    "inbound_today": 2,
    "outbound_today": 2,
    "last_reply_at": "08:16",
    "last_reply_chars": 56,
    "disk_free_gb": 353
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 10428"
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
      "value": "353 ГБ свободно"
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
      "hint": "7 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "08:14:57",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "08:16:31",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=198.6s api_calls=11 response=792 c"
    },
    {
      "t": "08:16:31",
      "d": "12-11",
      "level": "info",
      "src": "base",
      "text": "Sending response (716 chars) to 882391284"
    },
    {
      "t": "08:16:31",
      "d": "12-11",
      "level": "info",
      "src": "base",
      "text": "Delivering 1 non-image MEDIA attachment(s)"
    },
    {
      "t": "08:16:44",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=11 reply_to_id=None"
    },
    {
      "t": "08:16:47",
      "d": "12-11",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=2.4s api_calls=1 response=56 chars"
    },
    {
      "t": "08:16:47",
      "d": "12-11",
      "level": "info",
      "src": "base",
      "text": "Sending response (56 chars) to 882391284"
    },
    {
      "t": "08:19:10",
      "d": "12-11",
      "level": "bad",
      "src": "run",
      "text": "Exec approval text prompt send (success=True, outcome=sent, message_id=558ac64168f4431fa48c71670"
    },
    {
      "t": "08:32:14",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "08:32:14",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectTimeout('')"
    },
    {
      "t": "08:32:24",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectTimeou"
    },
    {
      "t": "08:32:24",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "08:37:51",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "08:37:51",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "08:38:01",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "08:38:01",
      "d": "12-11",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    }
  ]
};
