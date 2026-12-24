# Cómo actualizar las sesiones de la página de AtarraIA

Esta guía es para quien actualiza la página cada semana, persona o agente, aunque nunca haya visto el proyecto. Con seguirla en orden alcanza.

AtarraIA es el semillero de redes neuronales de la Universidad Nacional de Colombia, sede Medellín. Esta es su página: estática, sin instalación, en español e inglés. Se ve en <https://mrjuankx.github.io/AtarraiaDemo/> apenas se sube un cambio a la rama `main`.

> **Alcance.** Este repositorio es la demo con la que se preparó la página. Desde el 24 de diciembre de 2026 la página oficial es <https://atarraia.github.io/> y las sesiones se actualizan en su repositorio, <https://github.com/AtarraIA/AtarraIA.github.io>, con su propia copia de esta guía. Lo que se cambie aquí no llega allá.

## La idea en un minuto

1. El contenido está en la carpeta `contenido/`. **Es lo único que se escribe a mano.**
2. `python3 herramientas/actualizar.py` lo revisa y lo pone en la página. Si algo falta o rompe el estilo, lo dice y no cambia nada.
3. El diseño (tamaños, colores, letras, animaciones, traducción de fechas, orden, semestres) sale solo. No hay que tocar HTML, CSS ni JavaScript.

Lo que la página hace por su cuenta:

