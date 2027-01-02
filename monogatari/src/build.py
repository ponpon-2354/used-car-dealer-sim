#!/usr/bin/env python3
"""src/ から ../index.html を作る:  python3 src/build.py"""
import pathlib
S = pathlib.Path(__file__).resolve().parent
rd = lambda n: (S / n).read_text(encoding='utf-8')
head = rd('head.html')
meta = '''width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="中古車屋さん">
<meta name="theme-color" content="#25408a">
<link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest">'''
old = 'width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">'
assert old in head
head = head.replace(old, meta, 1).replace('</style>', rd('web.css') + '</style>', 1)
js = ''.join(rd(n) for n in ['art.js','art2.js','data.js','data2.js','price.js','sim.js','fun.js','mgr.js','eq.js','dark.js','mkt.js','biz.js','fan.js','color.js','paint.js','render.js','ui.js'])
reg = "if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});\n"
(S.parent / 'index.html').write_text(head + '{\n' + js + '}\n' + reg + '</script></body></html>\n', encoding='utf-8')
