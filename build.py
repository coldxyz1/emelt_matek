#!/usr/bin/env python3
"""Builds data.js from content/*.md (feladattípusok + szóbeli tételek)."""
import re, json, html, glob, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
MATH = re.compile(r'(\$\$.+?\$\$|\$.+?\$)', re.S)


def inline(text):
    """Escape HTML and apply **bold** / *italic* outside of $math$."""
    out = []
    text = re.sub(r'\*\*(.+?)\*\*', '\x01\\1\x02', text)
    for part in MATH.split(text):
        if not part:
            continue
        if part.startswith('$'):
            out.append(html.escape(part, quote=False))
        else:
            s = html.escape(part, quote=False)
            s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
            s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', s)
            out.append(s)
    return ''.join(out).replace('\x01', '<strong>').replace('\x02', '</strong>')


def md(text):
    lines = [l.rstrip() for l in text.strip().split('\n')]
    out, buf, lst = [], [], None

    def flush_p():
        nonlocal buf
        if buf:
            out.append('<p>' + inline(' '.join(buf)) + '</p>')
            buf = []

    def close_list():
        nonlocal lst
        if lst:
            out.append('</%s>' % lst)
            lst = None

    for l in lines:
        m_ul = re.match(r'^\s*[-•]\s+(.*)', l)
        m_ol = re.match(r'^\s*\d+\.\s+(.*)', l)
        if m_ul or m_ol:
            flush_p()
            kind = 'ul' if m_ul else 'ol'
            if lst != kind:
                close_list()
                out.append('<%s>' % kind)
                lst = kind
            out.append('<li>' + inline((m_ul or m_ol).group(1)) + '</li>')
        elif not l.strip():
            flush_p(); close_list()
        else:
            if lst:
                close_list()
            buf.append(l.strip())
    flush_p(); close_list()
    return ''.join(out)


def parse_qas(text):
    """Q:/A:/S: blocks -> list of problems."""
    probs, cur, last = [], None, None
    for raw in text.strip().split('\n'):
        l = raw.rstrip()
        m = re.match(r'^(Q|A|S):\s?(.*)', l)
        if m:
            tag, body = m.groups()
            if tag == 'Q':
                cur = {'q': body, 'a': '', 'steps': []}
                probs.append(cur)
                last = ('q', None)
            elif tag == 'A':
                cur['a'] = body; last = ('a', None)
            else:
                cur['steps'].append(body); last = ('s', len(cur['steps']) - 1)
        elif l.strip() and cur is not None:
            if last[0] == 'q':
                cur['q'] += ' ' + l.strip()
            elif last[0] == 's':
                cur['steps'][last[1]] += ' ' + l.strip()
    res = []
    for p in probs:
        steps = []
        for s in p['steps']:
            t, _, pts = s.partition('‖')
            steps.append({'t': inline(t.strip()), 'p': pts.strip()})
        res.append({'q': inline(p['q']), 'a': inline(p['a']), 'steps': steps})
    return res


def split_blocks(text, kind):
    return [b for b in re.split(r'^=== %s ' % kind, text, flags=re.M)[1:]]


def parse_sections(block):
    head, *rest = re.split(r'^--- ', block, flags=re.M)
    hl = head.strip().split('\n')
    meta = {'id': hl[0].strip()}
    for l in hl[1:]:
        if ':' in l:
            k, v = l.split(':', 1)
            meta[k.strip()] = v.strip()
    secs = []
    for s in rest:
        first, _, body = s.partition('\n')
        name, _, arg = first.strip().partition(' ')
        secs.append((name, arg.strip(), body))
    return meta, secs


def build():
    types, tetelek = [], []
    for f in sorted(glob.glob(os.path.join(ROOT, 'content', 't*.md'))):
        for b in split_blocks(open(f, encoding='utf-8').read(), 'TYPE'):
            meta, secs = parse_sections(b)
            t = {'id': meta['id'], 'title': inline(meta['title']), 'plain': meta['title'],
                 'topic': meta['topic'], 'gen': meta.get('gen')}
            for name, arg, body in secs:
                if name in ('pelda', 'gyak'):
                    t[name] = parse_qas(body)
                else:
                    t[name] = md(body)
            types.append(t)
    for f in sorted(glob.glob(os.path.join(ROOT, 'content', 's*.md'))):
        for b in split_blocks(open(f, encoding='utf-8').read(), 'TETEL'):
            meta, secs = parse_sections(b)
            t = {'n': int(meta['id']), 'title': inline(meta['title']), 'plain': meta['title'],
                 'defs': [], 'thms': []}
            for name, arg, body in secs:
                if name == 'def':
                    t['defs'].append({'name': inline(arg), 'plain': arg, 'html': md(body)})
                elif name == 'tetel':
                    stmt, _, proof = body.partition('proof:')
                    t['thms'].append({'name': inline(arg), 'plain': arg,
                                      'note': md(stmt) if stmt.strip() else '',
                                      'proof': md(proof)})
                elif name == 'feladat':
                    t['feladat'] = parse_qas(body)
                else:
                    t[name] = md(body)
            tetelek.append(t)
    tetelek.sort(key=lambda x: x['n'])
    data = {'types': types, 'tetelek': tetelek}
    js = 'window.DATA=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(ROOT, 'data.js'), 'w', encoding='utf-8').write(js)
    print(f'{len(types)} típus, {len(tetelek)} tétel, {len(js)//1024} KB')
    # sanity: unbalanced $
    bad = 0
    for t in types + tetelek:
        s = json.dumps(t, ensure_ascii=False)
        if s.count('$') % 2:
            print('Páratlan $ :', t.get('id', t.get('n'))); bad += 1
    return bad


if __name__ == '__main__':
    sys.exit(build())
