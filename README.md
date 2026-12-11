# catequbot — панель (Telegram Mini App)

Статическая панель состояния локального Hermes-бота: статус поллинга, uptime,
метрики за сутки, проверки и хвост журнала шлюза.

## Файлы

- `index.html` — сам мини-апп: две вкладки (панель / диагностика), тема из
  `Telegram.WebApp.themeParams`, без фреймворков. При открытии вне Telegram
  работает как обычная страница.
- `data.json` / `data.js` — снимок состояния, который читает страница
  (`data.js` нужен, чтобы файл открывался напрямую через `file://`, где
  `fetch` запрещён).
- `build_data.py` — сборка снимка из Hermes: PID шлюза из `gateway.pid`,
  uptime из Windows, диск, агрегаты по `state.db`, хвост `logs/gateway.log`.
  Только чтение; токены и id пользователей маскируются.

## Сборка

```bash
python build_data.py     # обновить data.json + data.js
```

## Публикация

Любой статический хостинг с HTTPS (GitHub Pages, Cloudflare Pages). Затем
кнопка меню бота:

```bash
curl -s "https://api.telegram.org/bot<TOKEN>/setChatMenuButton" \
  -d '{"menu_button":{"type":"web_app","text":"Панель","web_app":{"url":"<HTTPS_URL>"}}}'
```

## Границы

Управления из веба нет: строки действий только копируют команду для чата.
Всё, что меняет состояние, делается ботом, а не страницей.
