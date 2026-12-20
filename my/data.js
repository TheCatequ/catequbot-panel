window.__DATA__ = {
  "generated_at": "21.12 00:44",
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
        "sub": "последняя проверка 00:38",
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
        "value": "00:38"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "339 ГБ"
      }
    ],
    "log": [
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "03:29:15",
        "level": "info",
        "src": "adapter",
        "text": "Telegram polling reconnect failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed"
      },
      {
        "t": "03:29:15",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error (attempt 3/10), reconnecting in 20s. Error: httpx.ConnectError: [Errno 11001] getaddrinfo failed"
      },
      {
        "t": "00:38:00",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError('[Errno 11001] getaddri"
      },
      {
        "t": "00:38:00",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "00:38:00",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling restarted after network error (attempt 3); health pending getUpdates progress"
      },
      {
        "t": "00:38:11",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after api.telegram.org failed: ConnectError('[Errno 11001] getaddri"
      },
      {
        "t": "00:38:11",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "00:38:11",
        "level": "info",
        "src": "adapter",
        "text": "Telegram polling recovered: getUpdates progressing (generation 6)"
      },
      {
        "t": "00:38:44",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\domovoy"
      },
      {
        "t": "00:38:44",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\girl"
      },
      {
        "t": "00:38:44",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\sekretar"
      },
      {
        "t": "00:38:44",
        "level": "ok",
        "src": "run_housekeeping_disk",
        "text": "Scratch prune: started the idle pass for C:\\Users\\Catequ\\AppData\\Local\\hermes\\profiles\\study"
      },
      {
        "t": "00:42:47",
        "level": "info",
        "src": "run",
        "text": "Agent cache idle-TTL evict: session=… (idle=155629s)"
      }
    ],
    "ok": false
  }
};
