window.__DATA__ = {
  "generated_at": "14.12 21:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 19948,
    "uptime": "12ч 56м",
    "since": null
  },
  "metrics": {
    "inbound_today": 8,
    "outbound_today": 9,
    "last_reply_at": "18:26",
    "last_reply_chars": 1174,
    "disk_free_gb": 351
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 19948"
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
      "value": "351 ГБ свободно"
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
      "hint": "0 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "20:55:50",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "20:55:50",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "21:01:25",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "21:01:25",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "21:01:35",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "21:01:35",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "21:05:58",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "21:05:58",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "21:06:06",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "21:06:16",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via api.telegram.org after 149.154.166.110 failed: ConnectTimeo"
    },
    {
      "t": "21:09:41",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "21:09:41",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "21:09:49",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "21:09:49",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via api.telegram.org after 149.154.166.110 failed: ConnectTimeo"
    },
    {
      "t": "21:11:01",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path api.telegram.org failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "21:11:01",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError(''))"
    }
  ]
};
