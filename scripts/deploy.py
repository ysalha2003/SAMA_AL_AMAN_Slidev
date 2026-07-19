#!/usr/bin/env python3
"""انشر dist/ الحالي إلى https://sama.appstation.top (استبدال كامل، لا حذف تلقائي لأي شيء غيره).

الاستخدام:
    python scripts/deploy.py

يقرأ بيانات الاتصال من C:\\local-project\\.vps.env (نفس ملف بيانات مشروع Appstation)،
أو من متغيرات البيئة VPS_HOST / VPS_USER / VPS_PASSWORD / VPS_PORT كبديل.
لا يطبع أي كلمة مرور أو سر في الطرفية.
"""
import io
import os
import sys

# Windows PowerShell's console defaults to cp1252, which cannot encode Arabic
# text — force UTF-8 stdout/stderr so this script runs without extra flags.
if sys.platform == "win32":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8", errors="replace")

try:
    import paramiko
except ImportError:
    sys.exit("يلزم تثبيت paramiko أولاً: pip install paramiko")

ENV_PATH = r"C:\local-project\.vps.env"
REMOTE_ROOT = "/var/www/sama-al-aman"
LOCAL_DIST = os.path.join(os.path.dirname(__file__), "..", "dist")


def load_env(path):
    env = {}
    if os.path.exists(path):
        for line in open(path, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def main():
    if not os.path.isdir(LOCAL_DIST):
        sys.exit("dist/ غير موجود. شغّل `pnpm run check` أو `pnpm build` أولًا.")

    env = load_env(ENV_PATH)
    host = os.environ.get("VPS_HOST", env.get("VPS_HOST", "38.242.152.98"))
    user = os.environ.get("VPS_USER", env.get("VPS_USER", "root"))
    password = os.environ.get("VPS_PASSWORD", env.get("VPS_PASSWORD") or env.get("VPS_PASS"))
    port = int(os.environ.get("VPS_PORT", env.get("VPS_PORT", 22)))
    if not password:
        sys.exit("لا توجد بيانات اتصال بالخادم. تحقق من .vps.env أو متغيرات البيئة.")

    print(f"الاتصال بـ {host} ...")
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(hostname=host, port=port, username=user, password=password,
                    look_for_keys=False, allow_agent=False, timeout=30)

    # نسخة احتياطية سريعة قبل الاستبدال
    stamp_cmd = "date -u +%Y%m%dT%H%M%SZ"
    _, stdout, _ = client.exec_command(stamp_cmd)
    stamp = stdout.read().decode().strip()
    backup_cmd = (
        f"mkdir -p /opt/appstation/backups/{stamp}-pre-sama-update && "
        f"cp -a {REMOTE_ROOT} /opt/appstation/backups/{stamp}-pre-sama-update/var-www-sama-al-aman"
    )
    _, stdout, stderr = client.exec_command(backup_cmd)
    stdout.channel.recv_exit_status()
    print(f"نسخة احتياطية: /opt/appstation/backups/{stamp}-pre-sama-update")

    client.exec_command(f"rm -rf {REMOTE_ROOT} && mkdir -p {REMOTE_ROOT}")[1].channel.recv_exit_status()

    sftp = client.open_sftp()

    def ensure_dir(remote):
        try:
            sftp.stat(remote)
        except FileNotFoundError:
            parent = remote.rsplit("/", 1)[0]
            if parent and parent != "/var/www":
                ensure_dir(parent)
            sftp.mkdir(remote)

    count = 0
    for dirpath, _dirnames, filenames in os.walk(LOCAL_DIST):
        rel = os.path.relpath(dirpath, LOCAL_DIST).replace("\\", "/")
        remote_dir = REMOTE_ROOT if rel == "." else f"{REMOTE_ROOT}/{rel}"
        ensure_dir(remote_dir)
        for name in filenames:
            sftp.put(os.path.join(dirpath, name), f"{remote_dir}/{name}")
            count += 1
    sftp.close()
    print(f"تم رفع {count} ملفًا إلى {REMOTE_ROOT}")

    _, stdout, stderr = client.exec_command(
        f"curl -s -o /dev/null -w '%{{http_code}}' https://sama.appstation.top/"
    )
    code = stdout.read().decode().strip()
    client.close()

    if code == "200":
        print("تم النشر بنجاح: https://sama.appstation.top/ (200)")
    else:
        print(f"تحذير: الموقع أعاد الحالة {code} بعد النشر — تحقّق يدويًا.")


if __name__ == "__main__":
    main()
