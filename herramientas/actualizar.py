#!/usr/bin/env python3
"""Pone en la página el contenido de la carpeta contenido/. La guía completa está en AGENTS.md.

  python3 herramientas/actualizar.py                                 revisa el contenido y actualiza la página
  python3 herramientas/actualizar.py --revisar                       solo revisa, no escribe nada
  python3 herramientas/actualizar.py flyer <id> <imagen> [más…]      convierte el flyer de una sesión
  python3 herramientas/actualizar.py vista <clave> <video|imagen>    convierte la vista previa de unas diapositivas
  python3 herramientas/actualizar.py playground <clave> <video|imagen>   convierte la de un playground

Necesita Python 3.9 o más reciente. Los flyers y las imágenes necesitan Pillow (pip install pillow) y los videos, ffmpeg.
"""
import datetime
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BOGOTA = datetime.timezone(datetime.timedelta(hours=-5))
DIAS = 'lunes martes miércoles jueves viernes sábado domingo'.split()
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
MARCA = '// ↓↓↓ GENERADO por herramientas/actualizar.py desde contenido/. No editar de aquí hacia abajo ↓↓↓\n'

errores, avisos, limpiezas = [], [], []


# ---------- lectura ----------

def lee(nombre):
    ruta = RAIZ / 'contenido' / nombre
    try:
        return json.loads(ruta.read_text(encoding='utf-8'))
    except json.JSONDecodeError as e:
        sys.exit(f'ERROR en contenido/{nombre}, línea {e.lineno}: el JSON está mal escrito ({e.msg}). '
                 'Suele ser una coma que falta o que sobra.')


def texto_de(ruta):
    return ruta.read_text(encoding='utf-8')


def huella(ruta):
    """Versión de un archivo para los enlaces (?v=…): el navegador no mezcla lo viejo con lo nuevo."""
    return hashlib.md5(ruta.read_bytes().replace(b'\r\n', b'\n')).hexdigest()[:8]


def archivos(carpeta, prefijo, extensiones):
    """{clave: ruta} de los archivos «prefijo-clave.ext» de una carpeta."""
    r = {}
    for p in sorted((RAIZ / carpeta).glob(f'{prefijo}*')):
        if p.suffix.lstrip('.') in extensiones:
            r[p.stem[len(prefijo):]] = f'{carpeta}/{p.name}'
    return r


# ---------- revisión ----------

CAMPOS = {'id', 'fecha', 'hora', 'lugar', 'tipo', 'tema', 'titulo', 'dibujo', 'tarjeta', 'descripcion',
          'expone', 'flyer', 'video', 'diapositivas', 'vista', 'playgrounds', 'enlace', 'encuadre'}
# qué parte de un flyer horizontal se ve en las tarjetas, que son verticales
ENCUADRES = {'izquierda': '0%', 'centro': '50%', 'derecha': '100%'}
OBLIGATORIOS = ('id', 'fecha', 'tipo', 'tema', 'titulo', 'dibujo')
# letras con las que se dibuja cada renglón, y cuántos caracteres le caben sin quedar chiquito
LETRAS_PAGINA = {'c': 30, 'g': 18}
LETRAS_TARJETA = {'c': 29, 'g': 18, 'n': 17, 'e': 26}


class Traducciones(dict):
    """Pares español → inglés que usa la página. El mismo texto en español no puede tener dos versiones en inglés."""

    def __init__(self, fijas):
        super().__init__()
        self.fijas = fijas

    def suma(self, es, en, donde):
        otra = self.get(es, self.fijas.get(es))
        if otra is None:
            self[es] = en
        elif otra != en:
            errores.append(f'{donde}: «{es[:60]}» ya está traducido como «{otra[:60]}» en otra parte. '
                           'Usa la misma traducción en los dos lugares.')


def bilingue(o, campo, donde, T):
    """Revisa un texto {"es", "en"}, lo suma a las traducciones y devuelve el español."""
    v = o.get(campo)
    donde = f'{donde}, «{campo}»'
    if not isinstance(v, dict) or set(v) != {'es', 'en'} or not all(isinstance(x, str) and x.strip() for x in v.values()):
        errores.append(f'{donde}: debe ser {{"es": "…", "en": "…"}}, con los dos idiomas escritos.')
        return ''
    for x in v.values():
        if re.search(r'[<>"]', x):
            errores.append(f'{donde}: no uses HTML ni comillas rectas ("); las comillas de la página son « ».')
        if x != x.strip() or '  ' in x or '\n' in x:
            errores.append(f'{donde}: sobran espacios o hay un salto de línea.')
    T.suma(v['es'], v['en'], donde)
    return v['es']


EMOJIS = re.compile('[\U0001F000-\U0001FAFF\U000E0020-\U000E007F\u2600-\u27BF\u2B00-\u2BFF\u231A\u231B\u2328\u23CF'
                    '\u23E9-\u23FA]')
