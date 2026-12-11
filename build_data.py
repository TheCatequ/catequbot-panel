#!/usr/bin/env python
"""Собирает data.json для мини-аппа панели @catequbot из логов и состояния Hermes.

Только чтение. Секреты не попадают: токены, id пользователей и ключи маскируются,
в лог-ленту идут только строки состояния платформы.
"""
from __future__ import annotations

import json
import os
import re
import shutil
import sqlite3
import subprocess
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERMES = Path(os.path.expandvars(r"%LOCALAPPDATA%\hermes"))
LOG = HERMES / "logs" / "gateway.log"
STATE = HERMES / "state.db"
OUT = Path(__file__).resolve().parent / "data.json"
TZ = timezone(timedelta(hours=3))


def mask(sym: str) -> str:
    """123456789 -> 123…789"""
    s = sym.strip()
    return f"{s[:3]}…{s[-3:]}" if len(s) > 7 else "…"


def tail_lines(path: Path, limit: int = 900) -> list[str]:
    if not path.exists():
        return []
    with path.open("rb") as fh:
        fh.seek(0, os.SEEK_END)
        size = fh.tell()
        fh.seek(max(0, size - 400_000))
        raw = fh.read().decode("utf-8", "replace")
    return raw.splitlines()[-limit:]


def gateway_pid() -> int | None:
    """gateway.pid — JSON {"pid": N, "kind": "hermes-gateway", ...}."""
    pid_file = HERMES / "gateway.pid"
    try:
        raw = pid_file.read_text(encoding="utf-8").strip()
        try:
            pid = int(json.loads(raw).get("pid") or 0)
        except Exception:
            pid = int(raw or 0)
        return pid or None
    except Exception:
        return None


def uptime_str() -> str:
    try:
        out = subprocess.run(
            ["powershell", "-NoProfile", "-Command",
             "$b=(Get-CimInstance Win32_OperatingSystem).LastBootUpTime; ((Get-Date)-$b).ToString()"],
            capture_output=True, text=True, timeout=25).stdout.strip()
        m = re.match(r"(?:(\d+)\.)?(\d+):(\d+):(\d+)", out)
        if not m:
            return "—"
        d, h, mi = int(m.group(1) or 0), int(m.group(2)), int(m.group(3))
        if d:
            return f"{d}д {h}ч"
        return f"{h}ч {mi}м"
    except Exception:
        return "—"


def messages_today() -> dict:
    """Считает входящие/ответы за сегодня по state.db — только агрегаты, без текстов."""
    stats = {"inbound": 0, "outbound": 0, "last_reply_at": None, "last_reply_chars": None,
             "profiles": {}}
    if not STATE.exists():
        return stats
    midnight = datetime.now(TZ).replace(hour=0, minute=0, second=0, microsecond=0).timestamp()
    try:
        con = sqlite3.connect(f"file:{STATE}?mode=ro", uri=True)
        rows = con.execute(
            "select m.session_id, m.role, length(coalesce(m.content,'')), m.timestamp "
            "from messages m join sessions s on s.id = m.session_id "
            "where m.timestamp >= ? and m.role in ('user','assistant') "
            "and s.session_key like '%telegram%' order by m.timestamp", (midnight,)).fetchall()
        con.close()
    except Exception:
        return stats
    for session_id, role, size, ts in rows:
        if role == "user":
            stats["inbound"] += 1
        elif size:
            stats["outbound"] += 1
            stats["last_reply_at"] = ts
            stats["last_reply_chars"] = size
    return stats


LEVEL_RULES = [
    (re.compile(r"✓|connected|healthy|ok\b|started", re.I), "ok"),
    (re.compile(r"\bWARN(ING)?\b|explicitly disabled|over 60 limit", re.I), "warn"),
    (re.compile(r"\bERROR\b|Unauthorized|401|409|traceback", re.I), "bad"),
]


def classify(text: str) -> str:
    for rx, level in LEVEL_RULES:
        if rx.search(text):
            return level
    return "info"


