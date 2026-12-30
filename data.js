window.__DATA__ = {
  "generated_at": "30.12 14:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "16д 5ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 11,
    "outbound_today": 11,
    "last_reply_at": "08:03",
    "last_reply_chars": 780,
    "disk_free_gb": 332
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
      "value": "332 ГБ свободно"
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
      "t": "14:08:24",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "14:08:24",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "14:08:35",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "14:08:35",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "14:10:07",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "14:10:07",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "14:10:17",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "14:10:17",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "14:10:49",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "14:10:49",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "14:10:56",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectTimeout('')"
    },
    {
      "t": "14:10:56",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError(''))"
    },
    {
      "t": "14:10:56",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('')); 149.154.167.220 (Con"
    },
    {
      "t": "14:10:56",
      "d": "12-30",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error, scheduling reconnect: httpx.ConnectError:"
    },
    {
      "t": "14:10:56",
      "d": "12-30",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: httpx.ConnectError:"
    },
    {
      "t": "14:11:01",
      "d": "12-30",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 1); health pending getUpdates progress"
    }
  ]
};
