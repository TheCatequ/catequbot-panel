window.__DATA__ = {
  "generated_at": "18.12 08:11",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 4124,
    "uptime": "3д 23ч",
    "since": "19:38:43"
  },
  "metrics": {
    "inbound_today": 0,
    "outbound_today": 0,
    "last_reply_at": null,
    "last_reply_chars": null,
    "disk_free_gb": 341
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
      "value": "341 ГБ свободно"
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
      "hint": "6 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "03:10:59",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "03:10:59",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "03:10:59",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    },
    {
      "t": "03:11:17",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
    },
    {
      "t": "03:11:17",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
    },
    {
      "t": "03:11:17",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API connect budget exhausted before all paths were tried: 149.154.166.110 (ConnectTimeo"
    },
    {
      "t": "03:11:17",
      "d": "12-18",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram polling degraded (heartbeat probe); gateway stays alive and will retry. Error: Timed ou"
    },
    {
      "t": "03:11:17",
      "d": "12-18",
      "level": "bad",
      "src": "adapter",
      "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: Timed out"
    },
    {
      "t": "03:11:22",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.166.110 failed: ConnectTimeou"
    },
    {
      "t": "03:11:22",
      "d": "12-18",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "03:11:22",
      "d": "12-18",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling restarted after network error (attempt 1); health pending getUpdates progress"
    },
    {
      "t": "08:03:43",
      "d": "12-18",
      "level": "info",
      "src": "adapter",
      "text": "Telegram polling recovered: getUpdates progressing (generation 2)"
    },
    {
      "t": "08:03:51",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
    },
    {
      "t": "08:03:51",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
    },
    {
      "t": "08:03:51",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
    },
    {
      "t": "08:03:51",
      "d": "12-18",
      "level": "ok",
      "src": "run_housekeeping_disk",
      "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
    }
  ]
};