INVISIBLES = re.compile('[\u20E3\uFE0E\uFE0F\u200B-\u200D\u2060\uFEFF]')
LETRAS_RARAS = re.compile('[\U0001D400-\U0001D7FF\uFF01-\uFF5E]+')   # negrillas y cursivas hechas con otros caracteres
# *así*, _así_, ~así~, `así`; una nota al pie como (*) no es una marca
MARCAS = re.compile(r'(?<![\w*_~`])(\*{1,3}|_{1,3}|~{1,2}|`{1,3})(?=[\w¿¡«“"(#*_~`])((?:(?!\n\s*\n).)+?)(?<=[\w?!.,;:»”")…%*_~`])\1(?![\w*_~`])', re.S)
ETIQUETAS = re.compile(r'</?(?:b|i|u|s|em|strong|mark|small|span|font|p)(?:\s[^<>]*)?>|<br\s*/?>', re.I)


def corriente(x, idioma='es'):
    """Deja un texto pegado de WhatsApp, Instagram, etc. como texto corriente: sin emojis, negrillas, cursivas,
    etiquetas, saltos de línea ni comillas rectas. No cambia las palabras."""
    x = re.sub(r'[-–—_=]{4,}', ' ', x)   # rayas para separar
    x = ETIQUETAS.sub(lambda m: ' ' if m[0].lower().startswith(('<br', '<p', '</p')) else '', x)
    x = LETRAS_RARAS.sub(lambda m: unicodedata.normalize('NFKC', m[0]), x)
    x = unicodedata.normalize('NFC', EMOJIS.sub(' ', INVISIBLES.sub('', x)))
    antes = None
    while antes != x:   # las marcas pueden ir una dentro de otra: *_así_*
        antes, x = x, MARCAS.sub(r'\2', x)
    x = re.sub(r'"([^"]*)"', r'«\1»' if idioma == 'es' else r'“\1”', x)
    x = re.sub(r'[^\S\u00a0]+', ' ', x).strip()   # el espacio que no se parte (2 + 2 = 4) se queda
    x = re.sub(r' (?=[,;:!?»”)]|\.(?!\w))', '', x)
    return re.sub(r'(?<=[¡¿«“(]) ', '', x)


def parrafo(o, campo, donde, T, tope=330):
    v = o.get(campo)
    if isinstance(v, dict) and all(isinstance(x, str) for x in v.values()):
        limpio = {k: corriente(x, k) for k, x in v.items()}
        limpiezas.extend(f'{donde}, «{campo}» ({k}): quedó en texto corriente: {limpio[k]}' for k in v if v[k] != limpio[k])
        o = {**o, campo: limpio}
    es = bilingue(o, campo, donde, T)
    if es:
        for idioma, x in o[campo].items():
            if x[-1] not in '.?!»”':
                errores.append(f'{donde}, «{campo}» ({idioma}): debe terminar en punto.')
            if len(x) > tope:
                avisos.append(f'{donde}, «{campo}» ({idioma}): tiene {len(x)} caracteres; el máximo es {tope}.')
    return es


def dibujo(o, campo, donde, T, letras):
    es = bilingue(o, campo, donde, T)
    if not es:
        return es
    for idioma, x in o[campo].items():
        aqui = f'{donde}, «{campo}» ({idioma})'
        renglones = x.split('|')
        if len(renglones) > 3:
            errores.append(f'{aqui}: máximo 3 renglones, hay {len(renglones)}.')
        for r in renglones:
            m = re.fullmatch(r'([a-z]):([^|~]*[^|~\s])(~[ivx]+\.)?', r)
            if not m or m[1] not in letras:
                errores.append(f'{aqui}: el renglón «{r}» debe empezar por {" o ".join(k + ":" for k in letras)} y llevar texto.')
                continue
            if len(m[2]) > letras[m[1]]:
                avisos.append(f'{aqui}: el renglón «{m[2]}» tiene {len(m[2])} letras (máximo {letras[m[1]]} en «{m[1]}:»); '
                              'quedaría más pequeño que los demás. Repártelo en otro renglón.')
            raras = sorted(set(re.findall(r'[^\u0020-\u00ff–—‘’“”…]', m[2])))
            if raras:
                errores.append(f'{aqui}: la letra de los títulos no tiene {" ".join(raras)}.')
        if campo == 'dibujo':
            orden = ''.join(r[:1] for r in renglones)
            if not re.fullmatch(r'cg{1,2}|g{1,3}', orden):
                errores.append(f'{aqui}: primero un renglón en cursiva (c:) y luego uno o dos en condensada (g:).')
            elif orden[0] == 'g' and re.search(r'\s', x):
                avisos.append(f'{aqui}: los títulos de varias palabras empiezan por un renglón en cursiva (c:).')
    return es


