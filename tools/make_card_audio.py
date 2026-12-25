#!/usr/bin/env python3
"""知識カードの音声を AivisSpeech で作り、スマホに読み込む「音声パック」を1つ作る（PC で実行）

カードの例文には職場の内容が入ることがあるので、音声もパックも公開リポジトリには入れません。
できた .pack ファイルをスマホに移し、アプリの「設定 > カードの音声 > 音声パックを読み込む」で読み込みます。
PC に残る .pack が、そのままバックアップになります。

使い方
  1. AivisSpeech を起動する
  2. 初めてのとき：python tools/make_card_audio.py --speaker 番号
     （声の番号・速さ・API の URL は grass-card-audio/config.json に覚えます。TOKEN を覚えるかは聞きます）
  3. 2回目から（シートにカードや話すの文が増えたとき）：
       python tools/make_card_audio.py
     または tools/音声を更新.bat（Windows）／ tools/音声を更新.command（Mac）をダブルクリック
     → 新しい文・直した文だけ音声を作り、パックを作り直します。前回からの変化も表示します
    試すときは --limit 10（先頭から10枚だけ）

原因を切り分けるサンプル（パックは変えません）
  python tools/make_card_audio.py --sample "ビデオモデルは…" --sample "彼は世界記録を塗り替えた"
  → grass-card-audio/samples/ に1文ずつ4種類を作ります：
     1_元の設定（無音 0.1 秒・読み替えなし）／2_無音だけ（0.4 秒）／3_読み替えだけ／4_両方
  PC でそのまま聞いて、次にスマホ（スピーカー・イヤホン）でも聞き比べます。
  PC の 1 ですでに間違っていれば合成の問題、PC では正しくスマホでだけ欠けるなら再生の問題です

1枚だけ作り直す（文は同じだが、音声がたまたま崩れていたとき）
  python tools/make_card_audio.py --redo JP-0064,JP-0004
  → その ID の音声だけ消して作り直します（AivisSpeech は毎回わずかに違う音声を作るので、作り直すと直ることがあります）

読み間違いを直す（grass-card-audio/読み替え.txt）
  A01 = エーゼロイチ   のように「書き方 = 読み（かな）」を1行ずつ書くと、音声を作る前に置き換えます。
  直した文だけ作り直します。職場の言葉が入るので、このファイルも公開しないでください
  表現（w）の音声は、まず漢字のまま作り、エンジンの読みが「読み」列と違うときだけ、かなで作り直します

ふりがな列（v1.18.0・カードの「ふりがな」／話すの自分の文の「ふりがな」）
  親友=しんゆう、空=から のように書いてあると、エンジンがその語を読み間違えた文だけ、その語をかなにして作ります
  （入力値 を にゅうりょくあたい、空 を そら と読む、など）。合っている文は漢字のまま＝前の音声をそのまま使います。
  調べた結果は grass-card-audio/furi-check.json に覚えるので、2回目からはエンジンに聞き直しません

カードの読み込み元（どちらか）
  - シートの API（標準）：URL と TOKEN を聞かれるので、10_API設定 から貼る。
    毎回聞かれたくないときは、環境変数 GRASS_API_URL と GRASS_TOKEN に入れておく（ファイルには保存しません）
  - CSV：01_知識カード を「ファイル > ダウンロード > CSV」で保存して --csv ファイル名

音声にする部分（1枚あたり 3〜8 個）
  w   … 表現（「読み」のかなから作る。漢字の読み間違いを避けるため）
  ex  … 自分の例文
  okN … 合わない使い方の「→」のあとの正しい言い方だけ（✕ の間違いは音声にしない）
  cN  … よく合う組み合わせ（｜ で区切った1つずつ）
  言語が en のカードは作りません（AivisSpeech は日本語専用）

話すの自分の文（02_話すチャンク・ID は SP-xxxx。シートの API から読むときだけ）
  say … 答えの文
  vN  … 言い換え（1〜3）
  アプリの「話す」で 🔊 を押すと、このパックの音声が鳴ります（公開の data/audio/ には入れません）

オプション
  --speed 0.9      話す速さ
  --limit 10       先頭から N 枚だけ（試すとき）
  --ids A,B        指定した ID だけ
  --out フォルダ   出力先（標準：./grass-card-audio。リポジトリの外がおすすめ）

  - 同じ文（例文・組み合わせなど）は、カードが違っても音声ファイルを1つだけ作って共有します（パックにも1回だけ入ります）
"""