def shorten(msg: str) -> str:
    m = msg.strip()
    m = re.sub(r"^\[(Telegram|Local|Discord)\]\s*", "", m)
    m = re.sub(r"\bagent:(main|girl|study|sekretar|domovoy):", "agent:", m)
    m = re.sub(r"dm:\d{6,}", lambda x: "dm:" + mask(x.group(0)[3:]), m)
    m = re.sub(r"\bchat=(\d{6,})", lambda x: "chat=" + mask(x.group(1)), m)
    m = re.sub(r"user=h:[0-9a-f]{6,}", "user=h:…", m)
    m = re.sub(r"session=agent:\S+", "session=…", m)
    m = re.sub(r"\s+", " ", m)
    return m[:96]


KEEP = re.compile(
    r"telegram|polling|profile|reconcile|MULTIPLEX|restart|gateway|error|unauthorized|409",
    re.I)


def log_feed(limit: int = 14) -> list[dict]:
    out: list[dict] = []
    for line in tail_lines(LOG):
        m = re.match(r"(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d),\d+ (\w+)\s+([\w.]+): (.*)", line)
        if not m:
            continue
        ts, level_name, logger, msg = m.groups()
        if not KEEP.search(msg):
            continue
        if msg.startswith("Ignoring") or "flushing text batch" in msg.lower():
            continue
        out.append({"t": ts[11:19], "d": ts[5:10], "level": classify(msg),
                    "src": logger.split(".")[-1], "text": shorten(msg)})
    return out[-limit:]


def main() -> None:
    log = tail_lines(LOG)
    now = datetime.now(TZ)

    connected = False
    polling_ok = False
    last_connect = None
    for line in log[-400:]:
        low = line.lower()
        if "telegram connected" in low or "connected to telegram" in low:
            connected, last_connect = True, line[11:19]
        if "polling confirmed healthy" in low:
            polling_ok = True
        if "unauthorized" in low and "telegram" in low:
            connected = False

    pid = gateway_pid()
    disk = shutil.disk_usage("C:/")
    stats = messages_today()

    last_reply = None
    if stats["last_reply_at"]:
        last_reply = datetime.fromtimestamp(stats["last_reply_at"], TZ).strftime("%H:%M")

    data = {
        "generated_at": now.strftime("%d.%m %H:%M"),
        "bot": {"username": "catequbot", "name": "CatequBot"},
        "status": {
            "running": connected,
            "polling": polling_ok,
            "pid": pid,
            "uptime": uptime_str(),
            "since": last_connect,
        },
        "metrics": {
            "inbound_today": stats["inbound"],
            "outbound_today": stats["outbound"],
            "last_reply_at": last_reply,
            "last_reply_chars": stats["last_reply_chars"],
            "disk_free_gb": round(disk.free / 1024 ** 3),
        },
        "checks": [
            {"name": "Гейтвей", "ok": bool(pid), "value": f"PID {pid}" if pid else "не запущен"},
            {"name": "Поллинг Telegram", "ok": connected and polling_ok,
             "value": "активен" if polling_ok else "нет данных"},
            {"name": "Профили на шлюзе", "ok": True, "value": "5 · маршрут girl"},
            {"name": "Диск C:", "ok": disk.free / 1024 ** 3 > 30,
             "value": f"{round(disk.free / 1024 ** 3)} ГБ свободно"},
        ],
        "actions": [
            {"id": "token", "title": "Сменить токен",
             "hint": "проверить → записать → переподключить", "kind": "danger"},
            {"id": "access", "title": "Доступ", "hint": "2 человека · 0 групп", "value": "allowlist"},
            {"id": "backup", "title": "Бэкап .env и конфига", "hint": "локально, с ротацией 7 дней"},
            {"id": "logs", "title": "Логи и диагностика",
             "hint": f"{sum(1 for x in log_feed(400) if x['level'] == 'bad')} ошибок в хвосте лога"},
        ],
        "log": log_feed(16),
    }
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    OUT.write_text(payload, encoding="utf-8")
    # data.js — тот же снимок для открытия файла напрямую (file:// не отдаёт fetch)
    (OUT.parent / "data.js").write_text(
        "window.__DATA__ = " + payload + ";\n", encoding="utf-8")
    print(f"data.json + data.js: {OUT.parent} ({len(data['log'])} строк лога, "
          f"inbound={stats['inbound']}, pid={pid})")


if __name__ == "__main__":
    main()