- **La próxima sesión pasa sola a «Sesiones anteriores»** tres horas después de su hora de inicio (hora de Colombia). No hay que moverla ni borrarla.
- «Próxima sesión» muestra la más cercana que no haya pasado. Si hay varias programadas, las demás esperan su turno.
- Si no hay ninguna programada, a mitad de semestre muestra la fecha que sigue en el cronograma con un «Muy pronto»; entre un semestre y otro, el aviso «Volveremos». Los dos textos están en `contenido/receso.json`.
- Los botones de semestre (2026-1, 2026-2…) aparecen cuando hay sesiones de ese semestre. Enero a julio es `-1`; agosto a diciembre, `-2`.
- **«Próxima sesión» sale en Hogar y en Sesiones, y es el mismo bloque**: se cambia una vez, en `contenido/`, y cambia en los dos lados.
- **La luz de color detrás de «Próxima sesión» sale sola de los colores del flyer** que esté puesto (o del fondo de la tarjeta, si no hay flyer). No hay que escoger ni escribir ningún color.
- **El cronograma se lee en vivo de la [hoja de cálculo](https://docs.google.com/spreadsheets/d/1eosmXTDAsBMHL3bpT-_GoqDiT-bLCEr47ngbs_K0CyA/edit#gid=333864661)** cada vez que alguien abre la página: lo que se cambia en la hoja se ve sin tocar este repositorio. Las `filas` de `contenido/cronograma.json` son la copia que se muestra si Google no responde.
- La fila del cronograma se enlaza sola con la sesión de su misma fecha.
- **Los textos fijos se leen en vivo de [`contenido/textos.txt`](contenido/textos.txt)**: si alguien lo edita y lo guarda directamente en GitHub, la página muestra el cambio en uno o dos minutos, sin correr nada ([más abajo](#cambiar-los-textos-de-la-página)).
- En «Sesiones anteriores», el filtro (Grabación, Diapositivas, Playground) y los símbolos de cada tarjeta salen solos de `video`, `diapositivas` y `playgrounds`.
- La tabla de un semestre pasado, en Cronograma, sale sola de sus sesiones, agrupadas por `tema`.

## Qué hay que tener a mano

Pide lo que falte, todo en un solo mensaje. **No inventes datos**: si algo no existe todavía, omite ese campo y dilo al terminar. La página no deja huecos.

| Dato | Para anunciar la sesión | Cuando ya pasó |
|---|---|---|
| Título, fecha, hora y lugar | sí | |
| Quién la hace | sí | |
| Tipo y tema (el texto pequeño de arriba) | sí | |
| Descripción | sí | se ajusta si la sesión cambió |
| Flyer (imagen 1080×1350) | sí | |
| Video de YouTube | | sí |
| Diapositivas (dirección web) | | sí |
| Playground (dirección web), si lo hay | | sí |

## Cada semana

Son dos cosas y normalmente se hacen juntas: **completar** la sesión que acaba de pasar (pasos 5 a 7) y **anunciar** la que viene (pasos 1 a 4).

Antes de empezar: `git pull`. Se necesita Python 3.9 o más reciente, `pip install pillow` para los flyers y `ffmpeg` para los videos. En Windows el comando es `python` en lugar de `python3`.

### 1. Convertir el flyer

Se diseña en Canva y se exporta en PNG o JPG a 1080×1350 (vertical, 4:5; también sirve A4 vertical), completo, sin recortarlo ni retocarlo.

```
python3 herramientas/actualizar.py flyer redes-recurrentes ~/Descargas/flyer.png
```

`redes-recurrentes` es el `id` de la sesión: corto, en minúsculas, sin tildes, con guiones. Es parte de la dirección de la página (`#sesion-redes-recurrentes`), así que no se cambia después. Si el flyer tiene varias láminas, pásalas en orden en el mismo comando.

### 2. Agregar la sesión

En `contenido/sesiones.json`, pega esto **al principio de la lista**, justo después del `[`, y cambia los valores:

```json
 {
  "id": "redes-recurrentes",
  "fecha": "2027-02-15",
  "hora": "10:00AM",
  "lugar": {"es": "Aula 43-110, UNAL, Campus El Volador", "en": "Room 43-110, UNAL, El Volador campus"},
  "tipo": "Teórica",
  "tema": "Lenguaje y LLMs",
  "titulo": {"es": "Redes neuronales recurrentes", "en": "Recurrent neural networks"},
  "dibujo": {"es": "c:Redes neuronales|g:Recurrentes", "en": "c:Recurrent|g:Neural|g:networks"},
  "descripcion": {
   "es": "Cómo una red puede recordar lo que ya leyó: el estado oculto, el despliegue en el tiempo y por qué los gradientes se desvanecen en secuencias largas.",
   "en": "How a network can remember what it has already read: the hidden state, unrolling through time, and why gradients vanish in long sequences."
  },
  "expone": ["Ana Pérez", "Luis Díaz"],
  "flyer": ["redes-recurrentes"]
 },
```

Todos los campos están explicados en [Los campos de una sesión](#los-campos-de-una-sesión).

### 3. Poner la sesión en el cronograma

La tabla sale de la hoja de cálculo, así que el cambio se hace allí: confirma que el tema, el tipo y quien expone de esa fecha coincidan con la sesión. Si no puedes editar la hoja, dile a quien te lo pidió qué celda hay que cambiar.

Luego deja igual la copia guardada, en `"filas"` de `contenido/cronograma.json`. De ahí sale también **la traducción al inglés del tema**: si un tema solo está en la hoja, en inglés se ve en español. Si no hay fila, agrégala en orden de fecha:

```json
  {"n": 2, "fecha": "2027-02-15", "tema": {"es": "Redes neuronales recurrentes", "en": "Recurrent neural networks"}, "tipo": "Teórica", "expone": "Ana Pérez, Luis Díaz"},
```

Una charla o un evento fuera del curso no necesita fila.

Cómo lee la página la hoja: necesita una fila de títulos con `Tema` y `Fecha` (y, si están, `Sesión #`, `Tipo` y `Expositor`; el orden no importa). La fecha se escribe `7 de septiembre`, `Lunes, Septiembre 7` o `2026-09-07`; sin año, toma el del semestre. `FESTIVO` en el tema marca un festivo. Las filas sin fecha no se muestran: sirven para anotar ideas. La hoja tiene que seguir compartida como «Cualquier persona con el enlace».

### 4. Armar, mirar y subir

Ve a [Armar la página](#armar-la-página), [Revisar con los ojos](#revisar-con-los-ojos) y [Subir](#subir).

### 5. Completar la sesión que ya pasó: video y diapositivas

En la sesión, dentro de `contenido/sesiones.json`, agrega lo que ya exista:

```json
  "video": "dQw4w9WgXcQ",
  "diapositivas": "https://atarraia.github.io/lenguaje/redes-recurrentes.html",
  "vista": "redes-recurrentes",
```

- `video`: el código del video en el [canal de YouTube](https://www.youtube.com/@AtarraIAredesneuronales) o su dirección completa. Tiene que ser público o no listado, y permitir que se inserte en otras páginas.
- `diapositivas`: la dirección de la presentación. Si es un PDF (por ejemplo, exportado de Canva), guárdalo como `diapositivas/<id>.pdf` y escribe `"diapositivas": "diapositivas/<id>.pdf"`. Que pese menos de 20 MB.
- `vista`: el video corto, sin sonido, que se mueve en el recuadro «Presentación». Se crea en el paso 6.

### 6. Crear la vista previa de las diapositivas

Todas las presentaciones tienen una, así que esta también debe tenerla. Consigue el video en este orden:

1. El del sitio oficial, si la presentación ya se publicó allá: `https://raw.githubusercontent.com/AtarraIA/AtarraIA.github.io/main/lenguaje/previews/<nombre>.mp4`
2. Una grabación automática: `node herramientas/grabar.js <dirección de las diapositivas> grabacion.webm` (necesita Playwright). Mírala antes de usarla.
3. Una captura de pantalla horizontal (16:9) de una lámina llamativa. Queda quieta, pero encaja igual.

Luego conviértela; la herramienta la deja en el tamaño y peso de las demás:

```
python3 herramientas/actualizar.py vista redes-recurrentes grabacion.webm
```

Lo ideal es que dure entre 8 y 15 segundos, muestre lo más visual de la sesión y no comience en blanco.

### 7. Registrar un playground

Solo si la sesión tuvo uno. Primero la vista previa, igual que en el paso 6 (`node herramientas/grabar.js` o una captura):

```
python3 herramientas/actualizar.py playground memoria grabacion.webm
```

Luego agrégalo al final de `contenido/playgrounds.json`:

```json
 {
  "clave": "memoria",
  "nombre": {"es": "Memoria de una red recurrente", "en": "Memory of a recurrent network"},
  "descripcion": {
   "es": "Escribe una frase y mira qué recuerda la red después de cada palabra.",
   "en": "Type a sentence and see what the network remembers after each word."
  },
  "url": "https://atarraia.github.io/rnn-playground/"
 }
```

Y nómbralo en la sesión: `"playgrounds": ["memoria"]`. Así sale en la pestaña Playgrounds y también dentro de la sesión.

Tres playgrounds viven en este mismo repositorio, cada uno en su carpeta: `playgrounds/texto/`, `playgrounds/caras/` y `playgrounds/numero/`. Cada carpeta funciona sola (`index.html` es su página y `juego.js` el programa, con sus textos en español e inglés). Por dentro conservan a propósito el aspecto de las diapositivas de donde salieron (fondo negro, sus letras y colores), no el de la página. En Hogar, el de texto va simplificado: sin título, notas, referencias ni «3 vocabularios»; su página conserva todo. En `contenido/playgrounds.json` su `url` es `"playgrounds/<clave>/"`, y los que llevan `"hogar": true` también se pueden usar dentro de Hogar, en «Algunas cositas que hemos hecho», en el orden de la lista. Ese espacio está pensado para tres.

## Cambiar los textos de la página

Los textos de Hogar, Sesiones, Cronograma, Playgrounds, ¿Cómo participar? y Proyectos, los enlaces de las redes y los correos de contacto están en **`contenido/textos.txt`**, en español e inglés. El mismo archivo explica al comienzo cómo se escribe. Hay dos formas de cambiarlos:

- **En GitHub**, sin instalar nada: abre el archivo, oprime el lápiz, cambia el texto y guarda («Commit changes»). La página lo lee cada vez que se abre.
- **Con el repositorio**: edítalo, corre `python3 herramientas/actualizar.py`, que revisa que no falte nada, y sube. Si alguien lo cambió en GitHub, hazlo también en la siguiente actualización: así el texto queda guardado en la página y se ve desde el primer instante.

Cambia siempre los dos idiomas. Si a un texto le falta algo, la página sigue mostrando el anterior.

**Video nuevo de noticias en Divulgación**: agrega un renglón al principio de la lista `[proyecto.divulgacion.videos]`:

```
- dQw4w9WgXcQ | 2027-02-19 | Título del video | Title in English
```

Cualquier proyecto puede tener su lista de videos (`[proyecto.rag.videos]`) o de miembros (`[proyecto.senas.equipo]`). La foto de un miembro es `img/miembro-<clave>.webp`, cuadrada, de 520×520. Mientras un proyecto no tenga ninguna de las dos, sale el botón «¿Cómo participar?».

El menú, los nombres de los proyectos, los botones y los títulos dibujados a mano (SESIONES, CRONOGRAMA, ¿Quiénes somos?…) son parte del diseño y no están en este archivo.

## Los campos de una sesión

Los textos van siempre en los dos idiomas: `{"es": "…", "en": "…"}`. Lo que no exista se omite; no se deja vacío.

| Campo | | Qué es |
|---|---|---|
| `id` | obligatorio | Nombre corto para la dirección: minúsculas, sin tildes, con guiones |
| `fecha` | obligatorio | `AAAA-MM-DD`. El día de la semana, el año y la traducción salen solos |
| `tipo` | obligatorio | `Teórica`, `Práctica`, `Teórico-práctica`, `Charla`, `Conversatorio`, `Taller` o `Evento` |
| `tema` | obligatorio | A qué parte del semillero pertenece: `Lenguaje y LLMs`, `Redes convolucionales`, `Charlas`… |
| `titulo` | obligatorio | El título normal, como se escribe en una frase |
| `dibujo` | obligatorio | El mismo título repartido en renglones con su letra ([abajo](#el-título-dibujado)) |
| `descripcion` | casi siempre | De qué trata ([abajo](#la-descripción)) |
| `hora`, `lugar` | para anunciarla | `10:00AM`. El lugar: `Aula 43-110, UNAL, Campus El Volador` o `Sesión virtual` |
| `expone` | si se sabe | Lista con un nombre por elemento: `["Ana Pérez", "Luis Díaz"]` |
| `flyer` | casi siempre | Lo que imprime el paso 1 |
| `encuadre` | solo con flyer horizontal | Qué parte se ve en las tarjetas, que son verticales: `izquierda`, `centro` o `derecha`. Dentro de la sesión sale completo |
| `tarjeta` | solo sin flyer | Título dibujado para la tarjeta ([abajo](#si-no-hay-flyer)) |
| `video` | después | Código de YouTube |
| `diapositivas`, `vista` | después | Dirección de la presentación y nombre de su vista previa |
| `playgrounds` | si hay | Claves de `contenido/playgrounds.json` |
| `enlace` | si fue virtual | Dirección de la reunión, si quieren que quede visible |

**El texto pequeño de arriba** (en JetBrains Mono, sobre el título de la sesión) se arma con `tipo`, `tema` y `fecha`: «Teórica · Lenguaje y LLMs · Lunes 15 de febrero de 2027». Si el tema es el plural del tipo (`Charla` y `Charlas`), se escribe una sola vez. Los tipos y temas permitidos están en `contenido/temas.json`. Usa los que ya hay; si comienza un tema nuevo, agrégalo allí con su traducción.

### El título dibujado

En la página de la sesión, el título siempre es igual: **primero un renglón en cursiva (`c:`) y luego uno o dos en condensada (`g:`)**. Los renglones se separan con `|`. Cada uno se estira solo hasta el ancho de su caja.

```
Geometría de la información        "c:Geometría de la|g:Información"
Embeddings: geometría y búsqueda   "c:Embeddings:|g:Geometría|g:y búsqueda"
Tokenización (una sola palabra)    "g:Tokenización"
```

- En condensada va la palabra importante. No dejes sola en un renglón una palabra como «de» o «y».
- Hasta 30 letras en `c:` y 18 en `g:`. Con más, el renglón queda pequeño y la herramienta avisa.
- Escribe normal, con mayúscula solo al comienzo: la página pone las mayúsculas de la condensada.
- La traducción se reparte de nuevo, según cómo se lea en inglés; no tiene que tener los mismos cortes.

### La descripción

**Sale de la publicidad de la sesión**: el texto que acompañó al flyer en WhatsApp o Instagram, con sus mismas palabras. En la página va siempre como texto corriente, con la letra de contenido de la página: sin emojis, sin negrillas, sin cursivas y en un solo párrafo. Ejemplo:

> Publicidad: 👀 En esta sesión veremos _visualmente_ qué es lo que hacen las redes neuronales 🤖 y daremos \*intuiciones\*. Fecha: Lunes 9 de Noviembre a las 10:00am. ¡Te esperamos! 🎉
>
> Descripción: En esta sesión veremos visualmente qué es lo que hacen las redes neuronales y daremos intuiciones.

- La herramienta lo garantiza: al armar la página quita emojis, `*negrillas*`, `_cursivas_`, `~tachados~`, letras especiales (𝗮𝘀í), etiquetas y saltos de línea, y cambia las comillas `"` por « ». Cuando limpia algo, lo muestra en un renglón que empieza por `LIMPIO`: léelo y confirma que se entienda.
- A mano quita lo que ya sale en otra parte o deja de servir cuando la sesión pasa: fecha, hora, lugar, nombres, enlaces, inscripción y despedidas («¡Te esperamos!»). Cambia «la próxima sesión» por «esta sesión» y «este lunes veremos» por «veremos».
- Corrige solo errores de escritura. Si la publicidad trae una lista, pásala a una frase con comas.
- Hasta 900 letras. Termina en punto (o en `?` o `!`).
- Los nombres técnicos (embeddings, transformers, playground) se dejan en inglés.
- La traducción al inglés dice lo mismo, también en texto corriente.
- Si no hubo publicidad, resume en una o dos frases el flyer o las diapositivas; no agregues temas que no estén ahí.

### Si no hay flyer

Quita `flyer` y pon `tarjeta`: el título dibujado que ocupa su lugar en la cuadrícula. Aquí se puede usar cualquier orden de letras: `g:` condensada, `c:` cursiva, `n:` gótica, `e:` condensada pequeña y espaciada, y `~ii.` para un número pequeño al final.

```json
  "tarjeta": {"es": "g:Entropía|c:cruzada", "en": "g:Cross|c:entropy"},
```

Usa una o dos letras distintas, como mucho tres renglones y la gótica solo en una palabra corta. Cuando llegue el flyer, borra `tarjeta` y agrega `flyer`.

## Armar la página

```
python3 herramientas/actualizar.py
```

- `ERROR`: hay algo por corregir y la página no cambió. El mensaje dice en qué sesión y cómo se arregla.
- `LIMPIO`: la herramienta pasó una descripción a texto corriente (quitó emojis, negrillas o cursivas). Solo confirma que se lea bien.
- `AVISO`: la página se armó, pero algo se puede ver mal. Corrígelo, a menos que haya una buena razón.
- Al final dice cuál quedó como «Próxima sesión», cuál es la primera de «Sesiones anteriores» y qué le falta. Confirma que sea lo que esperabas.

## Revisar con los ojos

```
node herramientas/ver.js redes-recurrentes
```

Guarda 12 fotos (necesita Playwright) de Sesiones, de Sesiones al día siguiente y de la página de la sesión, en español e inglés, en computador y celular. Ábrelas y mira:

- **Próxima sesión**: hora, día, lugar, descripción y flyer correctos.
- **Al día siguiente**: la sesión es la primera de «Sesiones anteriores», con el mismo tamaño que las demás.
- **La página de la sesión**: título repartido con equilibrio, texto pequeño de arriba, descripción, quien expone, y los recuadros de Grabación, Presentación y Playground que correspondan.
- **En inglés** no queda nada en español, salvo los nombres y lo que está dentro del flyer.
- Nada se corta, se monta ni queda más grande o más pequeño que en las otras sesiones. Compárala con [una que ya está bien](https://mrjuankx.github.io/AtarraiaDemo/#sesion-n-gramas).

Sin Playwright: `python3 -m http.server 8000` y abre `http://localhost:8000/#sesiones`. Con `?lang=en` se ve en inglés y con `?hoy=2027-02-16` se ve como estará ese día: `http://localhost:8000/?lang=en&hoy=2027-02-16#sesiones`. Mira también con la ventana angosta (390 px).

En una foto de página completa que tomes por tu cuenta puede haber zonas vacías: los elementos aparecen al bajar. No es un error.

## Subir

```
git add -A
git status
git commit -m "Sesión: Redes neuronales recurrentes (15 de febrero)"
git push origin main
```

En `git status` solo deben salir `contenido/`, `diapositivas/`, `img/`, `video/`, `js/datos.js`, `js/ingles.js` e `index.html`. Si sale algo más, revisa por qué antes de subir. No subas las grabaciones ni las fotos de prueba.

La página tarda uno o dos minutos en cambiar. Ábrela, confirma que la sesión está y dile a quien te lo pidió qué quedó y qué falta (por ejemplo, «falta el video de la sesión del 8»).

## Cuando cambia el semestre

- **Termina**: en `contenido/receso.json`, cambia el bloque `semestre` (texto, días, hora e imagen), que se ve desde que pasa la última fila del cronograma. Para una imagen nueva: `python3 herramientas/actualizar.py flyer receso-2027-2 <imagen>` y `"flyer": "receso-2027-2"`. El bloque `semana` no cambia.
- **El que terminó queda en Cronograma**: agrega en `contenido/textos.txt`, antes de `[cronograma.2026-1]`, un texto con el nombre del semestre, por ejemplo `[cronograma.2026-2]`, que cuente en un párrafo de qué trató y cuál fue el texto guía. Con eso sale su botón, y la tabla se arma sola con sus sesiones. Hazlo al cambiar `semestre` en `cronograma.json`; mientras sea el semestre en curso, no sale dos veces.
- **Empieza**: en `contenido/cronograma.json` cambia `semestre`, `intro`, `guia`, `horario`, `hoja` y todas las `filas`. `hoja` es la dirección de la pestaña del semestre nuevo, copiada con ella abierta: tiene que terminar en `#gid=` y un número, porque así sabe la página qué pestaña leer. Sin ese número se ven solo las `filas` guardadas. Los festivos van así: `{"n": 6, "fecha": "2027-03-22", "festivo": true}`. En `horario`, la barra `|` marca el cambio de renglón, e `inicio` es la nota que sale en «¿Cómo participar?» («A partir del próximo semestre»); bórrala cuando ya no aplique.
- Las sesiones viejas nunca se borran: quedan en el botón de su semestre.

## Lo que no se toca

- `js/datos.js` y la parte final de `js/ingles.js`: los escribe la herramienta y se pierde lo que cambies ahí.
- `css/`, `js/pagina.js`, `js/dibujos.js`, `js/grafo.js`, `js/pescador.js`, `fuentes/`, `playgrounds/`: son el diseño. Agregar una sesión nunca necesita cambiarlos. Si sientes que sí, casi seguro el dato se puede escribir de otra forma; vuelve a leer esta guía o pregunta.
- Los tamaños de letra, colores y espacios son los mismos en toda la página a propósito. No agregues estilos para una sola sesión.
- Imágenes y videos entran solo con la herramienta, nunca copiados a mano: ella les da el nombre, el tamaño y el peso correctos.

## Si algo sale mal

| Qué pasa | Qué hacer |
|---|---|
| «el JSON está mal escrito» | Falta o sobra una coma cerca de esa línea. Entre sesiones va `},` y después de la última, solo `}` |
| «ya está traducido como…» | Ese mismo texto en español aparece en otra parte: usa la misma traducción |
| La sesión nueva no sale en «Próxima sesión» | Hay otra más cercana, o la fecha ya pasó. Mira el resumen de la herramienta |
| El video de YouTube no se ve | Tiene que ser público o no listado y permitir la inserción |
| La página publicada no cambia | Espera dos minutos y recarga. Si sigue igual, revisa que `git push` haya llegado a `main` |
| Un texto cambiado en GitHub no se ve | Espera dos minutos y recarga. Revisa que el renglón empiece por `es:` o `en:` y que el nombre entre corchetes esté igual |
| Quieres deshacer todo | `git checkout .` antes de subir, o `git revert <commit>` después |