def fecha_de(o, donde):
    try:
        return datetime.date.fromisoformat(o.get('fecha', ''))
    except (TypeError, ValueError):
        errores.append(f'{donde}: «fecha» debe ser AAAA-MM-DD, por ejemplo "2027-02-15".')
        return datetime.date(1900, 1, 1)


def hora_de(x, donde):
    if x and not re.fullmatch(r'(1[0-2]|[1-9]):[0-5]\d[AP]M', x):
        errores.append(f'{donde}: «hora» debe escribirse como "10:00AM" o "2:30PM".')


def enlace_de(x, donde, campo):
    if x and not re.fullmatch(r'https://[^\s"<>]+', x):
        errores.append(f'{donde}: «{campo}» debe ser una dirección completa que empiece por https://')
    return x or ''


def presentacion_de(x, donde):
    """Una dirección completa, o un PDF guardado en este repositorio: diapositivas/<id>.pdf"""
    if x and re.fullmatch(r'diapositivas/[a-z0-9-]+\.pdf', x):
        if not (RAIZ / x).is_file():
            errores.append(f'{donde}: no está el archivo {x}. Cópialo a la carpeta diapositivas/.')
        return x
    return enlace_de(x, donde, 'diapositivas')


def video_de(x, donde):
    """Acepta el código de YouTube o la dirección completa del video."""
    if not x:
        return ''
    m = re.search(r'(?:v=|youtu\.be/|/live/|/embed/|/shorts/|^)([\w-]{11})(?:$|[?&#/])', x)
    if not m:
        errores.append(f'{donde}: «video» debe ser el código de 11 caracteres del video de YouTube, o su dirección.')
        return ''
    return m[1]


def revisa_sesiones(lista, temas, playgrounds, medios, T):
    salida, vistos = [], set()
    for o in lista:
        i = o.get('id', '')
        donde = f'sesión «{i or o.get("fecha", "?")}»'
        for c in sorted(set(o) - CAMPOS):
            errores.append(f'{donde}: el campo «{c}» no existe. Los que hay son: {", ".join(sorted(CAMPOS))}.')
        for c in OBLIGATORIOS:
            if not o.get(c):
                errores.append(f'{donde}: falta «{c}».')
        if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', i):
            errores.append(f'{donde}: «id» va en minúsculas, sin tildes, con guiones: "redes-recurrentes".')
        if i in vistos:
            errores.append(f'{donde}: el «id» está repetido.')
        vistos.add(i)
        dia = fecha_de(o, donde)
        hora_de(o.get('hora'), donde)
        for campo, grupo in (('tipo', 'tipos'), ('tema', 'temas')):
            if o.get(campo) and o[campo] not in temas[grupo]:
                errores.append(f'{donde}: el {campo} «{o[campo]}» no está en contenido/temas.json. Usa uno de los que hay '
                               f'({", ".join(temas[grupo])}) o agrégalo allí con su traducción.')
        flyer = o.get('flyer', [])
        if not isinstance(flyer, list):
            errores.append(f'{donde}: «flyer» es una lista: ["{i}"].')
            flyer = []
        for k in flyer:
            if k not in medios['afiche'] or k not in medios['mini']:
                errores.append(f'{donde}: no están las imágenes del flyer «{k}». Créalas con: '
                               f'python3 herramientas/actualizar.py flyer {i} <imagen>')
        if o.get('encuadre') and o['encuadre'] not in ENCUADRES:
            errores.append(f'{donde}: «encuadre» es izquierda, centro o derecha.')
        if not flyer and not o.get('tarjeta'):
            errores.append(f'{donde}: sin flyer necesita «tarjeta», el título dibujado que va en su lugar.')
        juegos = o.get('playgrounds', [])
        for k in juegos:
            if k not in playgrounds:
                errores.append(f'{donde}: el playground «{k}» no está en contenido/playgrounds.json.')
        vista = o.get('vista', '')
        if vista and not o.get('diapositivas'):
            errores.append(f'{donde}: hay «vista» pero falta «diapositivas», la dirección de la presentación.')
        if vista and vista not in medios['vista']:
            errores.append(f'{donde}: no está img/vista-{vista}.jpg. Créala con: '
                           f'python3 herramientas/actualizar.py vista {vista} <video o imagen>')
        if o.get('diapositivas') and not vista:
            avisos.append(f'{donde}: las diapositivas no tienen «vista» (video o imagen de muestra); saldrá un fondo liso.')
        expone = o.get('expone', [])
        if not isinstance(expone, list) or any(',' in x or x != x.strip() for x in expone):
            errores.append(f'{donde}: «expone» es una lista con un nombre por elemento: ["Ana Pérez", "Luis Díaz"].')
            expone = []
        salida.append({
            'id': i, 'fecha': dia.isoformat(), 'hora': o.get('hora', ''),
            'lugar': bilingue(o, 'lugar', donde, T) if 'lugar' in o else '',
            'titulo': bilingue(o, 'titulo', donde, T), 'tipo': o.get('tipo', ''), 'seccion': o.get('tema', ''),
            'expo': ', '.join(expone), 'desc': parrafo(o, 'descripcion', donde, T, 900) if 'descripcion' in o else '',
            'canvas': flyer, 'encuadre': ENCUADRES.get(o.get('encuadre'), ''), 'youtube': video_de(o.get('video'), donde),
            'html': presentacion_de(o.get('diapositivas'), donde), 'prev': vista,
            'juegos': juegos, 'enlace': enlace_de(o.get('enlace'), donde, 'enlace'),
            'dibujo': dibujo(o, 'dibujo', donde, T, LETRAS_PAGINA),
            'tarjeta': dibujo(o, 'tarjeta', donde, T, LETRAS_TARJETA) if 'tarjeta' in o else '',
        })
    # la más reciente primero; las del mismo día quedan en el orden del archivo
    salida.sort(key=lambda s: s['fecha'], reverse=True)
    return salida


