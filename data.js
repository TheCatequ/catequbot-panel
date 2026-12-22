window.__DATA__ = {
  "generated_at": "22.12 12:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": false,
    "polling": false,
    "pid": 4124,
    "uptime": "8д 3ч",
    "since": null
  },
  "metrics": {
    "inbound_today": 2,
    "outbound_today": 2,
    "last_reply_at": "11:46",
    "last_reply_chars": 991,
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
      "hint": "0 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "11:14:08",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
    },
    {
      "t": "11:14:19",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError("
    },
    {
      "t": "11:14:19",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "11:22:58",
      "d": "12-22",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "11:22:58",
      "d": "12-22",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "11:22:58",
      "d": "12-22",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "11:22:58",
      "d": "12-22",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "11:41:35",
      "d": "12-22",
      "level": "info",
      "src": "adapter",
      "text": "Cached user photo at C:\\Users\\Catequ\\AppData\\Local\\hermes\\cache\\images\\img_dc755782052c.jpg"
    },
    {
      "t": "11:41:35",
      "d": "12-22",
      "level": "info",
      "src": "adapter",
      "text": "Flushing photo batch agent:telegram:dm:882…284:from:882391284:photo-burst with 1 image(s)"
    },
    {
      "t": "11:41:36",
      "d": "12-22",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=0 reply_to_id=None"
    },
    {
      "t": "11:46:19",
      "d": "12-22",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=283.2s api_calls=5 response=991 ch"
    },
    {
      "t": "11:46:19",
      "d": "12-22",
      "level": "info",
      "src": "base",
      "text": "Sending response (991 chars) to 882391284"
    },
    {
      "t": "12:03:15",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "12:03:15",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
    },
    {
      "t": "12:03:26",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "12:03:26",
      "d": "12-22",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    }
  ]
};
