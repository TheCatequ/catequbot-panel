window.__DATA__ = {
  "generated_at": "25.12 04:34",
  "owner": "Я",
  "widgets": [
    {
      "id": "session",
      "type": "countdown",
      "title": "До сессии",
      "order": 10.0,
      "label": "зимняя сессия",
      "date": "2027-02-10",
      "sub": "4 предмета к сдаче"
    }
  ],
  "bot": {
    "running": true,
    "uptime": "",
    "status": [
      {
        "text": "Шлюз",
        "sub": "PID 4124",
        "value": "онлайн"
      },
      {
        "text": "Telegram",
        "sub": "нет данных",
        "value": "проблема"
      },
      {
        "text": "Очередь обновлений",
        "sub": "непрочитанных сообщений",
        "value": "0"
      },
      {
        "text": "Диск C:",
        "sub": "свободно",
        "value": "339 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 04:25",
        "value": "всё ок"
      }
    ],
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
        "name": "Очередь обновлений",
        "ok": true,
        "value": "0"
      },
      {
        "name": "Сторож",
        "ok": true,
        "value": "04:25"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "339 ГБ"
      }
    ],
    "log": [
      {
        "t": "03:51:32",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
      },
      {
        "t": "03:51:32",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
      },
      {
        "t": "03:51:32",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "03:51:32",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "04:03:47",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "04:03:47",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "04:03:57",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "04:03:57",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "04:12:24",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error, scheduling reconnect: Bad Gateway"
      },
      {
        "t": "04:12:24",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: Bad Gateway"
      },
      {
        "t": "04:12:27",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "04:12:27",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "04:12:50",
        "level": "info",
        "src": "telegram_network",
        "text": "Retired the 149.154.166.110 pool after a failure past the request write"
      },
      {
        "t": "04:12:50",
        "level": "info",
        "src": "adapter",
        "text": "Telegram polling reconnect failed: Timed out"
      },
      {
        "t": "04:12:50",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error (attempt 2/10), reconnecting in 10s. Error: Timed out"
      },
      {
        "t": "04:13:13",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "04:13:13",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling restarted after network error (attempt 2); health pending getUpdates progress"
      },
      {
        "t": "04:13:23",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "04:13:23",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "04:13:23",
        "level": "info",
        "src": "adapter",
        "text": "Telegram polling recovered: getUpdates progressing (generation 9)"
      }
    ],
    "ok": false
  }
};