def version_de(carpeta):
    """Versión de un playground propio: cambia si cambia cualquiera de sus archivos."""
    partes = [f'{p.relative_to(RAIZ).as_posix()} {huella(p)}' for p in sorted((RAIZ / carpeta).rglob('*'))
              if p.is_file() and p.name != 'index.html']
    return hashlib.md5('\n'.join(partes).encode()).hexdigest()[:8]


def revisa_playgrounds(lista, medios, T):
    r = []
    for o in lista:
        k = o.get('clave', '')
        donde = f'playground «{k}»'
        if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', k):
            errores.append(f'{donde}: «clave» va en minúsculas, sin tildes y con guiones.')
        if k not in medios['playground']:
            errores.append(f'{donde}: no está img/playground-{k}.jpg. Créala con: '
                           f'python3 herramientas/actualizar.py playground {k} <video o imagen>')
        url = o.get('url', '')
        # los playgrounds propios están en este repositorio: "playgrounds/<clave>/"
        propio = url == f'playgrounds/{k}/' and (RAIZ / url / 'juego.js').exists() and (RAIZ / url / 'index.html').exists()
        if not propio:
            url = enlace_de(url, donde, 'url')
            if o.get('hogar'):
                errores.append(f'{donde}: «hogar» es solo para los playgrounds de este repositorio, con su carpeta playgrounds/{k}/.')
        r.append([k, bilingue(o, 'nombre', donde, T), parrafo(o, 'descripcion', donde, T), url] +
                 ([bool(o.get('hogar')), version_de(url)] if propio else []))
    return r


def alto(ruta):
    """Alto que tendría esta imagen WebP con 540 de ancho (lee solo el encabezado: no necesita Pillow)."""
    b = (RAIZ / ruta).read_bytes()[:30]
    if b[12:16] == b'VP8 ':
        w, h = (int.from_bytes(b[i:i + 2], 'little') & 0x3fff for i in (26, 28))
    elif b[12:16] == b'VP8L':
        n = int.from_bytes(b[21:25], 'little')
        w, h = (n & 0x3fff) + 1, (n >> 14 & 0x3fff) + 1
    else:
        w, h = (int.from_bytes(b[i:i + 3], 'little') + 1 for i in (24, 27))
    return round(540 * h / w)


def revisa_receso(o, medios, T):
    donde = 'receso.json, «semestre»'
    x, y = o['semestre'], o['semana']
    hora_de(x.get('hora'), donde)
    if x.get('flyer') not in medios['afiche'] or x.get('flyer') not in medios['mini']:
        errores.append(f'{donde}: no está la imagen del flyer «{x.get("flyer")}». Créala con: '
                       f'python3 herramientas/actualizar.py flyer {x.get("flyer")} <imagen>')
    semestre = {'hora': x.get('hora', ''), 'dia': bilingue(x, 'dia', donde, T), 'lugar': bilingue(x, 'lugar', donde, T),
                'texto': parrafo(x, 'texto', donde, T), 'flyer': x.get('flyer', ''), 'alt': bilingue(x, 'alt', donde, T)}
    donde = 'receso.json, «semana»'
    return {'semestre': semestre, 'semana': {'texto': parrafo(y, 'texto', donde, T), 'tarjeta': dibujo(y, 'tarjeta', donde, T, LETRAS_TARJETA)}}


