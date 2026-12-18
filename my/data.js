window.__DATA__ = {
  "generated_at": "18.12 11:09",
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
        "sub": "последняя проверка 09:55",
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
        "value": "09:55"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "342 ГБ"
      }
    ],
    "log": [
      {
        "t": "09:34:56",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "09:38:51",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "09:38:51",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "09:39:01",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "09:39:01",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "09:53:51",
        "level": "info",
        "src": "telegram_network",
        "text": "Retired the 149.154.167.220 pool after a failure past the request write"
      },
      {
        "t": "09:53:51",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error, scheduling reconnect: httpx.ReadError:"
      },
      {
        "t": "09:53:51",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: httpx.ReadError:"
      },
      {
        "t": "09:53:56",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling restarted after network error (attempt 1); health pending getUpdates progress"
      },
      {
        "t": "09:54:06",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "09:54:06",
        "level": "info",
        "src": "adapter",
        "text": "Telegram polling recovered: getUpdates progressing (generation 3)"
      },
      {
        "t": "11:09:09",
        "level": "info",
        "src": "telegram_network",
        "text": "Retired the 149.154.166.110 pool after a failure past the request write"
      },
      {
        "t": "11:09:12",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "11:09:12",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
      },
      {
        "t": "11:09:12",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
      },
      {
        "t": "11:09:13",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "11:09:13",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "11:09:13",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (89 chars)"
      },
      {
        "t": "11:09:13",
        "level": "info",
        "src": "adapter",
        "text": "Telegram polling heartbeat: 1 update(s) queued but not consumed (stuck probe 1/2)"
      },
      {
        "t": "11:09:14",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=89 reply_to_id=None"
      }
    ],
    "ok": false
  }
};
