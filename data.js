window.__DATA__ = {
  "generated_at": "14.12 11:41",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 19948,
    "uptime": "3ч 26м",
    "since": "08:20:43"
  },
  "metrics": {
    "inbound_today": 7,
    "outbound_today": 8,
    "last_reply_at": "11:00",
    "last_reply_chars": 889,
    "disk_free_gb": 344
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 19948"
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
      "value": "344 ГБ свободно"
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
      "t": "10:18:17",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectTimeou"
    },
    {
      "t": "10:18:17",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "10:19:41",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "10:19:41",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectTimeout('')"
    },
    {
      "t": "10:19:51",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectTimeou"
    },
    {
      "t": "10:19:51",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "10:48:39",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "Agent cache idle-TTL evict: session=… (idle=3681s)"
    },
    {
      "t": "11:00:22",
      "d": "12-14",
      "level": "info",
      "src": "adapter",
      "text": "Cached user photo at C:\\Users\\Catequ\\AppData\\Local\\hermes\\cache\\images\\img_e89cc740f886.jpg"
    },
    {
      "t": "11:00:22",
      "d": "12-14",
      "level": "info",
      "src": "adapter",
      "text": "Flushing photo batch agent:telegram:dm:882…284:from:882391284:photo-burst with 1 image(s)"
    },
    {
      "t": "11:00:23",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=0 reply_to_id=None"
    },
    {
      "t": "11:00:41",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=18.7s api_calls=1 response=889 cha"
    },
    {
      "t": "11:00:41",
      "d": "12-14",
      "level": "info",
      "src": "base",
      "text": "Sending response (889 chars) to 882391284"
    },
    {
      "t": "11:14:33",
      "d": "12-14",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "11:14:33",
      "d": "12-14",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "11:14:33",
      "d": "12-14",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "11:14:33",
      "d": "12-14",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
