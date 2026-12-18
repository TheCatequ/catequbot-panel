window.__DATA__ = {
  "generated_at": "18.12 11:09",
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
    "inbound_today": 1,
    "outbound_today": 0,
    "last_reply_at": null,
    "last_reply_chars": null,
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
      "hint": "8 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "09:39:01",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError("
    },
    {
      "t": "09:39:01",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "09:53:51",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Retired the 149.154.167.220 pool after a failure past the request write"
    },
    {
      "t": "09:53:51",
      "d": "12-18",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error, scheduling reconnect: httpx.ReadError:"
    },
    {
      "t": "09:53:51",
      "d": "12-18",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: httpx.ReadError:"
    },
    {
      "t": "09:53:56",
      "d": "12-18",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 1); health pending getUpdates progress"
    },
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
    }
  ]
};
