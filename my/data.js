window.__DATA__ = {
  "generated_at": "11.12 18:44",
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
        "sub": "PID 6176",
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
        "value": "348 ГБ"
      },
      {
        "text": "Сторож",
        "sub": "последняя проверка 18:35",
        "value": "всё ок"
      }
    ],
    "checks": [
      {
        "name": "Гейтвей",
        "ok": true,
        "value": "PID 6176"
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
        "value": "18:35"
      },
      {
        "name": "Диск C:",
        "ok": true,
        "value": "348 ГБ"
      }
    ],
    "log": [
      {
        "t": "18:29:35",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "18:29:35",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectTimeout('')"
      },
      {
        "t": "18:29:45",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectTimeout('')"
      },
      {
        "t": "18:29:45",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "18:33:49",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.166.110 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "18:33:49",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "18:33:49",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.167.220 after 149.154.166.110 failed: ConnectError('')"
      },
      {
        "t": "18:33:49",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.167.220 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "18:36:08",
        "level": "info",
        "src": "adapter",
        "text": "Flushing text batch h:66c4cbe303 (8 chars)"
      },
      {
        "t": "18:36:08",
        "level": "info",
        "src": "run",
        "text": "inbound message: platform=telegram user=h:… chat=h:06f7a8f81e msg_len=8 reply_to_id=None"
      },
      {
        "t": "18:36:22",
        "level": "info",
        "src": "run",
        "text": "response ready: platform=telegram chat=…284 session=… time=13.9s api_calls=1 response=47 chars"
      },
      {
        "t": "18:36:22",
        "level": "info",
        "src": "base",
        "text": "Sending response (47 chars) to 882391284"
      },
      {
        "t": "18:40:24",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "18:40:24",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "18:40:35",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "18:40:35",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      },
      {
        "t": "18:42:51",
        "level": "info",
        "src": "telegram_network",
        "text": "Sticky Telegram path 149.154.167.220 failed; re-walking IPv4 literals before the hostname"
      },
      {
        "t": "18:42:51",
        "level": "info",
        "src": "telegram_network",
        "text": "IPv4 Telegram API IP 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "18:42:51",
        "level": "info",
        "src": "telegram_network",
        "text": "Telegram API transport recovered via 149.154.166.110 after 149.154.167.220 failed: ConnectError('')"
      },
      {
        "t": "18:42:51",
        "level": "info",
        "src": "telegram_network",
        "text": "Using sticky IPv4 Telegram API path 149.154.166.110 (dual-stack hostname tried last — #87015)"
      }
    ],
    "ok": false
  }
};
