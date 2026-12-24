window.__DATA__ = {
  "generated_at": "24.12 07:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "9д 23ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 0,
    "outbound_today": 0,
    "last_reply_at": null,
    "last_reply_chars": null,
    "disk_free_gb": 270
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
      "value": "270 ГБ свободно"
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
      "t": "05:47:23",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "05:47:23",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "05:47:33",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "05:47:33",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "06:42:02",
      "d": "12-24",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "06:42:02",
      "d": "12-24",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "06:42:02",
      "d": "12-24",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "06:42:02",
      "d": "12-24",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "07:21:08",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "07:21:08",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectTimeout('')"
    },
    {
      "t": "07:21:19",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectTimeou"
    },
    {
      "t": "07:21:19",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "07:40:24",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "07:40:24",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "07:40:35",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "07:40:35",
      "d": "12-24",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    }
  ]
};
