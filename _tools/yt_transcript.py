#!/usr/bin/env python3
"""Pull + clean a YouTube transcript (captions only, no video download).

Rate-limit hardened for fleet use:
- curl_cffi browser impersonation (yt-dlp auto-uses it if installed)
- GLOBAL serialization lock: only one yt-dlp runs at a time across ALL agents
  (prevents concurrent-request 429s), with stale-lock stealing to avoid deadlock
- exponential backoff on 429 / "too many requests" / bot checks
- video-id CACHE: the same video is fetched at most once, ever
- cleans rolling auto-captions into prose

Usage: python yt_transcript.py <url|ytsearchN:query> <out_path.md> [title]
Prints ONE json line: ok | no_captions | fetch_failed | error
"""
import sys, os, re, json, glob, tempfile, subprocess, time, shutil

KB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(KB, "_ledger", "_video_cache")
LOCK = os.path.join(CACHE, ".lock")
os.makedirs(CACHE, exist_ok=True)


def video_id(url):
    for pat in (r"[?&]v=([\w-]{11})", r"youtu\.be/([\w-]{11})",
                r"/shorts/([\w-]{11})", r"/embed/([\w-]{11})"):
        m = re.search(pat, url)
        if m:
            return m.group(1)
    return None


def acquire_lock(timeout=900, stale=150):
    start = time.time()
    while True:
        try:
            fd = os.open(LOCK, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            os.write(fd, str(int(time.time())).encode()); os.close(fd)
            return True
        except FileExistsError:
            try:
                if time.time() - os.path.getmtime(LOCK) > stale:
                    os.remove(LOCK); continue
            except OSError:
                pass
            if time.time() - start > timeout:
                return False
            time.sleep(2)


def release_lock():
    try:
        os.remove(LOCK)
    except OSError:
        pass


def run_ytdlp(target, outbase, attempts=4):
    cmd = [sys.executable, "-m", "yt_dlp",
           "--skip-download", "--write-auto-subs", "--write-subs",
           "--sub-langs", "en.*", "--convert-subs", "srt",
           "--no-warnings", "--no-playlist", "--sleep-requests", "1",
           "--retries", "5", "--socket-timeout", "30",
           "-o", outbase + ".%(ext)s", target]
    last_err = ""
    for i in range(attempts):
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, timeout=240)
            last_err = (r.stderr or r.stdout or "")[-600:]
        except Exception as e:
            last_err = str(e)[-600:]
        if glob.glob(outbase + "*.srt"):
            return True, last_err
        low = last_err.lower()
        wait = min(60, 5 * (2 ** i))
        if "429" in low or "too many requests" in low or "sign in to confirm" in low or "bot" in low:
            wait = max(wait, 30)
        time.sleep(wait)
    return False, last_err


def parse_srt(path):
    with open(path, encoding="utf-8", errors="ignore") as f:
        data = f.read()
    out = []
    for block in re.split(r"\n\s*\n", data):
        for ln in block.strip().splitlines():
            if "-->" in ln or re.fullmatch(r"\d+", ln.strip()):
                continue
            ln = re.sub(r"<[^>]+>", "", ln).strip()
            if ln:
                out.append(ln)
    return out


def dedupe_consecutive(lines):
    out = []
    for ln in lines:
        if not out or out[-1] != ln:
            out.append(ln)
    return out


def main():
    if len(sys.argv) < 3:
        print(json.dumps({"status": "error", "reason": "usage: <target> <out_path> [title]"}))
        return
    target, outpath = sys.argv[1], sys.argv[2]
    title = sys.argv[3] if len(sys.argv) > 3 else target
    vid = video_id(target)
    cached_srt = os.path.join(CACHE, vid + ".srt") if vid else None

    srt = None
    if cached_srt and os.path.exists(cached_srt):
        srt = cached_srt                       # cache hit: no network, no lock
    else:
        if not acquire_lock():
            print(json.dumps({"status": "fetch_failed", "target": target, "err": "lock timeout"}))
            return
        try:
            base = os.path.join(tempfile.mkdtemp(), "cap")
            ok, err = run_ytdlp(target, base)
            cands = sorted(glob.glob(base + "*.srt"), key=lambda p: ("en-orig" in p, p))
            if not cands:
                low = err.lower()
                if "no subtitles" in low or "there are no subtitles" in low or "no video" in low:
                    print(json.dumps({"status": "no_captions", "target": target}))
                else:
                    print(json.dumps({"status": "fetch_failed", "target": target, "err": err[-200:]}))
                return
            srt = cands[0]
            if cached_srt:
                try:
                    shutil.copyfile(srt, cached_srt)
                except OSError:
                    pass
        finally:
            release_lock()

    lines = dedupe_consecutive(parse_srt(srt))
    body = "\n".join(lines)
    content = f"title: {title}\nurl: {target}\ntype: video-transcript\n\n{body}\n"
    os.makedirs(os.path.dirname(os.path.abspath(outpath)), exist_ok=True)
    with open(outpath, "w", encoding="utf-8") as f:
        f.write(content)
    print(json.dumps({"status": "ok", "path": outpath, "chars": len(content),
                      "est_tokens": len(content) // 4, "lines": len(lines)}))


if __name__ == "__main__":
    main()
