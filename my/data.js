window.__DATA__ = {
  "generated_at": "14.12 08:23",
  "owner": "Я",
  "widgets": [
    {
      "id": "reminders",
      "type": "reminders",
      "title": "Напоминания",
      "subtitle": "приходят в мой чат",
      "order": 5,
      "items": [
        {
          "text": "Проверить бэкап и сторожа",
          "value": "по будням 09:30"
        },
        {
          "text": "Лаба по матанализу: сдать до 15.12",
          "value": "14.12 в 18:00"
        }
      ]
    },
    {
      "id": "session",
      "type": "countdown",
      "title": "До сессии",
      "order": 10.0,
      "label": "зимняя сессия",
      "date": "2027-02-10",
      "sub": "4 предмета к сдаче"
    },
    {
      "id": "deadlines",
      "type": "list",
      "title": "Дедлайны",
      "order": 20.0,
      "subtitle": "учёба",
      "items": [
        {
          "text": "Лаба по матанализу",
          "sub": "сдать до 15.12",
          "value": "4 дня"
        },
        {
          "text": "Контрольная по линалу",
          "sub": "до 18.12",
          "value": "7 дней"
        },
        {
          "text": "Эссе по английскому",
          "sub": "до 22.12",
          "value": "11 дней"
        }
      ]
    },
    {
      "id": "today",
      "type": "checklist",
      "title": "Сегодня",
      "order": 30.0,
      "subtitle": "пример · можно заменить",
      "items": [
        {
          "text": "Разобрать 3 модуля физики",
          "done": true
        },
        {
          "text": "Лаба: пределы",
          "sub": "осталось 40 минут"
        }
      ]
    }
  ],
  "bot": {
    "running": true,
    "uptime": "",
    "status": [
      {
        "text": "Шлюз",
        "sub": "PID 19948",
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
        "value": "345 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 08:15",
        "value": "всё ок"
      }
    ],
    "checks": [
      {
        "name": "Гейтвей",
        "ok": true,
        "value": "PID 19948"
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
        "value": "08:15"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "345 ГБ"
      }
    ],
    "log": [
      {
        "t": "08:20:43",
        "level": "ok",
        "src": "run",
        "text": "⚠ telegram reconnected in degraded mode (receive path not yet confirmed)"
      },
      {
        "t": "08:20:43",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "08:20:43",
        "level": "ok",
        "src": "adapter",
        "text": "Telegram polling confirmed healthy: getUpdates progressing (generation 1)"
      },
      {
        "t": "08:20:43",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeDefault (60 cmds)"
      },
      {
        "t": "08:20:43",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllPrivateChats (60 cmds)"
      },
      {
        "t": "08:20:43",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (15 chars)"
      },
      {
        "t": "08:20:43",
        "level": "ok",
        "src": "adapter",
        "text": "set_my_commands OK for scope BotCommandScopeAllGroupChats (60 cmds)"
      },
      {
        "t": "08:20:43",
        "level": "warn",
        "src": "adapter",
        "text": "Telegram menu: 60 commands registered, 49 hidden (over 60 limit). Use /help <page> for the full list."
      },
      {
        "t": "08:20:43",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=15 reply_to_id=None"
      },
      {
        "t": "08:20:49",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=5.4s api_calls=1 response=39 chars"
      },
      {
        "t": "08:20:49",
        "level": "info",
        "src": "base",
        "text": "Sending response (39 chars) to 882391284"
      },
      {
        "t": "08:21:39",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (18 chars)"
      },
      {
        "t": "08:21:39",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=18 reply_to_id=None"
      },
      {
        "t": "08:22:19",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (22 chars)"
      },
      {
        "t": "08:22:29",
        "level": "info",
        "src": "run",
        "text": "Exec approval card delivered (message_id=148, request_id=64279cc3940b4e17baf07e456e0cc761, session=… requested_chat=8823"
      },
      {
        "t": "08:22:37",
        "level": "info",
        "src": "adapter",
        "text": "Telegram button resolved 1 approval(s) for session agent:telegram:dm:…284 (choice=once, user=882391284)"
      },
      {
        "t": "08:22:57",
        "level": "info",
        "src": "run",
        "text": "Exec approval card delivered (message_id=149, request_id=6c96442dce9a4cc783244e8f460f74d2, session=… requested_chat=8823"
      },
      {
        "t": "08:23:23",
        "level": "info",
        "src": "adapter",
        "text": "Telegram button resolved 1 approval(s) for session agent:telegram:dm:…284 (choice=once, user=882391284)"
      },
      {
        "t": "08:23:28",
        "level": "info",
        "src": "run",
        "text": "Exec approval card delivered (message_id=150, request_id=413e9cacf47647609aca97f30de36887, session=… requested_chat=8823"
      },
      {
        "t": "08:23:30",
        "level": "info",
        "src": "adapter",
        "text": "Telegram button resolved 1 approval(s) for session agent:telegram:dm:…284 (choice=once, user=882391284)"
      }
    ],
    "ok": false
  }
};
