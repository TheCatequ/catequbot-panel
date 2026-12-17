window.__DATA__ = {
  "generated_at": "17.12 08:14",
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
        "value": "342 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 08:06",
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
        "value": "08:06"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "342 ГБ"
      }
    ],
    "log": [
      {
        "t": "03:12:37",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "03:12:37",
        "level": "ok",
        "src": "adapter",
        "text": "Connected to Telegram (polling mode)"
      },
      {
        "t": "03:12:37",
        "level": "ok",
        "src": "run",
        "text": "⚠ telegram reconnected in degraded mode (receive path not yet confirmed)"
      },
      {
        "t": "03:12:38",
        "level": "info",
        "src": "run",
        "text": "Timed out after 5.0s while disconnecting telegram adapter; continuing shutdown"
      },
      {
        "t": "03:12:40",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
      },
      {
        "t": "03:12:40",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
      },
      {
        "t": "03:12:40",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
      },
      {
        "t": "03:12:40",
        "level": "warn",
        "src": "adapter",
        "text": "Telegram menu: 60 commands registered, 50 hidden (over 60 limit). Use /help <page> for the full list."
      },
      {
        "t": "03:12:47",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "03:12:47",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
      },
      {
        "t": "08:06:02",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
      },
      {
        "t": "08:06:02",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
      },
      {
        "t": "08:06:02",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "08:06:02",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "08:09:47",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (32 chars)"
      },
      {
        "t": "08:09:47",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=32 reply_to_id=None"
      },
      {
        "t": "08:10:12",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=25.5s api_calls=2 response=600 chars"
      },
      {
        "t": "08:10:13",
        "level": "info",
        "src": "base",
        "text": "Sending response (600 chars) to 882391284"
      },
      {
        "t": "08:12:46",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (116 chars)"
      },
      {
        "t": "08:12:46",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=116 reply_to_id=None"
      }
    ],
    "ok": false
  }
};
