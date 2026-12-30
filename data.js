window.__DATA__ = {
  "generated_at": "30.12 10:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "16д 1ч",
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
      "t": "09:37:37",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "09:37:37",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "09:37:43",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "09:37:53",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via api.telegram.org after 149.154.166.110 failed: ConnectError"
    },
    {
      "t": "09:48:03",
      "d": "12-30",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "09:48:03",
      "d": "12-30",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "09:48:03",
      "d": "12-30",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "09:48:03",
      "d": "12-30",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "09:59:24",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path api.telegram.org failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "09:59:24",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Dual-stack api.telegram.org path failed (ConnectError(''))"
    },
    {
      "t": "09:59:34",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError"
    },
    {
      "t": "09:59:34",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "10:01:05",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "10:01:05",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "10:01:15",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "10:01:15",
      "d": "12-30",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    }
  ]
};
