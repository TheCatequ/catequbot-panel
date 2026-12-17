window.__DATA__ = {
  "generated_at": "17.12 09:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "3д 0ч",
    "since": "03:12:37"
  },
  "metrics": {
    "inbound_today": 3,
    "outbound_today": 3,
    "last_reply_at": "08:16",
    "last_reply_chars": 1831,
    "disk_free_gb": 342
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
      "value": "342 ГБ свободно"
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
      "hint": "2 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "08:10:12",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=25.5s api_calls=2 response=600 cha"
    },
    {
      "t": "08:10:13",
      "d": "12-17",
      "level": "info",
      "src": "base",
      "text": "Sending response (600 chars) to 882391284"
    },
    {
      "t": "08:12:46",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=116 reply_to_id=None"
    },
    {
      "t": "08:14:24",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=97.4s api_calls=7 response=2459 ch"
    },
    {
      "t": "08:14:24",
      "d": "12-17",
      "level": "info",
      "src": "base",
      "text": "Sending response (2459 chars) to 882391284"
    },
    {
      "t": "08:15:47",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=27 reply_to_id=None"
    },
    {
      "t": "08:16:27",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "08:16:27",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "08:16:30",
      "d": "12-17",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=43.2s api_calls=1 response=1831 ch"
    },
    {
      "t": "08:16:30",
      "d": "12-17",
      "level": "info",
      "src": "base",
      "text": "Sending response (1831 chars) to 882391284"
    },
    {
      "t": "08:16:37",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "08:16:37",
      "d": "12-17",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:06:27",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "09:06:27",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "09:06:27",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "09:06:27",
      "d": "12-17",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
