window.__DATA__ = {
  "generated_at": "18.12 11:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "4д 2ч",
    "since": "19:38:43"
  },
  "metrics": {
    "inbound_today": 4,
    "outbound_today": 2,
    "last_reply_at": "11:10",
    "last_reply_chars": 704,
    "disk_free_gb": 343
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
      "value": "343 ГБ свободно"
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
      "t": "09:54:06",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:54:06",
      "d": "12-18",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling recovered: getUpdates progressing (generation 3)"
    },
    {
      "t": "11:09:09",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Retired the 149.154.166.110 pool after a failure past the request write"
    },
    {
      "t": "11:09:12",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "11:09:12",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "11:09:12",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "11:09:13",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "11:09:13",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "11:09:13",
      "d": "12-18",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling heartbeat: 1 update(s) queued but not consumed (stuck probe 1/2)"
    },
    {
      "t": "11:09:14",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=89 reply_to_id=None"
    },
    {
      "t": "11:09:48",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=34.2s api_calls=3 response=2339 ch"
    },
    {
      "t": "11:09:48",
      "d": "12-18",
      "level": "info",
      "src": "base",
      "text": "Sending response (2339 chars) to 882391284"
    },
    {
      "t": "11:09:55",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=51 reply_to_id=None"
    },
    {
      "t": "11:10:40",
      "d": "12-18",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=44.9s api_calls=6 response=704 cha"
    },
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
    }
  ]
};