def revisa_cronograma(o, sesiones, temas, T):
    donde = 'cronograma.json'
    h = o['horario']
    hora_de(h.get('hora'), donde)
    ids = {s['id'] for s in sesiones}
    filas = []
    for f in o['filas']:
        aqui = f'{donde}, fila «{f.get("n")}»'
        dia = fecha_de(f, aqui).isoformat()
        if f.get('festivo'):
            filas.append([f.get('n', ''), 'Festivo', dia, '', '', ''])
            continue
        if f.get('tipo') not in temas['tipos']:
            errores.append(f'{aqui}: el tipo «{f.get("tipo")}» no está en contenido/temas.json.')
        # la fila enlaza sola a la sesión de su día; «sesion» lo cambia ("" para que no enlace)
        mismo_dia = [s['id'] for s in sesiones if s['fecha'] == dia]
        sesion = f.get('sesion', mismo_dia[0] if len(mismo_dia) == 1 else '')
        if sesion and sesion not in ids:
            errores.append(f'{aqui}: la sesión «{sesion}» no existe.')
        filas.append([f.get('n', ''), bilingue(f, 'tema', aqui, T), dia, f.get('tipo', ''), f.get('expone', ''), sesion])
    return {'semestre': o['semestre'], 'intro': parrafo(o, 'intro', donde, T, 600),
            'guia': [bilingue(o['guia'], 'texto', donde, T), enlace_de(o['guia']['url'], donde, 'guia')] if o.get('guia') else None,
            'dia': bilingue(h, 'dia', donde, T), 'hora': h.get('hora', ''), 'lugar': bilingue(h, 'lugar', donde, T),
            'inicio': bilingue(h, 'inicio', donde, T) if h.get('inicio') else '',
            'hoja': enlace_de(o.get('hoja'), donde, 'hoja'), 'temas': list(temas['temas']), 'filas': filas}


# textos que la página necesita, con su nombre en contenido/textos.txt
TEXTOS = set('''enlace.youtube enlace.instagram enlace.whatsapp contacto.titulo contacto.correos hogar.lema hogar.quienes
    hogar.quienes.mas hogar.hacemos hogar.hacemos.mas hogar.todos.titulo hogar.todos hogar.minimos.titulo hogar.minimos
    hogar.recomendados.titulo hogar.recomendados hogar.equipo.titulo hogar.explora hogar.playgrounds.titulo hogar.pregunta
    hogar.pregunta.grande hogar.respuesta hogar.boton.youtube hogar.boton.instagram hogar.boton.whatsapp hogar.grafo
    sesiones.intro sesiones.proxima sesiones.anteriores cronograma.horario cronograma.nota playgrounds.intro participar.intro
    participar.lugar participar.whatsapp proyecto.rag proyecto.electroencefalografo proyecto.divulgacion proyecto.senas'''.split())
# otros nombres que se pueden agregar: semestres pasados, y equipo y videos de cualquier proyecto
TEXTOS_LIBRES = re.compile(r'cronograma\.\d{4}-[12]|proyecto\.(rag|electroencefalografo|divulgacion|senas)\.(equipo|videos)')
SIN_IDIOMA = re.compile(r'enlace\..*|contacto\.correos|.*\.(equipo|videos)')


def lee_textos():
    """{nombre: [español, inglés]}; los párrafos quedan separados por un renglón en blanco. Igual que en js/pagina.js."""
    r, q, i = {}, None, 0
    for l in (RAIZ / 'contenido/textos.txt').read_text(encoding='utf-8-sig').splitlines():
        if m := re.fullmatch(r'\[([a-z0-9.-]+)\]\s*', l):
            if m[1] in r:
                errores.append(f'textos.txt: el texto [{m[1]}] está dos veces.')
            q, i = r.setdefault(m[1], [[], []]), 0
            continue
        if q is None or l.startswith('#'):
            continue
        k = re.match(r'(es|en):(.*)', l)
        if k:
            i = int(k[1] == 'en')
        q[i].append((k[2] if k else l).strip())

    def une(v):
        if any(x.startswith('- ') for x in v):
            return '\n'.join(filter(None, v))
        return '\n\n'.join(p.replace('\n', ' ') for p in re.split(r'\n{2,}', '\n'.join(v).strip()))
    return {k: [une(x) for x in v] for k, v in r.items()}


