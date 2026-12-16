window.__DATA__ = {
  "generated_at": "16.12 07:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "1д 23ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 1,
    "outbound_today": 1,
    "last_reply_at": "07:26",
    "last_reply_chars": 563,
    "disk_free_gb": 346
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
      "value": "346 ГБ свободно"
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
      "t": "07:15:37",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "07:21:22",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "07:21:22",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "07:21:32",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "07:21:32",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "07:23:05",
      "d": "12-16",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=126 reply_to_id=None"
    },
    {
      "t": "07:26:26",
      "d": "12-16",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=201.4s api_calls=13 response=563 c"
    },
    {
      "t": "07:26:27",
      "d": "12-16",
      "level": "info",
      "src": "base",
      "text": "Sending response (563 chars) to 882391284"
    },
    {
      "t": "07:31:22",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "07:31:22",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "07:31:32",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "07:31:32",
      "d": "12-16",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "07:34:40",
      "d": "12-16",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "07:34:40",
      "d": "12-16",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "07:34:40",
      "d": "12-16",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "07:34:40",
      "d": "12-16",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
