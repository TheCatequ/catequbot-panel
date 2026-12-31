window.__DATA__ = {
  "generated_at": "31.12 16:54",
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
        "value": "—"
      },
      {
        "text": "Диск C:",
        "sub": "свободно",
        "value": "331 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 16:45",
        "value": "были сбои"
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
        "value": "—"
      },
      {
        "name": "Сторож",
        "ok": false,
        "value": "16:45"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "331 ГБ"
      }
    ],
    "log": [
      {
        "t": "16:53:52",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "16:53:52",
        "level": "info",
        "src": "adapter",
        "text": "Connect attempt 1/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 1s"
      },
      {
        "t": "16:53:53",
        "level": "info",
        "src": "adapter",
        "text": "Connecting to Telegram (attempt 2/8)…"
      },
      {
        "t": "16:53:53",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "16:53:53",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "16:53:53",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "16:53:53",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "16:53:53",
        "level": "info",
        "src": "adapter",
        "text": "Connect attempt 2/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 2s"
      },
      {
        "t": "16:53:55",
        "level": "info",
        "src": "adapter",
        "text": "Connecting to Telegram (attempt 3/8)…"
      },
      {
        "t": "16:53:55",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "16:53:55",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "16:53:55",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "16:53:55",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "16:53:55",
        "level": "info",
        "src": "adapter",
        "text": "Connect attempt 3/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 4s"
      },
      {
        "t": "16:53:59",
        "level": "info",
        "src": "adapter",
        "text": "Connecting to Telegram (attempt 4/8)…"
      },
      {
        "t": "16:53:59",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "16:53:59",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "16:53:59",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "16:53:59",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "16:53:59",
        "level": "info",
        "src": "adapter",
        "text": "Connect attempt 4/8 failed: httpx.ConnectError: [Errno 11001] getaddrinfo failed — retrying in 8s"
      }
    ],
    "ok": false
  }
};
