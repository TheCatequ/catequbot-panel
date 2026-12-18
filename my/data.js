window.__DATA__ = {
  "generated_at": "18.12 11:44",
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
        "value": "343 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 11:35",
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
        "value": "11:35"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "343 ГБ"
      }
    ],
    "log": [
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
      },
      {
        "t": "11:09:48",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=34.2s api_calls=3 response=2339 chars"
      },
      {
        "t": "11:09:48",
        "level": "info",
        "src": "base",
        "text": "Sending response (2339 chars) to 882391284"
      },
      {
        "t": "11:09:55",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (51 chars)"
      },
      {
        "t": "11:09:55",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=51 reply_to_id=None"
      },
      {
        "t": "11:09:55",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (4 chars)"
      },
      {
        "t": "11:10:40",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=44.9s api_calls=6 response=704 chars"
      },
      {
        "t": "11:10:40",
        "level": "info",
        "src": "base",
        "text": "Sending response (704 chars) to 882391284"
      },
      {
        "t": "11:10:40",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=4 reply_to_id=None"
      },
      {
        "t": "11:10:54",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (8 chars)"
      },
      {
        "t": "11:11:06",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=26.4s api_calls=4 response=208 chars"
      },
      {
        "t": "11:11:07",
        "level": "info",
        "src": "base",
        "text": "Sending response (208 chars) to 882391284"
      },
      {
        "t": "11:13:36",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "11:13:36",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "11:13:47",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "11:13:47",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      }
    ],
    "ok": false
  }
};