def revisa_textos(sesiones, medios, T):
    r, textos = {}, lee_textos()
    for k in sorted(TEXTOS - set(textos)):
        errores.append(f'textos.txt: falta el texto [{k}].')
    for k, (es, en) in textos.items():
        donde = f'textos.txt, [{k}]'
        if k not in TEXTOS and not TEXTOS_LIBRES.fullmatch(k):
            avisos.append(f'{donde}: la página no usa ese nombre. ¿Está mal escrito?')
            continue
        if not es or not en and not SIN_IDIOMA.fullmatch(k):
            errores.append(f'{donde}: está vacío o le falta un idioma. Va un renglón que empieza por «es:» y otro por «en:».')
            continue
        for x in (es, en):
            if '](' in re.sub(r'\[[^\]]+\]\((https?:[^\s)]+|#[\w-]*|hoja)\)', '', x):
                errores.append(f'{donde}: hay un enlace mal escrito. Se escriben así: [texto](https://direccion)')
        if k.startswith('enlace.'):
            enlace_de(es, donde, k)
        if m := re.fullmatch(r'cronograma\.(\d{4})-([12])', k):
            if not any(s['fecha'][:4] == m[1] and (s['fecha'][5:7] < '08') == (m[2] == '1') for s in sesiones):
                avisos.append(f'{donde}: no hay sesiones de ese semestre, así que no sale en la página.')
        filas = [[y.strip() for y in x[2:].split('|')] for x in es.split('\n') if x.startswith('- ')]
        if k.endswith('.equipo'):
            for f in filas:
                if len(f) > 3 and f[3] not in medios['miembro']:
                    errores.append(f'{donde}: no está la foto img/miembro-{f[3]}.webp de {f[0]}.')
        if k.endswith('.videos'):
            for f in filas:
                if len(f) != 4 or not all(f):
                    errores.append(f'{donde}: cada video lleva cuatro partes: - código | AAAA-MM-DD | título | título en inglés')
                    continue
                video_de(f[0], donde)
                fecha_de({'fecha': f[1]}, donde)
        if en and en != es:
            T.suma(es, en, donde)
        r[k] = es
    return r


# ---------- escritura ----------

def js(o, renglones=False):
    if renglones and isinstance(o, list):
        return '[\n' + ',\n'.join(js(x) for x in o) + '\n]'
    return json.dumps(o, ensure_ascii=False, indent=1 if renglones else None).replace('</', '<\\/')


def arma():
    """Revisa todo el contenido y devuelve (archivos por escribir, sesiones, cronograma)."""
    temas = lee('temas.json')
    medios = {'afiche': archivos('img', 'afiche-', ('webp',)), 'mini': archivos('img', 'mini-', ('webp',)),
              'vista': archivos('img', 'vista-', ('jpg',)), 'playground': archivos('img', 'playground-', ('jpg',)),
              'miembro': archivos('img', 'miembro-', ('webp',))}
    ingles = RAIZ / 'js/ingles.js'
    fijo = texto_de(ingles).split(MARCA)[0]
    fijas = json.loads(re.search(r'window\.EN=(\{.*?\n\});', fijo, re.S)[1])
    T = Traducciones(fijas)
    for grupo in temas.values():
        for es, en in grupo.items():
            T.suma(es, en, 'temas.json')

    juegos = revisa_playgrounds(lee('playgrounds.json'), medios, T)
    sesiones = revisa_sesiones(lee('sesiones.json'), temas, [j[0] for j in juegos], medios, T)
    receso = revisa_receso(lee('receso.json'), medios, T)
    cronograma = revisa_cronograma(lee('cronograma.json'), sesiones, temas, T)
    textos = revisa_textos(sesiones, medios, T)

    # imágenes y videos: clave → archivo
    imagenes = {p.stem: f'img/{p.name}' for p in sorted((RAIZ / 'img').glob('losa*.webp'))}
    imagenes |= medios['afiche']
    altos = {k: a for k, v in medios['mini'].items() if (a := alto(v)) > 685}
    imagenes |= {f'p-{k}': v for k, v in medios['vista'].items()}
    imagenes |= {f'm-{k}': v for k, v in medios['miembro'].items()}
    imagenes |= {f'j-{k}': v for k, v in medios['playground'].items()}
    videos = {}
    for p in sorted((RAIZ / 'video').glob('*.mp4')):
        videos[re.sub(r'^playground-', 'j-', p.stem)] = f'video/{p.name}'

    datos = f'''// GENERADO por herramientas/actualizar.py desde la carpeta contenido/. No editar a mano: ver AGENTS.md
// Sesiones: una por línea, de la más reciente a la más antigua
window.DATOS={js([{k: v for k, v in s.items() if k not in ('dibujo', 'tarjeta')} for s in sesiones], True)};
// Título de las tarjetas sin flyer y la letra de cada renglón (g: condensada, e: condensada espaciada, n: gótica, c: caligráfica)
window.TITULOS={js({s['id']: s['tarjeta'] for s in sesiones if s['tarjeta']}, True)};
// Títulos en la página de cada sesión: primero cursiva (c:) y luego condensada (g:)
window.TITULOS_SESION={js({s['id']: s['dibujo'] for s in sesiones}, True)};
// Lo que se ve en «Próxima sesión» cuando no hay ninguna programada
window.RECESO={js(receso)};
// Playgrounds: clave (imagen y video), nombre, descripción y enlace; los propios, además, si van en Hogar y su versión
window.JUEGOS={js(juegos, True)};
// Cronograma. «temas» es el orden de las tablas de semestres pasados. Filas: número, tema, fecha, tipo, expositor y sesión que enlaza
window.CALENDARIO={js(cronograma)};
// Textos fijos, de contenido/textos.txt. La página vuelve a leer ese archivo al abrirse, por si cambió después
window.TEXTOS={js(textos, True)};
window.RUTA_TEXTOS="contenido/textos.txt?v={huella(RAIZ / 'contenido/textos.txt')}";
window.VIDEOS={js(videos, True)};
window.IMGS={js(imagenes, True)};
window.MINIS={js(medios['mini'])};
// Alto, para 540 de ancho, de los flyers que no son 4:5: así «Próxima sesión» les guarda su espacio antes de que carguen
window.ALTOS={js(altos)};
window.RUTA_GRAFO="js/grafo.js?v={huella(RAIZ / 'js/grafo.js')}";
window.RUTA_PESCADOR="js/pescador.js?v={huella(RAIZ / 'js/pescador.js')}";
'''
    return {ingles: fijo + MARCA + f'Object.assign(window.EN,{js(dict(sorted(T.items())), True)});\n',
            RAIZ / 'js/datos.js': datos}, sesiones, cronograma


