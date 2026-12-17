window.__DATA__ = {
  "generated_at": "17.12 19:38",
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
        "value": "341 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 19:38",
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
        "value": "19:38"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "341 ГБ"
      }
    ],
    "log": [
      {
        "t": "19:38:40",
        "level": "info",
        "src": "run",
        "text": "telegram queued for background reconnection"
      },
      {
        "t": "19:38:41",
        "level": "info",
        "src": "run",
        "text": "Reconnecting telegram (attempt 1)..."
      },
      {
        "t": "19:38:41",
        "level": "info",
        "src": "adapter",
        "text": "Discovering Telegram API fallback IPs via DNS-over-HTTPS…"
      },
      {
        "t": "19:38:41",
        "level": "info",
        "src": "adapter",
        "text": "Auto-discovered Telegram fallback IPs: 149.154.166.110, 149.154.167.220"
      },
      {
        "t": "19:38:41",
        "level": "info",
        "src": "adapter",
        "text": "Telegram fallback IPs active: 149.154.166.110, 149.154.167.220"
      },
      {
        "t": "19:38:41",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
      },
      {
        "t": "19:38:41",
        "level": "info",
        "src": "adapter",
        "text": "Connecting to Telegram (attempt 1/8)…"
      },
      {
        "t": "19:38:41",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
      },
      {
        "t": "19:38:42",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "19:38:42",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "19:38:43",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "19:38:43",
        "level": "ok",
        "src": "adapter",
        "text": "Connected to Telegram (polling mode)"
      },
      {
        "t": "19:38:43",
        "level": "ok",
        "src": "run",
        "text": "⚠ telegram reconnected in degraded mode (receive path not yet confirmed)"
      },
      {
        "t": "19:38:43",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
      },
      {
        "t": "19:38:43",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
      },
      {
        "t": "19:38:43",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
      },
      {
        "t": "19:38:43",
        "level": "warn",
        "src": "adapter",
        "text": "Telegram menu: 60 commands registered, 50 hidden (over 60 limit). Use /help <page> for the full list."
      },
      {
        "t": "19:38:45",
        "level": "info",
        "src": "run",
        "text": "Timed out after 5.0s while disconnecting telegram adapter; continuing shutdown"
      },
      {
        "t": "19:38:53",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "19:38:53",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
      }
    ],
    "ok": false
  }
};