import argparse
import csv
import getpass
import hashlib
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_audio import LEAD_SILENCE, LEAD_TAG, request, speakers, style_name, to_mp3  # noqa: E402
from furi import Checker  # noqa: E402

from audio_pack_cache import index_pack, restore_clip, write_pack, clean_clips
from upload_audio_pack import upload_pack

PACK_MAGIC = b'GRASSPK1'
SEP = '｜'


def load_config(out):
    try:
        return json.loads((out / 'config.json').read_text(encoding='utf-8'))
    except (OSError, ValueError):
        return {}


def save_config(out, conf):
    (out / 'config.json').write_text(json.dumps(conf, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def load_cards_api(conf):
    url = os.environ.get('GRASS_API_URL') or conf.get('api_url') or input('API URL（10_API設定 の URL）: ').strip()
    token = os.environ.get('GRASS_TOKEN') or conf.get('token') or getpass.getpass('TOKEN（入力は表示されません）: ').strip()
    body = json.dumps({'action': 'pull', 'token': token}).encode('utf-8')
    req = urllib.request.Request(url, data=body, headers={'Content-Type': 'text/plain;charset=utf-8'}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=120) as res:
            data = json.loads(res.read().decode('utf-8'))
    except (OSError, ValueError) as e:
        sys.exit(f'シートの API につながりません。URL とネットを確認してください。\n詳細：{e}')
    if not data.get('ok'):
        sys.exit(f"シートから読めませんでした：{data.get('error', '不明なエラー')}（TOKEN が違うときは config.json の token を消してください）")
    return data['cards'], data.get('chunks') or [], url, token


def load_cards_csv(path):
    with open(path, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def val(card, key):
    return str(card.get(key) or '').strip()


def strip_note(s):
    """末尾の（説明）や (note) を取る"""
    return re.sub(r'\s*[（(][^（）()]*[）)]\s*$', '', s).strip()


def word_text(card):
    """表現（漢字のまま）と、その読み（かな）を返す"""
    surface = re.split(r'[／/]', re.sub(r'^[～〜~]', '', val(card, '表現')))[0].strip()
    yomi = re.sub(r'^[～〜~]', '', re.split(r'[／/、,・\s]', val(card, '読み'))[0].strip())
    return surface or yomi, yomi


def parts(card):
    """カードから (キー, 文) を順に返す。キーはアプリの表示順と合わせる"""
    w, yomi = word_text(card)
    if w:
        yield 'w', w, yomi
    ex = val(card, '自分の例文')
    if ex:
        yield 'ex', ex, ''
    for i, item in enumerate([x.strip() for x in val(card, '合わない使い方').split(SEP) if x.strip()], 1):
        if '→' not in item:
            continue                      # 正しい言い方がない行は作らない（✕ だけの行）
        right = strip_note(item.split('→', 1)[1].strip())
        if right:
            yield f'ok{i}', right, ''
    for i, item in enumerate([x.strip() for x in val(card, 'よく合う組み合わせ').split(SEP) if x.strip()], 1):
        t = re.sub(r'^[～〜~]', '', item).strip()
        if t:
            yield f'c{i}', t, ''


def chunk_parts(chunk):
    """話すチャンクから (キー, 文) を返す。キーはアプリの 🔊（say・v1〜v3）と合わせる"""
    say = str(chunk.get('say') or '').strip()
    if say:
        yield 'say', say, ''
    for i, v in enumerate(chunk.get('v') or [], 1):
        t = str((v or {}).get('t') or '').strip()
        if t:
            yield f'v{i}', t, ''


READING_FILE = '読み替え.txt'
READING_TEMPLATE = '''# 読み替え：音声を作る前に、左の書き方を右の読みに置き換えます（「書き方 = 読み」を1行ずつ）
# 読みは ひらがな か カタカナ で書きます。# で始まる行は無視します。長いものから先に置き換えます。
# 直したら、もう一度「音声を更新」を実行すると、その語が入った音声だけ作り直します。
# 例（先頭の # を消すと有効になります）：
# A01 = エーゼロイチ
# 対象月 = たいしょうづき
# 生成型 = せいせいがた
'''


def load_readings(out):
    p = out / READING_FILE
    if not p.exists():
        p.write_text(READING_TEMPLATE, encoding='utf-8')
        return []
    pairs = []
    for line in p.read_text(encoding='utf-8-sig').splitlines():
        line = line.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue
        a, b = (x.strip() for x in line.split('=', 1))
        if a and b:
            pairs.append((a, b))
    return sorted(pairs, key=lambda x: -len(x[0]))


def apply_readings(text, pairs):
    for a, b in pairs:
        text = text.replace(a, b)
    return text


def to_kata(s):
    return ''.join(chr(ord(c) + 0x60) if '\u3041' <= c <= '\u3096' else c for c in s)


def query_kana(q):
    """audio_query の結果から、エンジンが読んだ音（カタカナ）を取り出す"""
    out = []
    for ph in q.get('accent_phrases') or []:
        for m in ph.get('moras') or []:
            out.append(m.get('text', ''))
    return ''.join(out)


def norm_kana(s):
    return re.sub(r'[^\u30a1-\u30f6]', '', to_kata(s))          # 長音・記号は比べない


def make_query(engine, text, style_id, speed, yomi=''):
    """文の audio_query を作る。yomi があれば、エンジンの読みが違うときだけ、かなで作り直す。
    返り値：(query, かなに切り替えたか)"""
    q = request(engine, '/audio_query', params={'text': text, 'speaker': style_id})
    switched = False
    if yomi and norm_kana(query_kana(q)) != norm_kana(yomi):
        q = request(engine, '/audio_query', params={'text': yomi, 'speaker': style_id})
        switched = True
    q['speedScale'] = speed
    q['prePhonemeLength'] = max(float(q.get('prePhonemeLength') or 0), LEAD_SILENCE)   # 再生の頭が切れても言葉が欠けないように
    q['outputStereo'] = False
    return q, switched


def make_samples(args, out, readings):
    """同じ文を「元の設定／無音だけ／読み替えだけ／両方」の4種類で作り、聞き比べられるようにする"""
    d = out / 'samples'
    d.mkdir(parents=True, exist_ok=True)
    use_mp3 = shutil.which('ffmpeg') is not None
    ext = 'mp3' if use_mp3 else 'wav'
    for n, text in enumerate(args.sample, 1):
        spoken = apply_readings(text, readings)
        variants = [('1_元の設定', text, 0.1), ('2_無音だけ', text, LEAD_SILENCE),
                    ('3_読み替えだけ', spoken, 0.1), ('4_両方', spoken, LEAD_SILENCE)]
        for label, t, lead in variants:
            q = request(args.engine, '/audio_query', params={'text': t, 'speaker': args.speaker})
            q['speedScale'] = args.speed
            q['outputStereo'] = False
            q['prePhonemeLength'] = lead
            wav = request(args.engine, '/synthesis', params={'speaker': args.speaker}, body=q, raw=True)
            dest = d / f'{n:02d}_{label}.{ext}'
            if use_mp3:
                to_mp3(wav, dest)
            else:
                dest.write_bytes(wav)
        same = '（読み替えの対象なし：3・4 は 1・2 と同じ文）' if spoken == text else f'（読み替え後：{spoken}）'
        print(f'{n:02d}：{text} {same}')
    print(f'\nサンプル：{d}')
    print('PC で 1〜4 を聞き、次にスマホ（スピーカー／イヤホン）でも聞いてください。パックやスマホのカード音声は変わりません。')


def main():
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description='知識カードの音声パックを作る')
    ap.add_argument('--engine', default='http://127.0.0.1:10101')
    ap.add_argument('--speaker', type=int, help='声のスタイル番号（python tools/make_audio.py --list で確認）')
    ap.add_argument('--speed', type=float, help='話す速さ（標準 1.0。一度指定すると覚えます）')
    ap.add_argument('--csv', help='01_知識カード の CSV（なければシートの API から読む）')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--ids', default='')
    ap.add_argument('--out', default='grass-card-audio')
    ap.add_argument('--sample', action='append', default=[], help='聞き比べ用のサンプルを作る文（何度でも指定可）')
    ap.add_argument('--redo', default='', help='この ID の音声だけ作り直す（カンマ区切り）')
    ap.add_argument('--upload', action='store_true', help='完了したパックを Drive pwa/audio に上書き保存')
    ap.add_argument('--no-upload', action='store_false', dest='upload')
    ap.add_argument('--keep-clips', action='store_true', help='一時的な音声ファイルを残す')
    args = ap.parse_args()

    out = Path(args.out).resolve()
    out.mkdir(parents=True, exist_ok=True)
    conf = load_config(out)
    if args.speaker is None:
        args.speaker = conf.get('speaker')
    if args.speed is None:
        args.speed = conf.get('speed', 1.0)

    sp_list = speakers(args.engine)
    if args.sample:
        if args.speaker is None:
            sys.exit('--speaker 番号 を指定してください')
        make_samples(args, out, load_readings(out))
        return
    if args.speaker is None:
        sys.exit('初めてのときは --speaker 番号 を指定してください（python tools/make_audio.py --list で一覧）')
    name, style, sp = style_name(sp_list, args.speaker)
    if name is None:
        sys.exit(f'番号 {args.speaker} の声が見つかりません')

    if args.csv:
        cards, chunks = load_cards_csv(args.csv), []
    else:
        cards, chunks, url, token = load_cards_api(conf)
        if conf.get('api_url') != url:
            conf['api_url'] = url
        if 'token' not in conf and not os.environ.get('GRASS_TOKEN'):
            ans = input('TOKEN をこの PC の config.json に覚えますか？ 次からは聞きません [y/N]: ').strip().lower()
            conf['token'] = token if ans in ('y', 'yes') else None
    conf['speaker'], conf['speed'] = args.speaker, args.speed
    save_config(out, conf)
    chunks = [c for c in chunks if str(c.get('id') or '').strip()]
    cards = [c for c in cards if val(c, 'ID') and val(c, '言語').lower() not in ('en', '英語')]
    ids = {x.strip() for x in args.ids.split(',') if x.strip()}
    if ids:
        cards = [c for c in cards if val(c, 'ID') in ids]
        chunks = [c for c in chunks if c['id'] in ids]
    if args.limit:
        cards = cards[:args.limit]

    pack = out / 'grass-card-audio.pack'
    cached_pack, cached_base = index_pack(pack)
    clips = out / 'clips'
    clips.mkdir(parents=True, exist_ok=True)
    use_mp3 = shutil.which('ffmpeg') is not None
    ext = 'mp3' if use_mp3 else 'wav'

    readings = load_readings(out)
    redo = {x.strip() for x in args.redo.split(',') if x.strip()}
    # 作り直した音声は名前を変える（同じ名前だとスマホが古い音声を使い続けるため）。印は redo.json に覚える
    salts_path = out / 'redo.json'
    try:
        salts = json.loads(salts_path.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        salts = {}
    stamp = time.strftime('%Y%m%d%H%M%S')
    prev = {}
    try:
        prev = json.loads((out / 'last.json').read_text(encoding='utf-8'))
    except (OSError, ValueError):
        pass
    files, made, skipped, shared, switched_words = {}, 0, 0, 0, []
    jobs = [(val(c, 'ID'), k, t, y, val(c, 'ふりがな')) for c in cards for k, t, y in parts(c)]
    jobs += [(c['id'], k, t, y, str(c.get('furi') or '')) for c in chunks for k, t, y in chunk_parts(c)]
    # The same JavaScript rules as the PWA produce base and personal drill forms.
    exporter = Path(__file__).resolve().parent / 'export_pack_drill.mjs'
    try:
        practice = json.loads(subprocess.run(['node', str(exporter)], input=json.dumps(cards, ensure_ascii=False),
            capture_output=True, text=True, encoding='utf-8', check=True).stdout)
    except FileNotFoundError:
        sys.exit('活用と星図の音声を作るには Node.js が必要です。Node.js をインストールして、もう一度実行してください。')
    except subprocess.CalledProcessError:
        sys.exit('活用と星図の音声リストを作れませんでした。キット一式を更新してください。')
    drill = [j for j in practice if j['id'].startswith('KT-')]
    lessons = [j for j in practice if j['id'] == 'ES-atlas']
    jobs += [(j['id'], j['key'], j['text'], j['yomi'], '') for j in practice]
    print(f'星図：場面・核となる意味・応用の例文 {len(lessons)}個を確認します。')
    print(f'活用ドリル：{len(drill)}個の答えを確認します（基本語＋自分のカード）。')
    checker = Checker(lambda t: request(args.engine, '/audio_query', params={'text': t, 'speaker': args.speaker}),
                      out / 'furi-check.json')
    for n, (cid, key, text, yomi, furi) in enumerate(jobs, 1):
        spoken = apply_readings(text, readings)
        if spoken != text:
            yomi = ''                     # 読み替えを書いた語は、そちらを優先する
        if key != 'w' and furi:
            spoken = checker.spoken(spoken, furi, args.speaker)   # エンジンが読み間違えた語だけ、かなにする
        src = f'{spoken}|{args.speaker}|{args.speed}|{LEAD_TAG}'
        if key == 'w' or cid.startswith('KT-'):
            src += f'|{yomi}|w2'              # 表現は「漢字で作り、読みが違えばかな」に変えたので作り直す
        ref = f'{cid}:{key}'
        if cid in redo:
            salts[ref] = stamp
        if ref in salts:
            src += f'|redo{salts[ref]}'
        tag = hashlib.sha1(src.encode('utf-8')).hexdigest()[:12]
        # 名前は「読む文＋声＋速さ」だけで決める（カード ID を入れない）。
        # 同じ例文を複数のカードに登録しても、音声ファイルは1つを共有する（作るのも1回、パックにも1回だけ入る）
        fname = f'a-{tag}.{ext}'
        files[f'{cid}:{key}'] = {'name': fname, 'text': text, **({'spoken': spoken} if spoken != text else {})}
        dest = clips / fname
        if dest.exists():
            if any(i['name'] == fname for r, i in files.items() if r != ref):
                shared += 1
            skipped += 1
            continue
        if restore_clip(pack, cached_pack, cached_base, fname, dest):
            skipped += 1
            continue
        old = clips / prev.get(ref, '')
        if prev.get(ref) and old.is_file() and old.name.rsplit('.', 2)[-2] == tag[:8]:
            shutil.copy2(old, dest)            # 前の名前の形（ID-キー.記号8桁）の同じ音声は、作り直さずに使う
            skipped += 1
            continue
        print(f'[{n}/{len(jobs)}] {cid} {key}: {spoken}')
        q, sw = make_query(args.engine, spoken, args.speaker, args.speed, yomi)
        if sw:
            switched_words.append(f'{text}（{yomi}）')
        wav = request(args.engine, '/synthesis', params={'speaker': args.speaker}, body=q, raw=True)
        if use_mp3:
            to_mp3(wav, dest)
        else:
            dest.write_bytes(wav)
        made += 1

    if redo:
        salts_path.write_text(json.dumps(salts, ensure_ascii=False, indent=0), encoding='utf-8')
        print(f'作り直し：{", ".join(sorted(redo))}')

    # 使わなくなった音声を片付ける（今回のパックに入らないもの）
    keep = {info['name'] for info in files.values()}
    removed_clips = 0
    if not args.limit and not ids:          # 一部だけ作るときは消さない
        for p in clips.iterdir():
            if p.is_file() and p.name not in keep:
                p.unlink()
                removed_clips += 1

    # 前回のパックからの変化
    now = {ref: info['name'] for ref, info in files.items()}
    added = [r for r in now if r not in prev]
    changed = [r for r in now if r in prev and prev[r] != now[r]]
    gone = [r for r in prev if r not in now]
    # last.json is updated only after the replacement pack succeeds.

    # パックを作る：マジック 8バイト ＋ ヘッダ長（4バイト）＋ ヘッダ JSON ＋ 音声データを順に連結
    header = {
        'version': 1,
        'made': time.strftime('%Y-%m-%d %H:%M'),
        'engine': 'AivisSpeech',
        'speaker': {'id': args.speaker, 'name': name, 'style': style,
                    'uuid': sp.get('speaker_uuid', ''), 'version': sp.get('version', '')},
        'speed': args.speed,
        'credit': f'音声：AivisSpeech（{name}）',
        'type': 'audio/mpeg' if use_mp3 else 'audio/wav',
        'cards': len(cards),
        'chunks': len(chunks),
        'drill': len(drill),
        'lessons': len(lessons),
        'files': files,
    }
    write_pack(pack, header, clips)
    (out / 'last.json').write_text(json.dumps(now, ensure_ascii=False, indent=0), encoding='utf-8')
    if not args.keep_clips and not args.limit and not ids:
        clean_clips(out)
        print('clips の一時音声を削除しました。次回は .pack 内の録音を再利用します。')
    print(f'\n完了：カード {len(cards)}枚・話すの自分の文 {len(chunks)}個・音声 {len(files)}個（作成 {made}・そのまま {skipped}・古い音声の削除 {removed_clips}）'
          + (f'。同じ文を共有：{shared}個' if shared else ''))
    if switched_words:
        print(f'漢字の読みが「読み」列と違ったので、かなで作った語：{"、".join(switched_words[:20])}{" ほか" if len(switched_words) > 20 else ""}')
    if readings:
        print(f'読み替え：{len(readings)}件を使いました（{out / READING_FILE}）')
    checker.save()
    if checker.report():
        print(checker.report())
    if prev:
        new_ids = sorted({r.rsplit(':', 1)[0] for r in added})
        print(f'前回からの変化：追加 {len(added)}・変更 {len(changed)}・削除 {len(gone)}' + (f'（新しい ID：{", ".join(new_ids[:15])}{" ほか" if len(new_ids) > 15 else ""}）' if new_ids else ''))
        if not (added or changed or gone):
            print('変化はありません。スマホに読み込み直す必要はありません。')
    print(f'音声パック：{pack}（{pack.stat().st_size / 1024 / 1024:.1f}MB）')
    print('このファイルをスマホに移し、アプリの「設定 > カードの音声 > 音声パックを読み込む」で読み込んでください。')
    print('※ 公開リポジトリには入れないでください（例文に職場の内容が入ることがあります）')
    if args.upload:
        if args.limit or ids or args.csv:
            print('一部だけの生成・CSVモードでは Drive の完全パックを上書きしません。')
        else:
            try:
                result = upload_pack(pack, url, token)
                print(f"Drive pwa/audio に保存しました（同じファイルを更新）：{result.get('url', '')}")
            except Exception as e:
                sys.exit(f'Drive に保存できませんでした：{e}\n完成した .pack は PC に残っています。Google 側の AudioUpload.gs とデプロイを確認してください。')


if __name__ == '__main__':
    main()