def escribe(nuevos):
    for ruta, texto in nuevos.items():
        with open(ruta, 'w', encoding='utf-8', newline='\n') as f:
            f.write(texto)
    indice = RAIZ / 'index.html'
    html = re.sub(r'((?:css|js)/[\w.]+\.(?:css|js))(\?v=\w+)?"', lambda m: f'{m[1]}?v={huella(RAIZ / m[1])}"', texto_de(indice))
    with open(indice, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    for pagina in (RAIZ / 'playgrounds').glob('*/index.html'):
        v = version_de(pagina.parent.relative_to(RAIZ))
        html = re.sub(r'src="juego\.js(\?v=\w+)?"', f'src="juego.js?v={v}"', texto_de(pagina))
        with open(pagina, 'w', encoding='utf-8', newline='\n') as f:
            f.write(html)


def termina(s):
    """Hasta cuándo sale una sesión como «Próxima sesión»: tres horas después de empezar. Igual que en js/pagina.js."""
    m = re.fullmatch(r'(\d+):(\d\d)([AP])M', s['hora'])
    if not m:
        return s['fecha'] + 'T23:59'
    return f"{s['fecha']}T{min(23, int(m[1]) % 12 + (12 if m[3] == 'P' else 0) + 3):02}:{m[2]}"


def resume(sesiones, cronograma):
    ahora = datetime.datetime.now(BOGOTA).strftime('%Y-%m-%dT%H:%M')
    pasadas = [s for s in sesiones if termina(s) < ahora]
    faltan = [s for s in sesiones if termina(s) >= ahora][::-1]

    def nombre(s):
        d = datetime.date.fromisoformat(s['fecha'])
        return f"{s['titulo']} ({DIAS[d.weekday()]} {d.day} de {MESES[d.month - 1]} de {d.year}{', ' + s['hora'] if s['hora'] else ''})"

    print(f'\n{len(sesiones)} sesiones. Así queda la pestaña Sesiones hoy:')
    if faltan:
        s = faltan[0]
        print(f'  Próxima sesión: {nombre(s)}. Pasa sola a «Sesiones anteriores» tres horas después de empezar.')
        vacios = [n for n, k in (('hora', 'hora'), ('lugar', 'lugar'), ('descripción', 'desc'), ('flyer', 'canvas')) if not s[k]]
        if vacios:
            print(f'    Le falta: {", ".join(vacios)}.')
        for x in faltan[1:]:
            print(f'  Después: {nombre(x)}. No se muestra hasta que pase la anterior.')
    else:
        filas = [f[2] for f in cronograma['filas'] if f[3]]
        en_curso = any(f < ahora[:10] for f in filas) and any(f >= ahora[:10] for f in filas)
        print('  Próxima sesión: no hay ninguna programada. Se muestra ' + (
            'la fecha que sigue en el cronograma con el aviso «semana» de contenido/receso.json: falta agregar la sesión.' if en_curso
            else 'el aviso «semestre» de contenido/receso.json.'))
    if pasadas:
        s = pasadas[0]
        vacios = [n for n, k in (('video de YouTube', 'youtube'), ('diapositivas', 'html'), ('descripción', 'desc'), ('flyer', 'canvas')) if not s[k]]
        print(f'  Primera de «Sesiones anteriores»: {nombre(s)}.' + (f' Todavía no tiene: {", ".join(vacios)}.' if vacios else ''))


def informa():
    for x in limpiezas:
        print('LIMPIO ', x)
    for x in avisos:
        print('AVISO  ', x)
    for x in errores:
        print('ERROR  ', x)
    if errores:
        sys.exit(f'\n{len(errores)} error(es). No se cambió nada en la página: corrígelos y vuelve a correr la herramienta.')


# ---------- imágenes y videos ----------

def imagen_de(ruta):
    try:
        from PIL import Image
    except ImportError:
        sys.exit('ERROR: falta Pillow. Instálalo con: pip install pillow')
    try:
        return Image.open(ruta).convert('RGB')
    except OSError:
        sys.exit(f'ERROR: no pude abrir «{ruta}» como imagen. Usa PNG, JPG o WebP.')


def flyer(clave, rutas):
    claves = []
    for n, ruta in enumerate(rutas, 1):
        im = imagen_de(ruta)
        ancho = im.width / im.height > 1.2
        if not ancho and min(abs(im.width / im.height - r) for r in (.8, .7071)) > .012:
            sys.exit(f'ERROR: «{ruta}» mide {im.width}×{im.height}. Los flyers son verticales, 4:5 (1080×1350) o A4, u horizontales: '
                     'expórtalo así, no lo estires ni lo recortes.')
        if im.width < 1000:
            print(f'AVISO   «{ruta}» mide {im.width}×{im.height} y se verá borroso; lo ideal es 1080×1350.')
        k = clave if n == 1 else f'{clave}-{n}'
        im.thumbnail((1920, 1530) if ancho else (1080, 1530))
        im.save(RAIZ / f'img/afiche-{k}.webp', 'WEBP', quality=88, method=6)
        im.thumbnail((1600, 675) if ancho else (540, 765))
        im.save(RAIZ / f'img/mini-{k}.webp', 'WEBP', quality=82, method=6)
        claves.append(k)
        if ancho:
            print('AVISO   Es horizontal: en las tarjetas sale recortado a vertical. Con "encuadre": "izquierda", "centro" o "derecha" '
                  'en la sesión eliges qué parte se ve; dentro de la sesión sale completo.')
    print(f'Listo: {len(claves)} imagen(es). En la sesión pon:  "flyer": {json.dumps(claves)}')


def muestra(tipo, clave, ruta):
    """Vista previa de unas diapositivas (800×450) o de un playground (960×540): video corto sin sonido y su imagen."""
    an, al = (800, 450) if tipo == 'vista' else (960, 540)
    foto = RAIZ / f'img/{tipo}-{clave}.jpg'
    video = RAIZ / f'video/{clave if tipo == "vista" else "playground-" + clave}.mp4'
    if Path(ruta).suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp'):
        from_video, im = False, imagen_de(ruta)
    else:
        from_video = True
        if not shutil.which('ffmpeg'):
            sys.exit('ERROR: falta ffmpeg para convertir el video. Instálalo, o usa una imagen en lugar del video.')
        with tempfile.TemporaryDirectory() as t:
            cuadro = Path(t) / 'cuadro.png'
            marco = f'scale={an}:{al}:force_original_aspect_ratio=increase,crop={an}:{al}'
            base = ['ffmpeg', '-y', '-v', 'error']
            subprocess.run(base + ['-i', str(ruta), '-t', '16', '-an', '-vf', marco + ',fps=30', '-c:v', 'libx264', '-preset', 'slow',
                                   '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(video)], check=True)
            subprocess.run(base + ['-ss', '1', '-i', str(video), '-frames:v', '1', str(cuadro)], check=True)
            im = imagen_de(cuadro)
    escala = max(an / im.width, al / im.height)
    im = im.resize((round(im.width * escala), round(im.height * escala)))
    x, y = (im.width - an) // 2, (im.height - al) // 2
    im.crop((x, y, x + an, y + al)).save(foto, quality=86)
    print(f'Listo: {foto.relative_to(RAIZ)}' + (f' y {video.relative_to(RAIZ)} ({video.stat().st_size / 1e6:.1f} MB)' if from_video else ''))
    if tipo == 'vista':
        print(f'En la sesión pon:  "vista": "{clave}"')


def main():
    a = sys.argv[1:]
    if a and a[0] in ('flyer', 'vista', 'playground'):
        if len(a) < 3:
            sys.exit(__doc__)
        if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', a[1]):
            sys.exit(f'ERROR: «{a[1]}» va en minúsculas, sin tildes y con guiones.')
        for r in a[2:]:
            if not Path(r).is_file():
                sys.exit(f'ERROR: no existe el archivo «{r}».')
        return flyer(a[1], a[2:]) if a[0] == 'flyer' else muestra(a[0], a[1], a[2])
    if a and a != ['--revisar']:
        sys.exit(__doc__)
    nuevos, sesiones, cronograma = arma()
    informa()
    if a:
        viejos = [p for p, t in nuevos.items() if texto_de(p) != t]
        print('Todo bien.' if not viejos else 'El contenido está bien, pero la página no está al día: corre la herramienta sin --revisar.')
    else:
        escribe(nuevos)
        print('Página actualizada: js/datos.js, js/ingles.js e index.html.')
    resume(sesiones, cronograma)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
