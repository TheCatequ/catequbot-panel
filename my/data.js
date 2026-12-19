window.__DATA__ = {
  "generated_at": "19.12 05:28",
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
        "value": "341 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 16:55",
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
        "value": "—"
      },
      {
        "name": "Сторож",
        "ok": true,
        "value": "16:55"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "341 ГБ"
      }
    ],
    "log": [
      {
        "t": "05:20:07",
        "level": "info",
        "src": "run",
        "text": "Wedged-turn stack dump (task=20261210_155036_b329abe7 thread=hermes-gateway_904 ident=31324): File \"C:\\Users\\Catequ\\AppD"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API connect budget exhausted before all paths were tried: 149.154.166.110 (ConnectTimeout(''))"
      },
      {
        "t": "05:28:58",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram polling degraded (heartbeat probe); gateway stays alive and will retry. Error: Timed out"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API connect budget exhausted before all paths were tried: 149.154.166.110 (ConnectTimeout(''))"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectTimeout('')"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API connect budget exhausted before all paths were tried: 149.154.167.220 (ConnectTimeout(''))"
      },
      {
        "t": "05:28:58",
        "level": "bad",
        "src": "adapter",
        "text": "Telegram network error (attempt 1/10), reconnecting in 5s. Error: Timed out"
      },
      {
        "t": "05:28:58",
        "level": "bad",
        "src": "adapter",
        "text": "Network error on send (attempt 1/3), retrying in 1s: Timed out"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "05:28:58",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "05:28:59",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      },
      {
        "t": "05:28:59",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('All connection attempts failed')"
      },
      {
        "t": "05:28:59",
        "level": "info",
        "src": "telegram_network",
        "text": "Dual-stack api.telegram.org path failed (ConnectError('[Errno 11001] getaddrinfo failed'))"
      },
      {
        "t": "05:28:59",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API unreachable via all paths: 149.154.166.110 (ConnectError('All connection attempts failed')); 149.154.167.22"
      }
    ],
    "ok": false
  }
};
