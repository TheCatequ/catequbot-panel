window.__DATA__ = {
  "generated_at": "01.01 01:14",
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
        "sub": "PID 18856",
        "value": "онлайн"
      },
      {
        "text": "Telegram",
        "sub": "подключён в 01:13:48",
        "value": "ок"
      },
      {
        "text": "Очередь обновлений",
        "sub": "непрочитанных сообщений",
        "value": "0"
      },
      {
        "text": "Диск C:",
        "sub": "свободно",
        "value": "335 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 23:05",
        "value": "всё ок"
      }
    ],
    "checks": [
      {
        "name": "Гейтвей",
        "ok": true,
        "value": "PID 18856"
      },
      {
        "name": "Поллинг Telegram",
        "ok": true,
        "value": "с 01:13:48"
      },
      {
        "name": "Очередь обновлений",
        "ok": true,
        "value": "0"
      },
      {
        "name": "Сторож",
        "ok": true,
        "value": "23:05"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "335 ГБ"
      }
    ],
    "log": [
      {
        "t": "01:13:32",
        "level": "info",
        "src": "run",
        "text": "MCP tool discovery starting for profile 'sekretar'"
      },
      {
        "t": "01:13:33",
        "level": "info",
        "src": "run",
        "text": "MCP tool discovery finished for profile 'sekretar' in 0.92s"
      },
      {
        "t": "01:13:33",
        "level": "info",
        "src": "run",
        "text": "MCP tool discovery starting for profile 'study'"
      },
      {
        "t": "01:13:35",
        "level": "info",
        "src": "run",
        "text": "MCP tool discovery finished for profile 'study' in 1.42s"
      },
      {
        "t": "01:13:35",
        "level": "info",
        "src": "run",
        "text": "Starting Hermes Gateway..."
      },
      {
        "t": "01:13:36",
        "level": "info",
        "src": "run",
        "text": "Connecting to telegram..."
      },
      {
        "t": "01:13:36",
        "level": "info",
        "src": "adapter",
        "text": "Discovering Telegram API fallback IPs via DNS-over-HTTPS…"
      },
      {
        "t": "01:13:37",
        "level": "info",
        "src": "adapter",
        "text": "Auto-discovered Telegram fallback IPs: 149.154.166.110, 149.154.167.220"
      },
      {
        "t": "01:13:37",
        "level": "info",
        "src": "adapter",
        "text": "Telegram fallback IPs active: 149.154.166.110, 149.154.167.220"
      },
      {
        "t": "01:13:37",
        "level": "info",
        "src": "adapter",
        "text": "Connecting to Telegram (attempt 1/8)…"
      },
      {
        "t": "01:13:37",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "01:13:38",
        "level": "info",
        "src": "adapter",
        "text": "Cold boot: preserving Telegram updates queued while offline (platforms.telegram.extra.drop_pending_on_cold_boot: false)"
      },
      {
        "t": "01:13:48",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "01:13:48",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
      },
      {
        "t": "01:13:48",
        "level": "ok",
        "src": "adapter",
        "text": "Connected to Telegram (polling mode)"
      },
      {
        "t": "01:13:48",
        "level": "ok",
        "src": "run",
        "text": "✓ telegram connected"
      },
      {
        "t": "01:13:51",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
      },
      {
        "t": "01:13:51",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
      },
      {
        "t": "01:13:52",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
      },
      {
        "t": "01:13:52",
        "level": "warn",
        "src": "adapter",
        "text": "Telegram menu: 60 commands registered, 51 hidden (over 60 limit). Use /help <page> for the full list."
      }
    ],
    "ok": true
  }
};
