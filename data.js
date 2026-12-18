window.__DATA__ = {
  "generated_at": "18.12 12:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "4д 3ч",
    "since": "19:38:43"
  },
  "metrics": {
    "inbound_today": 4,
    "outbound_today": 3,
    "last_reply_at": "11:11",
    "last_reply_chars": 208,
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
      "t": "11:10:40",
      "d": "12-18",
      "level": "info",
      "src": "base",
      "text": "Sending response (704 chars) to 882391284"
    },
    {
      "t": "11:10:40",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=4 reply_to_id=None"
    },
    {
      "t": "11:11:06",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=26.4s api_calls=4 response=208 cha"
    },
    {
      "t": "11:11:07",
      "d": "12-18",
      "level": "info",
      "src": "base",
      "text": "Sending response (208 chars) to 882391284"
    },
    {
      "t": "11:13:36",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "11:13:36",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "11:13:47",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "11:13:47",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "12:08:29",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "12:08:29",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "12:08:30",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "12:08:30",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "12:09:41",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "12:09:41",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "12:09:41",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "12:09:41",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
