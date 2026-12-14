window.__DATA__ = {
  "generated_at": "14.12 08:23",
  "bot": {
    "username": "catequbot",
    "name": "CatequBot"
  },
  "status": {
    "running": true,
    "polling": true,
    "pid": 19948,
    "uptime": "0ч 9м",
    "since": "08:20:43"
  },
  "metrics": {
    "inbound_today": 2,
    "outbound_today": 1,
    "last_reply_at": "08:20",
    "last_reply_chars": 39,
    "disk_free_gb": 345
  },
  "checks": [
    {
      "name": "Гейтвей",
      "ok": true,
      "value": "PID 19948"
    },
    {
      "name": "Поллинг Telegram",
      "ok": true,
      "value": "активен"
    },
    {
      "name": "Профили на шлюзе",
      "ok": true,
      "value": "5 · маршрут girl"
    },
    {
      "name": "Диск C:",
      "ok": true,
      "value": "345 ГБ свободно"
    }
  ],
  "actions": [
    {
      "id": "token",
      "title": "Сменить токен",
      "hint": "проверить → записать → переподключить",
      "kind": "danger"
    },
    {
      "id": "access",
      "title": "Доступ",
      "hint": "2 человека · 0 групп",
      "value": "allowlist"
    },
    {
      "id": "backup",
      "title": "Бэкап .env и конфига",
      "hint": "локально, с ротацией 7 дней"
    },
    {
      "id": "logs",
      "title": "Логи и диагностика",
      "hint": "5 ошибок в хвосте лога"
    }
  ],
  "log": [
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "info",
      "src": "telegram_network",
      "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
    },
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "ok",
      "src": "adapter",
      "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
    },
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
    },
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
    },
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "ok",
      "src": "adapter",
      "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
    },
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "warn",
      "src": "adapter",
      "text": "Telegram menu: 60 commands registered, 49 hidden (over 60 limit). Use /help <page> for the full "
    },
    {
      "t": "08:20:43",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=15 reply_to_id=None"
    },
    {
      "t": "08:20:49",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "response ready: platform=telegram chat=882…284 session=… time=5.4s api_calls=1 response=39 chars"
    },
    {
      "t": "08:20:49",
      "d": "12-14",
      "level": "info",
      "src": "base",
      "text": "Sending response (39 chars) to 882391284"
    },
    {
      "t": "08:21:39",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=18 reply_to_id=None"
    },
    {
      "t": "08:22:29",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "Exec approval card delivered (message_id=148, request_id=64279cc3940b4e17baf07e456e0cc761, sessi"
    },
    {
      "t": "08:22:37",
      "d": "12-14",
      "level": "info",
      "src": "adapter",
      "text": "Telegram button resolved 1 approval(s) for session agent:telegram:dm:882…284 (choice=once, user="
    },
    {
      "t": "08:22:57",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "Exec approval card delivered (message_id=149, request_id=6c96442dce9a4cc783244e8f460f74d2, sessi"
    },
    {
      "t": "08:23:23",
      "d": "12-14",
      "level": "info",
      "src": "adapter",
      "text": "Telegram button resolved 1 approval(s) for session agent:telegram:dm:882…284 (choice=once, user="
    },
    {
      "t": "08:23:28",
      "d": "12-14",
      "level": "info",
      "src": "run",
      "text": "Exec approval card delivered (message_id=150, request_id=413e9cacf47647609aca97f30de36887, sessi"
    },
    {
      "t": "08:23:30",
      "d": "12-14",
      "level": "info",
      "src": "adapter",
      "text": "Telegram button resolved 1 approval(s) for session agent:telegram:dm:882…284 (choice=once, user="
    }
  ]
};
