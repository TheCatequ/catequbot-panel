window.__DATA__ = {
  "generated_at": "30.12 17:14",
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
        "value": "331 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 17:05",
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
        "value": "17:05"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "331 ГБ"
      }
    ],
    "log": [
      {
        "t": "17:03:18",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectTimeout(''))"
      },
      {
        "t": "17:03:18",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectTimeout('')); 149.154.167.220 (ConnectError('')); api.te"
      },
      {
        "t": "17:03:28",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectTimeout('')"
      },
      {
        "t": "17:03:28",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "17:04:42",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "17:04:42",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "17:04:52",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "17:04:52",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "17:05:36",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "17:05:36",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "17:05:49",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "17:05:49",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "17:12:22",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:b6c9397497 (152 chars)"
      },
      {
        "t": "17:12:53",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "17:12:53",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "17:12:53",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "17:12:53",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "17:12:54",
        "level": "info",
        "src": "base",
        "text": "Sending response (2931 chars) to 672934193"
      },
      {
        "t": "17:13:29",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:b6c9397497 (56 chars)"
      },
      {
        "t": "17:13:44",
        "level": "info",
        "src": "base",
        "text": "Sending response (2214 chars) to 672934193"
      }
    ],
    "ok": false
  }
};
