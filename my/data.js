window.__DATA__ = {
  "generated_at": "21.12 09:04",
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
        "sub": "последняя проверка 08:55",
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
        "value": "08:55"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "342 ГБ"
      }
    ],
    "log": [
      {
        "t": "03:29:49",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "03:29:50",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
      },
      {
        "t": "03:29:50",
        "level": "warn",
        "src": "adapter",
        "text": "Telegram menu: 60 commands registered, 50 hidden (over 60 limit). Use /help <page> for the full list."
      },
      {
        "t": "03:29:50",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "03:29:51",
        "level": "info",
        "src": "run",
        "text": "Timed out after 5.0s while disconnecting telegram adapter; continuing shutdown"
      },
      {
        "t": "08:11:02",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "08:11:02",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
      },
      {
        "t": "08:11:07",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
      },
      {
        "t": "08:11:07",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
      },
      {
        "t": "08:11:07",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "08:11:07",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "08:14:35",
        "level": "bad",
        "src": "run",
        "text": "Exec approval text prompt send (success=True, outcome=sent, message_id=7d191eea65be4b82bf47b457924be3e1, error=None, req"
      },
      {
        "t": "08:24:07",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (8 chars)"
      },
      {
        "t": "08:24:07",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=8 reply_to_id=None"
      },
      {
        "t": "08:24:21",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=13.3s api_calls=1 response=12 chars"
      },
      {
        "t": "08:24:21",
        "level": "info",
        "src": "base",
        "text": "Sending response (12 chars) to 882391284"
      },
      {
        "t": "09:02:00",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "09:02:00",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
      },
      {
        "t": "09:02:10",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeout('')"
      },
      {
        "t": "09:02:10",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      }
    ],
    "ok": false
  }
};
