# HANDOFF — JD&D IA-Core

> **Estado del proyecto para retomar el trabajo en cualquier equipo.**
> Este archivo vive dentro del repo del frontend a propósito, igual que `CLAUDE.md`,
> `docs/` y `.claude/skills/`: la carpeta raíz del monorepo **no** es un repo, así
> que todo lo que debe viajar se guarda aquí dentro.
>
> 🟢 **23-dic-2026 (tarde) · CASILLAS PROPIAS DE COLMENA — DESPLEGADO el 23-dic 16:27** (back `996a1eb` / front `fc14af5`, respaldo `orbita-antes-colmena23dic-20261223-1627.dump`) (sin migración). JD&D (WhatsApp 15:36):
> Colmena solo tiene asesorías y capacitaciones. **Asesoría:** `informe_a`, `informe_b`, `orden_servicio`, `seguridad_social` (opcional); ya no
> se le envía ni se le pide registro de asistencia, ni fotos. **Capacitación:** `registro_asistencia`, `orden_servicio`, `evaluacion`,
> `evidencias` y `seguridad_social` (opcionales). Los informes A y B comparten `grupo`: basta uno (manual ACC-A-047 §9.5; **por confirmar con
> Lorena**; si exige los dos, se quita `grupo` en `soportes.service.js`). Una «asistencia técnica» de Colmena va como asesoría; sin tipo solo se
> exige la orden de servicio. Las órdenes YA asignadas conservan las casillas viejas (`acta,asistencia,evidencias,informe`): VILLALOBOS 2423647-2
> (OS-2026-0460) está trabada pidiendo la asistencia. Son 11 PROGRAMADAS sin soportes: asesorías 0158, 0316, 0414, 0438, 0457, 0459, 0460;
> capacitaciones 0257, 0436, 0442, 0458. Cambiarles `soportes_requeridos` en producción está SIN APROBAR. Prueba:
> `scripts/verificar-soportes-colmena.mjs` OK y visto por pantalla (portal y rechazo). Sin ver: el correo de asignación.
>
> 🗜️ **23-dic-2026 (tarde) · ANEXOS EN ZIP Y EN TODA ASISTENCIA TÉCNICA DE BOLÍVAR — DESPLEGADO el 23-dic 16:27** (sin migración).
> Respuesta de Lorena (WhatsApp 14:47): en las investigaciones los anexos SÍ son obligatorios; que se admitan PDF y carpeta ZIP; y que las asistencias
> técnicas normales tengan la casilla como OPCIONAL. (1) La opcionalidad ya no depende solo de la casilla: se congela en `soportes_requeridos` como
> `anexos:opcional` (`casillasACongelar`/`casillasDeOrden`); quien lea esa columna a mano debe quitar el sufijo. (2) ZIP solo en `anexos`, hasta 20 MB
> (los demás archivos siguen en 4; envío completo ≤ 24 MB); se comprueba la firma del archivo; RAR no. (3) El visor ofrece descargarlo, no entra en
> «un solo PDF», y en el paquete de Bolívar va aparte como `2.k.ANEXOS-EMPRESA SEC n.zip`. La casilla se llama ahora «Anexos». Prueba:
> `scripts/verificar-investigacion-at.mjs` OK y visto por pantalla (portal y visor). A las 9 asistencias técnicas ya PROGRAMADAS
> (0014, 0089, 0147, 0213, 0284, 0374, 0431, 0450, 0452) se les agregó `anexos:opcional` en producción el 23-dic.
>
> 🚑 **23-dic-2026 · INVESTIGACIÓN DE ACCIDENTE GRAVE O MORTAL (BOLÍVAR) — DESPLEGADO EN PRODUCCIÓN el 23-dic 14:40** (back `dd4d8a6` / front `38d44df`,
> sin migración; respaldo `orbita-antes-investigacion23dic-20261223-1440.dump`; script `despliegue-investigacion-at-23-dic.sh`).
> JD&D: esas órdenes llevan OTRA plantilla y anexos (ejemplo EVOLTI 1381244-147 = OS-2026-0244). Llegan como asistencia técnica (T) y salían con
> el informe de gestión de ejemplo. Ahora `esInvestigacionGrave` (`entrega-arl.service.js`) las reconoce por `tipo_actividad` (INVESTIGACION… GRAVE/MORTAL;
> el SIPAB escribe «ACCCIDENTE»; las capacitaciones no entran) → AT-031 + `bolivar/informe-investigacion-at.docx` (v05, oct-2025, se manda
> intacta) y el portal pide **acta, informe y anexos** (casilla nueva `anexos`, OBLIGATORIA, hasta 8 archivos de 4 MB, 24 MB por envío porque nginx
> corta en 25). Los anexos van en el paquete de la factura tras el informe. Prueba: `scripts/verificar-investigacion-at.mjs` OK y portal visto a 390 px.
> ⚠️ Solo aplica a lo que se asigne DESPUÉS del despliegue: `soportes_requeridos` se congela al asignar. En producción (7 de estas órdenes) la que
> se beneficia es OS-2026-0421 (Conectar TV, sin programar). En OS-2026-0244 la casilla «informe» tiene un archivo con el mismo nombre y peso que el AT-031
> (falta el informe real) y OS-2026-0110 (LASA) no tiene informe. JD&D confirmó el 23-dic que los anexos son obligatorios aquí.
>
> 📎 **22-dic-2026 · «OTROS DOCUMENTOS» DE LA ORDEN Y PAQUETE DE AXA — DESPLEGADO EN PRODUCCIÓN el 22-dic 18:05**
> (back `4743b74` / front `0a4ae36`, sin migración, junto con Colmena y las peticiones del 18-dic; respaldo
> `orbita-antes-lote22dic-20261222-1805.dump`; script `despliegue-lote-22-dic.sh`). ⚠️ Las facturas de AXA FE1035, FE1036 y FE1038 se hicieron
> SIN órdenes asociadas: para esas el paquete sale vacío; hay que facturar desde «Por facturar». Pedido por audio (17:23): AXA se cobra uniendo orden original + soportes +
> el correo «Caso Aprobado», y no había dónde cargar este último. (1) Visor de soportes → «Otros documentos»: categoría `oficina` en
> `archivos_soporte`, `POST/DELETE /orders/:id/documentos-oficina` (admin, administrativo, contador). Se SUMAN, no se le muestran al
> asesor (portal y agenda los excluyen) ni se devuelven en un rechazo. Toda consulta nueva a `archivos_soporte` debe decidir si los
> incluye. (2) El paquete de AXA los pone tras los soportes (orden de «SOPORTES FE-714.pdf») y avisa si faltan. En el .zip de Bolívar NO van.
> (3) **FALLO corregido:** el paquete leía `ordenes_servicio.url_archivo_original`, que la importación NUNCA llena (0 de 474 órdenes
> en producción): todo paquete de AXA salía sin la orden original. Ahora la toma del lote de importación; los 34 PDF de AXA siguen en
> disco, así que sirve también para las órdenes ya cargadas. Prueba: `scripts/verificar-documentos-oficina.mjs` 12/12 y visto por pantalla.
>
> 🟡 **22-dic-2026 · LOTE DE COLMENA EN «CARGAR PREFACTURA» — DESPLEGADO el 22-dic 18:05** (ver arriba; comprobado en el servidor con el PDF real, sin aplicarlo). JD&D subió el
> «Listado de autorizaciones» de Colmena (lote 910015, $212.000) y se leía como Bolívar («Prefactura 0», órdenes partidas).
> Lector sin IA en `prefacturas/colmena.listado.js`: lote → `numero_prefactura`, orden → `codigo_cronograma`, **autorización →
> `secuencia`**. ⚠️ El listado antepone «420» al n.º de orden (4202387075 = 2387075; confirmado en producción con dos órdenes). Además:
> Cobro propone el precio del lote en vez de 71.457; la línea de factura dice «OS … AUT …»; los lotes de Colmena y reportes de Sura ya no
> se cuelan como prefactura de Bolívar en «Por facturar»; un PDF desconocido se rechaza con mensaje claro; un número repetido entre
> ARL se rechaza. Horas del lote ≠ horas de la orden → «Valor distinto» (no se marca sola); la facturación por partes sigue SIN construir.
> Prueba: `scripts/verificar-lote-colmena.mjs` 15/15 y visto por pantalla, con un PDF imitado; el **PDF ORIGINAL
> llegó el 22-dic y se lee completo sin cambios** (lote 910015, 2 órdenes, $212.000, cuadra; `--leer <pdf>`). En producción: 2422428 (OS-2026-0441, Pandebono)
> FINALIZADA; 2387075 (OS-2026-0253, Sandoná) PROGRAMADA sin soportes (asesora Sandra Liliana Hormaza, visita del 22-oct).
> Ojo: `verificar-relacion-facturar`, `-borrador-factura` y `-orden-particular` ya fallaban antes (no conocen el visto bueno del 30-sep).
>
> 🗂️ **21-dic-2026 · PETICIONES DE JD&D DEL 18-DIC — DESPLEGADAS el 22-dic 18:05** (ver arriba).
> (1) **Lo facturado sale de «Finalizadas»** y queda solo en «Cobradas» (`enVista` en `validation.ts`; el estado de la OS sigue siendo
> FINALIZADA, y una nota crédito que la devuelve a NO FACTURADA la regresa a «Finalizadas»). (2) **Radicado para todas las ARL**, no solo
> Bolívar (`radicados.service.js` → `exigirOrdenDeArl`, botón «+ Radicado» en la columna Cobro; las órdenes particulares no lo llevan).
> Tema `cobro-orden` de la ayuda actualizado. `ng build` OK, `ng test` 36/36, `scripts/verificar-radicados-arl.mjs` 10/10 y visto por
> pantalla contra `jdd_dev`. (3) **Grupo Tabasco 1414209-64 (OS-2026-0425): NO es un fallo**
> (mirado en producción el 21-dic, solo lectura). La asesora envió acta e informe el 5-dic; Lorena DEVOLVIÓ el informe el 14-dic 15:47
> («enviar informe en la plantilla correspondiente») y por eso volvió a PROGRAMADA. Desde entonces nadie ha abierto el enlace: falta que
> suba el informe corregido. La lista de Órdenes no dice que hay soportes devueltos, y el aviso viejo del 5-dic («quedó EJECUTADA») sigue
> en la campanita. Medido en producción: «Finalizadas» pasará de 203 a 69 y quedan 134 en «Cobradas».
> Trampa aparte, vista solo en el código y sin ningún caso en producción: si se quita al asesor adicional que faltaba DESPUÉS de que los
> demás enviaran, nada vuelve a evaluar la orden y se queda PROGRAMADA.
>
> 🧾 **4-dic-2026 · AVISO «PREFACTURA YA FACTURADA» — DESPLEGADO 08:56** (back `1a627ed` / front `53a81a9`, sin migración; respaldo
> `~/respaldos/orbita-antes-avisoprefactura-20261204-0856.dump`; script `docs/4-despliegue/despliegue-aviso-prefactura-4-dic.sh`).
> Mireya (WhatsApp 4-dic): «una pre-factura que ya pasó, el sistema la deja pasar, no genera alerta». Era la **162621**: se facturó en
> la **FE1014** (5-nov) con 14 de 15 filas; EVOLTI (OS-2026-0129, $142.914) quedó fuera porque no estaba finalizada, se finalizó el
> 3-dic 15:58 y la prefactura volvió a «Por facturar». **No es doble cobro** (FE1014 = 7.688.410 sin EVOLTI). Ahora `grupoDePrefactura`
> devuelve `valor_ya_facturado` y `facturas_previas`; la tarjeta muestra un `alert--warning` y «Crear factura»/«Crear una sola factura»
> piden confirmación. Probado contra prod en solo lectura (162621 → FE1014, 14, 5.442.072; 160680 → FE1014; las 4 nuevas sin aviso);
> `ng test` 36/36. **No visto por pantalla en prod.** Decisión de JD&D: si Bolívar acepta cobrar EVOLTI ahora con el número 162621.
>
> 🧩 **3-dic-2026 · PETICIONES DE JD&D DEL 30-NOV — DESPLEGADAS EN PRODUCCIÓN el 3-dic 14:00** (back `a7cf613` / front `c53c6ea`, sin migración; respaldo
> `~/respaldos/orbita-antes-peticiones30nov-20261203-1359.dump`). Video guía + mensaje para Lorena en
> `3-entregables-y-respaldos/entregas-cliente/2026-12-03-sesiones-no-realizadas-y-lupa/`. Tablero:
> `docs/3-planes/plan-peticiones-30-nov-2026.md`. (1) **Agenda:** las franjas ENVIADAS que ya pasaron tenían candado sin botones y JD&D
> no podía reprogramar las sesiones que no se hicieron (Supertaxis 129 = OS-2026-0301: solo se hizo el 24-nov). Ahora «No se realizó…»
> → Moverla a otra fecha / Quitarla / Dejarla así; el servidor no manda cancelación por una franja cuyo fin ya pasó (`ahoraColombia()` en
> `orders.routes.js`). `ng test` 36/36, `verificar-envio-por-partes.mjs` 18/18 (caso 8 nuevo), `verificar-formatos-por-sesion` OK y
> VISTO POR PANTALLA en local contra `jdd_dev` (OS-2026-0025 quedó PROGRAMADA con 24-nov, 26-nov y 4-dic enviadas). (2) **Cuentas de
> cobro:** lupa por nombre o documento en la tabla y en Tarifas (abre al asesor si queda uno). (3) **Sura PDF:** el lector ya funcionaba
> (probado con la carta 10946158; en prod nunca se había subido una carta y la deduplicación no la confunde); se corrigió el texto de
> Importar. Ojo: el 26-nov se subió un registro de asistencia de Sura como orden → **OS-2026-0437** (sin valor): revisar con Lorena.
> (4) **Mireya** (`NUBIA MIREYA CANTUCA MUÑOZ`, contador): el Inicio saluda con la primera palabra; basta con renombrar el usuario a
> «MIREYA CANTUCA MUÑOZ» (Perfil o Usuarios), sin código. Pendiente decidir quién lo hace.
>
> 🚀 **27-nov-2026 (17:27) · DESPLEGADO: la agenda deja programar en fechas pasadas** (WhatsApp JD&D 27-nov, 16:10: «solo me está
> permitiendo tomar fechas de hoy en adelante… que se habilite todos los meses, así ya haya pasado el mes»). Front `e133a8e` (main y
> `peticiones-26-nov`), solo frontend, sin migración; respaldo `~/respaldos/orbita-antes-agenda-pasado-20261127-1727.dump`. Revierte la
> decisión «no agendar en el pasado»: `validation/agenda-visita/franjas.ts` (`inicioDelDia` da el día entero; `validarFranja` ya no
> rechaza lo pasado) y `agenda-visita.ts/.html` (rejilla sin días bloqueados, «Otra fecha» sin `min`, ‹ de día sin tope). Las franjas
> ENVIADAS que ya ocurrieron siguen con candado (estado «pasada»). `ng test` 35/35; probado por pantalla en local contra `jdd_dev`
> (franja del 15-oct guardada y luego quitada en OS-2026-0025; quedó ZZ AGENDA DANIELA anotada sin franjas). El backend nunca lo bloqueó.
>
> 🚀 **27-nov-2026 (12:35) · DESPLEGADO EN PRODUCCIÓN: peticiones del 26-nov** (envío por partes + agenda sin arrastre con pestañas
> «Elegir horario | Ver agenda»). back `ad3b546` (master) / front `252baa7` (main), script `docs/4-despliegue/despliegue-peticiones-26-nov.sh`.
> Migración `2026-11-26-franjas-enviadas.sql` aplicada ANTES del reinicio: 304/306 franjas marcadas como enviadas (las 2 restantes son de
> órdenes SIN PROGRAMAR), OS-2026-0324 con sus 3 sesiones (11-nov, 25-nov ×2) enviadas. Respaldo `~/respaldos/orbita-antes-peticiones26nov-20261127-1235.dump`.
> Health 200, login 200, API 401 sin token, sin errores al arrancar. **Falta:** probar en producción la vista previa de la OS-2026-0324 por
> pantalla; captura de ayuda `asignar-orden/2.webp`; enviar a JD&D la respuesta de la cuenta de cobro (§1 del tablero). En `jdd_dev` quedan
> los datos de prueba ZZ (OS-2026-0025 / ZZ-AGENDA-2711, asesores ZZ AGENDA, usuario doc 9999002711) hasta que el dueño termine de probar.
> Reversa: `git reset --hard eedff70` / `37bcf95` + build + reinicio; las columnas nuevas son aditivas y el código viejo las ignora.
>
> 🧩 **26/27-nov-2026 · PETICIONES DE JD&D DEL 26-NOV — rama `peticiones-26-nov` en los dos repos, YA DESPLEGADAS el 27-nov (ver arriba). Tablero: `docs/3-planes/plan-peticiones-26-nov-2026.md`.**
> (1) Ruta de la cuenta de cobro: solo pregunta, respondida (aviso por campanita a admin/contador, sin correo). (2) **Envío por partes sin
> reenviar lo ya enviado** (OS-2026-0324): backend HECHO y commiteado en `sst_ws` — franjas con `enviada_en`/`enviada_a`/`ics_uid`
> (migración `2026-11-26-franjas-enviadas.sql`, aplicada en `jdd_dev`, **falta en producción antes de reiniciar**), cada envío manda solo
> sesiones nuevas, cancela las movidas por su UID, no escribe a quien no tiene cambios, `reenviar_todo` de emergencia; pruebas
> `verificar-formatos-por-sesion.mjs` y `verificar-envio-por-partes.mjs` (13/13). Frontend del modal de formatos commiteado (`e0fce6f`).
> (3) **Agenda sin arrastre**: elegida la propuesta A («el formulario primero», prototipo en `docs/3-planes/peticiones-26-nov/diseno-agenda/`);
> **27-nov: CONSTRUIDA y commiteada** (front `0e1e9e2`, `12c1624`, `b2d7cf6`, ayuda `9a2dc1c`; sin push): `validation/agenda-visita/`
> (componente + `franjas.ts` puras con 29 pruebas `ng test`), arrastre retirado, `validation.scss` de 46,6 a 31,2 kB. **NO vista por pantalla**
> (el front local no respondía). Decisiones a confirmar (sin «Deshacer», no se agenda en el pasado, sin festivos, flujo de varios asesores
> igual que antes) y pendientes en el §3 del tablero. La fila «Día · Desde · Hasta» del 22-nov nunca llegó a git; el compositor la reemplaza.
> **27-nov (tarde) · AJUSTE PARA PANTALLAS PEQUEÑAS, visto por pantalla** (front `c7004cb`, `bbaabc4`, `404399f`; sin push): el dueño la vio en su
> portátil (1260×640) con scroll y «Agregar franja» bajo el pie. Ahora pestañas «Elegir horario | Ver agenda», asesor en una fila
> (nuevo `agenda-visita/asesor-visita.*`; la lista ocupa el cuerpo solo al elegir), editar en el mismo formulario, un solo primario
> según el paso. Sin scroll del cuerpo en 1260×640/1280×720/1366×768/1536×864; capturas y métricas en
> `docs/3-planes/peticiones-26-nov/diseno-agenda/ajuste-pantallas-pequenas/`. Dueño confirmó: no agendar en el pasado, editar una
> enviada la cancela y recrea; la columna de 240 px la reemplaza este rediseño. Detalle y pendientes en §3.1 del tablero.
>
> 🚀 **23-nov-2026 (00:18) · DESPLEGADO EN PRODUCCIÓN: rediseño visual completo + pasada del dueño del 22-nov + peticiones del grupo 20-nov.**
> back `eedff70` (master) / front `37bcf95` (main), sin migración; respaldo `~/respaldos/orbita-antes-rediseno23nov-20261123-0017.dump`;
> script `docs/4-despliegue/despliegue-rediseno-23-nov.sh`. Health 200, sin errores al arrancar. Los bloques de abajo que dicen
> «LOCAL / SIN COMMITEAR / SIN DESPLEGAR» de esta tanda YA ESTÁN DESPLEGADOS. Decisiones del dueño (23-nov): el AT-031 por sesión sale
> (confirmar con Lorena el martes 24-nov; si no, revertir); correos con mezcla tú/usted se dejan así; lo que va a CLIENTES (factura, NC,
> encuesta, comprobante de nómina) lleva la marca JD&D (`correoHtml({ marca: 'jdd' })`, `assets/correo/logo-jdd-correo.png`), el resto ORBITA.
> Pendiente: actualizar pantallazos del centro de ayuda (todo el aspecto cambió); ver en prod un correo real en Gmail móvil oscuro y Outlook;
> menores de los jueces (Facturación D7/D8, campanita: decisiones de círculos y disco de cabecera).
>
> 📨 **22-nov-2026 · PETICIONES DEL GRUPO 20-NOV — (YA DESPLEGADO el 23-nov, ver arriba) (back `sst_ws`, rama `rediseno-visual`).**
> **(1) Correo de formatos (OS-2026-0249, 4 sesiones: «llegó solo uno y los que aparecen como descargar es una fecha en calendario»).**
> Causa: el AT-031 de Bolívar tenía `alcance: 'orden'` (T0-13, 27-sep: uno solo por orden) y una asistencia técnica/asesoría de
> Bolívar no lleva AT-028, así que con 4 sesiones salía 1 `seguimiento.pdf` + el informe de ejemplo; los 4 `OS-…-1de4.ics` eran
> las invitaciones de calendario (una por sesión) y se confundieron con formatos. Arreglo: `at031.alcance` es ahora función de la
> entrega → **uno por sesión cuando NO va con AT-028** (A/T/respaldo); con capacitación presencial sigue 1 AT-031 + 1 AT-028 por sesión.
> Nombres: `seguimiento - sesion 2 de 4 (25-11-2026).pdf`, `Calendario - sesion 2 de 4 - OS-….ics` (canceladas: «… CANCELADA …»);
> el correo lista cada formato con la fecha de su sesión y un bloque aparte «Invitaciones de calendario (no son formatos)» con su
> explicación. Siguen siendo un .ics por sesión (en un solo .ics Gmail pinta solo el primer evento). Archivos: `formatos-arl.service.js`,
> `orders.service.js` (`_sesion`), `orders.routes.js` (correo), `calendar.service.js`. Prueba: `node --import tsx scripts/verificar-formatos-por-sesion.mjs`
> (15/15). Reproducido en `jdd_dev` por el endpoint real (órdenes de prueba `OS-ZZ-2211-A` consola y `-B` SMTP redirigido; quedan en la base).
> ⚠️ **Confirmar con Lorena** que en Bolívar A/T va un AT-031 por sesión (lo sugieren sus escaneos del 20-oct) y revisar en prod la OS-2026-0249 (no se miró).
> ✅ (22-nov, 22:48) El backend de :4000 se reinició con `correo-pruebas.env`: todo correo va solo a escalappsystem@gmail.com. Antes corría con el SMTP real de JD&D sin redirección: un backend lanzado con `npm run dev` a secas vuelve a ese riesgo (usar `iniciar-local.bat` o `EMAIL_DRIVER=console`).
> **(2) Firmas más grandes.** La firma se ajusta al ALTO de la caja; se agrandaron las cajas hasta donde da cada celda sin pisar texto:
> AT-031 29→40 pt (cruza la raya, a la izquierda de «FIRMA ARL»), PSP-F-007 36→70, PSP-F-006 28→44 (a la derecha de «FIRMA»), SPM-F 38
> 25→37, ficha AXA 58→66. **Sin cambio** asistencia AXA y asistencia SURA: la celda no tiene más alto. Antes/después y `comparativa.png`
> en `2-pruebas/firmas-22-nov/` (`generar.mjs`, `recortes.mjs`, `escanear.mjs`). No visto por pantalla ni impreso.
>
> 🧪 **Pasada del dueño 22-nov · modal «Asignar profesional» — LOCAL, SIN COMMITEAR, SIN DESPLEGAR (front).**
> (1) Horas en 12 h con `hora12`/`rango12` nuevos en `core/fechas.ts` (eje «8 a. m.», bloques y pastillas «7:00–11:00 a. m.»,
> «8:00 p. m.–12:00 a. m.», avisos de choque/ocupado, Próximas a ejecutar). (2) La rejilla vuelve a ser una ventana con scroll
> propio (`max-height: clamp(220px, 100vh − 500px, 480px)`, cabecera pegada) que se abre sola en la primera franja de la semana
> (`enfocarAgenda`), y hay una fila «Día · Desde · Hasta · Agregar franja» (selects en 12 h, cada 30 min, «Hasta» limitado a lo
> que falta) que pasa por `agregarFranjaVisita`; arrastrar sigue igual. El modal no crece (1440×900 y 1366×768 sin scroll del cuerpo).
> (3) **Bug de las 32 h:** sin profesional, `reparto()` no contaba `franjasVisita`, así que `minutosProgramados` quedaba en 0 y el
> tope dejaba pasar cada franja («Faltan 4 h» siempre). Ahora sin profesional la agenda y la fila quedan bloqueadas con aviso en
> usted, y las franjas «huérfanas» cuentan contra el tope igualmente. El backend ya rechazaba >`horas_asignadas` (400, «Las franjas
> suman 32 y la orden tiene 4 asignadas…»; le falta la «h», no se tocó). Probado en `jdd_dev` (órdenes ZZ creadas y BORRADAS) con
> back propio en consola: 1 asesor, 2 asesores 4+4 con el disquete, reprogramación a la noche, tope y bloqueo. Capturas en
> `docs/3-planes/rediseno-21-nov/pasada-22-nov/asignar/` (solo «después»).
>
> 🧪 **Pasada del dueño 22-nov · varios (Excel de Importar, refresco por avisos, ceros) — LOCAL, SIN COMMITEAR, SIN DESPLEGAR (front).**
> (1) La hoja del modal de revisión de Importar ya no numera como Excel: la fila de títulos va sin número y con fondo de cabecera y
> las órdenes cuentan desde 1 (`filasHoja`); el aviso de recorte dice qué se recortó («las primeras 40 columnas», `notaRecorte`).
> (2) El listado de Órdenes y el Inicio se refrescan solos con los avisos: `NotificationsService.cambiosEnOrdenes$` se engancha al
> MISMO sondeo de `/unread-count` (60 s); solo si el contador sube pide una vez las no leídas y emite si hay SOPORTE_CARGADO, RECHAZO,
> ASIGNACION o REPROGRAMACION. Órdenes (antirrebote 1,5 s) pide cada fila con `GET /drafts/:id` (nuevo `api.getDraft`) o, si falta
> alguna o son > 8, la bandeja en silencio; no toca la fila en edición ni la del modal de asignación. Inicio (2 s) repide en silencio
> lo que tenía cargado. Probado: la fila pasó de PROGRAMADA a EJECUTADA en 45 s con 4 GET (contador, no leídas, borrador, próximas).
> (3) `shared/cero-vacio.ts` (`CeroVacioDirective`, accessor de `ngModel` en `type=number`, `inputmode=decimal` y `[ceroVacio]`):
> el cero se pinta vacío con «0» de marcador y al enfocar se selecciona todo; el modelo no cambia. Importado en 14 componentes
> (cobro, facturación, documentos soporte, compras, nómina, cartera, pagos, parametrización, configuración, terceros, cuentas de cobro,
> comprobantes, activos, producto rápido). Si el campo tiene un marcador propio que no es cero, el 0 se sigue viendo; `conCero` lo excluye.
> Capturas en `docs/3-planes/rediseno-21-nov/pasada-22-nov/varios/`.
>
> 🧪 **Pasada del dueño 22-nov · Facturación (scroll de Por facturar + hueco del borrador) — LOCAL, SIN COMMITEAR, SIN DESPLEGAR (front).**
> `pages/facturacion/*`: línea `--cian-trazo` de 2 px bajo la cabecera de cada pagador, cabecera sticky en su tarjeta desde 641 px
> (`overflow: clip` en `.fac-pagador` y `top: -var(--contenido-arriba)`), filtro por pagador en pastillas con conteo (`filtroPagador`,
> uno para las 4 pestañas, clave = tercero que recibe la factura) y cierre del modal del documento en dos columnas (correo de
> facturación, nombre de las retenciones y observaciones a la izquierda; botón y totales donde estaban). DESIGN §11.11. Lámina,
> `propuesta.md` y capturas antes/después en `docs/3-planes/rediseno-21-nov/pasada-22-nov/facturacion/`. `ng build` y verificadores en verde.
> Pendiente: juez (umbral 8,5) y actualizar el tema de Facturación del centro de ayuda si se aprueba.
> **Ronda 2 (23-nov, juez 7,9):**
> - Pastillas fijas: una por ARL (`/arls`, con su tercero) más «Otros». «Todos» va sin número y en Por facturar cuentan las listas para facturar.
> - La fila de pastillas siempre está en su sitio.
> - Solo la sección actual lleva la línea cian (`seccionActual`, scroll pasivo con rAF).
> - Las retenciones ya no se repiten en el resumen.
> - `--contenido-arriba: 20px` en `.content` a ≤820 px (`shell.scss`): el sticky quedaba 8 px cortado.
> - Tabla de Por facturar con columnas cortas de ancho fijo y `min-width: 60rem`: ningún texto queda encima de otro a 125 % ni en el celular.
>
> 🧪 **Pasada del dueño 22-nov · campanita con color — LOCAL, SIN COMMITEAR, SIN DESPLEGAR (front).** `layout/notifications/*`:
> cabecera cielo con disco blanco (como los modales), disco de 32 px por aviso (`tono()`: fondo de color solo en ok/error; «vence» =
> disco hundido + reloj ámbar; cartera con vencidas = error; dibujos nuevos para vencimientos, cartera y numeración), no leído = punto en
> acción + título 600 (sin fondo, hora en tinta-3), un solo hover, vacío en disco cielo / ok. Ronda 2 tras el juez (7,3). Flujo intacto.
> Confirmar con el dueño: círculos en la bandeja (§10). Detalle y contrastes:
> `docs/3-planes/rediseno-21-nov/pasada-22-nov/notificaciones/propuesta.md`.
>
> 🧪 **Pasada del dueño 22-nov · correos con identidad ORBITA — LOCAL, SIN COMMITEAR, SIN DESPLEGAR (back `sst_ws`).** Una sola
> plantilla (`email-layout.service.js`, misma interfaz): cabecera noche con logo ORBITA + «Un servicio de JD&D Consultores», tokens de
> DESIGN §2, avisos ámbar, botón a prueba de Outlook, pie con firma JD&D. Logo en `cid:orbita-marca` que añade `sendEmail` solo
> (`assets/correo/logo-orbita-correo.png`, **subirlo al desplegar**); la factura/NC ya no lleva el logo de JD&D; los 2 de contraseña
> (`auth.service.js`) ganan HTML. Contenido, adjuntos y destinatarios iguales. Inventario, tuteo y capturas antes/después:
> `docs/3-planes/rediseno-21-nov/pasada-22-nov/correos/propuesta.md`. Ronda 2: logo opaco sin lema (sobrevive a la inversión total
> del modo oscuro), baja a 320 px, tabla fantasma y botón VML para Outlook, invitaciones de calendario en caja secundaria
> (`orders.routes.js`), pie y enlace de la plantilla en usted. **Pregunta al dueño:** ¿factura/NC con ORBITA o con logo de JD&D?
> Se mandó UN correo real de prueba (recuperar contraseña a `escalappsystem+auditor`) por :4000, sin mirarlo aún en Gmail/Outlook.
>
> 🧭 **21-nov-2026 · TANDA 2 DEL REDISEÑO (rama `rediseno-visual`, SIN DESPLEGAR) — tablero: `docs/3-planes/rediseno-21-nov/LEEME.md`.**
> Inicio estilo «¿Qué desea hacer?» en Operación y Finanzas (aprobado 8,7) · Estadísticas de Operación rehechas (5 pestañas,
> lienzo fijo, sin tablas; ronda 2 de correcciones interrumpida) · Estadísticas de Finanzas nuevas (aprobadas 8,7; endpoint
> `GET /api/informes-contables/estadisticas`) · **íconos de botones de tabla: ronda 3 aprobada e INTEGRADOS en ~21 vistas** (`shared/icono/`,
> `button[appAccion]`, `npm run verificar:acciones`; sin commitear) · datos de demostración: script probado en una copia local de
> `jdd_dev` (Docker, PG17, :5435; corregidos el COMMIT con meses cerrados y el chequeo del borrado) y lanzado en `jdd_dev`.
> Modales: cabecera cielo + disco del módulo (opción D, elegida por el dueño; `npm run verificar:iconos-modal`). Estadísticas: ronda 2
> de Operación cerrada y gráficas de Finanzas corregidas con datos de volumen. `jdd_dev` ya tiene la migración del 13-nov.
> 21-nov (noche): hover en `selector-busqueda`, «Vencida» solo en órdenes sin hacer, motivo de Por facturar en una línea.
> **Commits locales SIN push:** front `b2702c6` (íconos), back `92bfd87` (scripts demo). Todo lo demás de la tanda 2 (Inicio,
> Estadísticas, modales, arreglos del 21-nov y este HANDOFF) está SIN COMMITEAR. Nada desplegado.
> Lo pendiente de cada frente está en ese LEEME.
>
> 📨 **Peticiones del grupo 20-nov (rama `rediseno-visual`, LOCAL, SIN COMMITEAR, SIN DESPLEGAR).**
> - **Horario hasta las 12:00 a. m.** («Aún está pendiente ampliar el horario, mínimo debe quedar hasta las 12:00am»; no
>   quedó rastro escrito de la primera vez en HANDOFF ni en `docs/`). Causa: la agenda del modal de asignación se dibujaba de
>   6:00 a 20:00 (`AG_HASTA_MIN` en `validation.ts`) y nada se podía marcar después. Ahora llega a **24:00**; una franja
>   termina como tarde a las 24:00 (= medianoche, fin de ESE día: Postgres guarda `time '24:00'`, lo resta bien —20:00–24:00
>   = 4 h— y `fecha + hora_fin` da las 00:00 del día siguiente). Backend: `normalizarFranjas` (`orders.routes.js`) valida
>   el rango (inicio 00:00–23:59, fin hasta 24:00) y **bloquea** la franja que cruza la medianoche con un mensaje en «usted»;
>   `horaAmPm` (`utils/formato.js`) imprime `24:00` como «12:00 AM» en correo y formatos (antes daba «—»); `horaVisita` del
>   front ya no dice «12:00 p. m.» para las 24:00. El `.ics` sale bien sin tocarlo (DTEND 05:00Z del día siguiente).
>   Verificado: `node --import tsx scripts/verificar-horario-medianoche.mjs` contra una instancia :4010 con correo en consola
>   (crea y borra una OS de 2099; 20:00–24:00 queda PROGRAMADA con 240 min) y `ng build` limpio. Sin ver por pantalla.
>   Pendiente/decidir: el **inicio** de la agenda sigue en 6:00 (no se pidió cambiarlo); en los formatos a 24 h (Sura)
>   la hora corta sale «24:00»; el alta de ocupaciones en `/profesionales` acepta 24:00 pero sin validar rango.
>
> ✨ **20-nov-2026 · REDISEÑO VISUAL COMPLETO («glamur» de la clienta) en la rama `rediseno-visual` de LOS DOS repos — SUBIDO, SIN DESPLEGAR.**
> Tablero para retomar: **`docs/3-planes/plan-rediseno-visual-2026-11.md`** (cómo levantarlo, qué vistas mirar, decisiones pendientes).
> Dirección de diseño: `docs/2-arquitectura/DESIGN.md` (paleta ORBITA con contrastes medidos, Inter autoalojada, componentes; **§11 = decisiones
> pendientes del dueño**). Piel nueva con el MISMO flujo en todas las vistas; el Inicio cambió: va por rol, con accesos directos según permisos,
> «Requiere su atención» y pestaña Indicadores, y ya NO lista órdenes (`loadOrders()` eliminado). Backend: solo `GET /api/reports/inicio` (lectura,
> sin migración, PG ≥ 16). Trampa: en `main`/`master` no está nada de esto; hacer `git checkout rediseno-visual` en `sst_ws` y en el frontend.
> Desplegar back y front JUNTOS cuando se apruebe, y después rehacer las capturas del centro de ayuda.
>
> 💹 **20-nov-2026 · Estadísticas de Finanzas (`/informes` con el sistema Finanzas) en `rediseno-visual` (SIN commitear, sin desplegar).**
> Componente `app-estadisticas-finanzas` en `pages/reports/finanzas/` (4 pestañas: Resumen, Ingresos, Cartera y pagos, Resultado;
> lienzo de 560 px; SVG propio) con su propio servicio HTTP (`estadisticas-finanzas.service.ts`, no `core/api.service.ts`). Backend de
> solo lectura `GET /api/informes-contables/estadisticas?periodo=mes|trimestre|anio&ref=AAAA-MM` (`informes-contables/estadisticas.service.js`,
> roles admin/contador/auditor, sin migración). Verificación al centavo contra Ventas por cliente, Estado de resultados, Cartera y recibos:
> `cd sst_ws && node scripts/verificar-estadisticas-finanzas.mjs` (V1–V13, solo lectura). **`/informes-contables` acepta ahora
> `?pestana=ventas|estados&desde=AAAA-MM-DD&hasta=AAAA-MM-DD`**: los enlaces «Ver ventas por cliente» y «Ver estado de resultados» de
> Estadísticas abren esa pestaña con el MISMO tramo (si faltan o no son válidas, sigue abriendo en el mes en curso).
>
> 📊 **20-nov-2026 · Estadísticas de Operación (`/informes`) rehecha en `rediseno-visual` (SIN commitear, sin desplegar).** Especificación:
> el veredicto del debate (`op-veredicto.md`, en el scratchpad de la sesión; resumen aquí). Lo que pidió el dueño: fuera las tablas de detalle y la
> tabla de órdenes, fuera las pestañas Profesionales y Vencidas, las cifras pasan a ser una pestaña y **el lienzo no cambia de alto** al cambiar de pestaña.
> - **Anatomía.** `pages/reports/reports.{ts,html,scss}` es solo el shell: cabecera + **un único `@switch (sistema.activo().id)`** (Finanzas muestra por
>   ahora un vacío «en construcción»; su equipo conecta `finanzas/`). Operación vive en `pages/reports/operacion/` (antes `estadisticas/`):
>   `estadisticas-operacion.*` (`app-estadisticas-operacion`) + `graficas.ts` (funciones puras). Una fila de filtros arriba (Este mes · Mes anterior ·
>   Este año · Rango; sin «Hoy» ni «7 días»), la **línea del periodo** que dice sobre qué fecha mide cada pestaña, 5 pestañas (Resumen · ARL y servicios ·
>   Horas · Satisfacción · Cobro; `?pestana=` en la URL) y un **lienzo de 560 px fijo** en escritorio (franja de cifras de 112 px + tarjetas; listas de
>   8 filas como máximo, 7 + «Otros (N)»). Carga por pestaña con caché `fuente|desde|hasta`; Resumen y ARL comparten `/estadisticas`. 0 `<table>`.
> - **Definiciones únicas.** *Vencida* = la del Inicio (`/reports/inicio → ordenes.vencidas`, existencia de hoy; sin la vista Órdenes la celda no
>   se pinta); se retiró `kpis.vencidas` de `/estadisticas`. *Por facturar* (no hay «pendiente de cobro»: PAGADA se retiró y «por cobrar» es Cartera):
>   OS FINALIZADA en la bandeja (borrador VALIDADA no deshabilitado), monto `sqlTotalCobro` (el TOTAL del modal de Cobro), en tres etapas excluyentes
>   `sin_visto_bueno` → `facturada` → `por_facturar`; «Por facturar» = 1 + 3. **Invariante probado en `jdd_dev` (20-nov):** «Sin visto bueno» de
>   `/cobro-operacion` = `inicio.ordenes.sin_visto_bueno` y su monto (1 orden / $ 0; 0 OS con dos borradores en la bandeja, el único caso en que
>   las dos formas de contar podrían diferir). Bases de fecha: entrada (Resumen, ARL), ejecución `vw_horas_ejecutadas` (Horas, la misma de Indicadores),
>   mes de la encuesta (Satisfacción, redondeado a meses), hoy (Cobro).
> - **Backend (`reports.routes.js`, solo lectura, sin migración):** `/estadisticas` sin `kpis.vencidas`, sin `por_profesional` y ciudades sin `LIMIT 8`;
>   `/horas` **aditivo** (`grano` + `serie[{inicio,horas,ordenes}]`; `totales/por_profesional/por_arl/por_mes` intactos para el Inicio); nuevo
>   `GET /reports/cobro-operacion[?detalle=1]` → `{hoy, etapas[3], por_arl, detalle?}`.
> - **Divergencias con el FRS (decididas por el dueño):** RPT-03 (listado de vencidas a más de 60 días) sale de la pantalla: lo sustituye la cifra
>   de vencidas de hoy del Inicio. RPT-04 pedía «barras + tabla»: queda la gráfica de puntos 1–5 con las cifras escritas, más el Excel de respuestas (ENC-07).
> - **Sin entrada en la interfaz:** el resumen ejecutivo IA de una OS (`POST /reports/summary/:id`) solo se abría desde la tabla de Órdenes de esta
>   pantalla; el endpoint sigue, falta llevarlo al detalle de Órdenes (pendiente del dueño). **Endpoints sin llamador en el front de Operación (no se
>   borraron):** `GET /reports/vencidas`, `GET /reports/cobro` (y `api.reporteCobro`, que se dejó por si lo usa Finanzas), `POST /reports/summary/:id`,
>   `POST /reports/search`. Se quitaron `api.summary/search/reporteVencidas` y `ReporteVencidas`.
> - **Trampa:** el menú lateral marca la vista con `routerLinkActiveOptions: { exact: true }`, que exige la misma query: con `?pestana=` (y en
>   `/ordenes?os=`) «Estadísticas» deja de verse activa. Arreglo de una línea en `layout/shell/shell.html` (`queryParams: 'ignored'`), del equipo del shell.
> - **Fuera de esta entrega:** filtro por ARL, tiempo de ciclo, comparación con el periodo anterior, antigüedad por tramos, resumen IA en Órdenes,
>   enlaces «Ver en Órdenes» con filtro (esperan a que Órdenes lea filtros por URL).
>
> 📎 **19-nov-2026 · Paquete de Bolívar: el anexo «3.ACTIVIDADES REALIZADAS» no cuadraba con la factura** (FE1027: anexo 8.238.575 frente a 16.129.617). Cada actividad tomaba `cobro_aprobado_total` (lo de operación, sin gastos o vacío); ahora toma el `valor_a_facturar` de su fila de prefactura, que es lo que suma la línea única. **DESPLEGADO el 19-nov** (back `5d4e80c`, sin migración) y verificado en prod: FE1027 anexo = 16.129.617 en 32 actividades. La oficina debe volver a descargar el paquete.
>
> 🧾 **13-nov-2026 (16:35) · Cartera: MODIFICAR un recibo de caja conservando su número** (pedido de la contadora: el RC-1 quedó
> en «11100501 Moneda nacional» y la plata puede entrar a caja u otra cuenta). Detalle del recibo → «Modificar»: reabre el formulario
> precargado; se cambia todo (cliente, fecha, cuenta, facturas, valores, retenciones, observaciones) y el RC conserva su número.
> `modificarRecibo` (cartera.service.js) devuelve los saldos, valida con `prepararRecibo` (compartido con el registro), reescribe el
> asiento con `reescribirComprobanteDeRecibo` y guarda antes/después en `sst.recibos_caja_cambios`. La base sigue bloqueando lo
> contabilizado: la excepción solo vale para comprobantes RECIBO_CAJA marcados en la transacción con
> `set_config('sst.reescribir_comprobante', id, true)` y con los dos meses abiertos (migración `2026-11-13-modificar-recibo-caja.sql`).
> La cuenta del recibo ahora es cualquiera del grupo 11 que reciba movimiento (antes solo `es_banco`, y en prod solo 11100501 lo
> estaba). **Egresos y anticipos siguen pidiendo `es_banco`.** Verificación `scripts/verificar-modificar-recibo.mjs` (25/25, ROLLBACK).
> **DESPLEGADO el 13-nov** (back `ffc8d3c` / front `6ce5837`, con migración; respaldo `~/respaldos/orbita-antes-recibos13nov-20261113-1635.dump`).
> Verificado en prod: foto contable (comprobantes, movimientos, cartera, libro, RC-1 y consecutivos) idéntica antes/después; prueba con
> el RC-1 real en ROLLBACK (sin cambios = mismo asiento; a Caja general = solo cambia la cuenta; cuadra). Sin verlo por pantalla.
>
> 🔢 **13-nov-2026 (14:43) · Nómina: `worker.days_worked` va como ENTERO.** Con los rangos ya creados, la contadora pulsó «Emitir» y
> el proveedor de producción respondió 400 «El campo worker.days worked debe ser un número entero» (4 intentos, 14:31–14:32): ORBITA
> mandaba `"12.00"` (`dosDec`), que el sandbox sí aceptaba. Ahora `Math.round(Number(...))`. Las 2 liquidaciones de octubre siguen en
> BORRADOR (los datos eran 12 y 30, bien) y el rechazo no crea nada en el proveedor. **DESPLEGADO el 13-nov** (back `a147e45`, solo
> backend, respaldo `~/respaldos/orbita-antes-nominadias13nov-20261113-1443.dump`). Falta que la contadora vuelva a pulsar «Emitir».
>
> 🔢 **12-nov-2026 · Los rangos de NÓMINA salen en Parametrización → Numeración** (pedido de la contadora: crearon el rango de
> nómina en el proveedor y no aparecía). Causa: el proveedor los guarda en otra lista (`GET /v2/numbering-ranges/payrolls`) y
> «Sincronizar con el proveedor» solo leía `/v2/numbering-ranges`. Ahora `sincronizarResoluciones` lee las dos (si la de nómina
> falla, guarda la de facturación y avisa con `errorNomina`). En esa lista **el id del rango es texto** (`01m48rk…`), así que va a
> la columna nueva `rango_ref`; `factus_rango_id` (BIGINT) queda solo para facturación, que es la que lo manda al emitir. Migración
> `sst_ws/db/migraciones/2026-11-12-numeracion-nomina.sql` (tipo `NOTA_AJUSTE_NOMINA`, `factus_lista`, `rango_ref`, única por
> lista+ref); ya aplicada en `jdd_dev` y probada contra el sandbox (NEF y NAN aparecen; la 2.ª sincronización no duplica). Las filas
> de nómina no tienen el botón de activar/desactivar: la emisión de nómina no manda rango y usa el activo del proveedor.
> **DESPLEGADO el 12-nov con la migración. ⚠️ En producción la lista de nómina del proveedor llega VACÍA** (`/v2/numbering-ranges/payrolls`
> con la cuenta de facturación, la misma que usa la nómina): el rango que dicen haber creado no está en esa cuenta. Sin rango, la nómina no se puede emitir.
>
> 🟢 **13-nov-2026 · ARL SURA en PDF («Carta orden de compra») y su número junto a la razón social.** (1) El PDF de Sura entraba por
> el camino de AXA/Colmena: `classifyByContent` solo contaba axa/colmena y Gemini solo responde esas dos, así que salía como AXA o
> Colmena. Nuevo `sst_ws/src/services/sura-orden-pdf.js`: reconoce la orden de compra (SURAMERICANA S.A. + «ORDEN DE COMPRA No.» +
> «PRESTADOR:») y la lee SIN IA por posición (pdf.js), con la misma forma que `parseExcelSura` (contrato = el número tras «EMPRESA:»,
> tarea sin código, «Elaborado por» = `sura.profesional_arl`, vencimiento = «FECHA DE ENTREGA FINAL»). `runExtraction` lo prueba antes
> del clasificador; el clasificador por contenido ya reconoce Sura para otros PDF. Probado con la OC 10758170 (copia en
> `1-cliente-jdd/ordenes-reales/sura/`): ARL SURA 99 %, confianza general 96 %; 27 PDF de AXA/Colmena/prefacturas NO se confunden.
> Sura escribe la Ñ como «¿» (MU¿OZ): esos campos bajan a 70 % para que se corrijan. (2) `etiquetaEmpresa` (core/bolivar.ts) añade
> `(número)` también en Sura, como en AXA (Colmena sigue sin él: no lo pidieron).
> **DESPLEGADO el 13-nov** (back `9f35e95` / front `cb9ff85`, respaldo `~/respaldos/orbita-antes-sura13nov-20261113-1151.dump`);
> verificado en el servidor con la OC 10758170 (ARL SURA 99 %, sin IA, confianza 96 %).
>
> 🔎 **13-nov-2026 · Buscador en la campanita** (JD&D: «son bastantes»). `GET /notifications?q=` busca con ILIKE en título y mensaje
> de TODO el recorte (sin buscar solo vienen las 50 últimas; buscando, hasta 100); `-` y `_` valen lo mismo (`patronBusqueda`). En
> la bandeja, input bajo las pestañas con espera de 300 ms; al cerrar el panel se limpia. Probado contra `jdd_dev` con un JWT
> firmado a mano; sin verlo por pantalla. **DESPLEGADO el 13-nov** (back `c34fb70` / front `5b1e4f2`).
> Ampliado y **DESPLEGADO el 13-nov** (back `d30bfa1`; en prod el aviso de OS-2026-0111 ya sale buscando «1379444_57»): busca también en la ORDEN del aviso (`datos.orden_id`:
> número ARL, cronograma-secuencia, código OS, empresa), porque los avisos anteriores al 26-oct solo nombraban el código OS.
>
> 🧾 **13-nov-2026 · Rangos de nómina CREADOS en el proveedor de producción: NE desde 13 (id `01m7avspbsbe1psghab243qajf`) y NAN
> desde 1 (id `01m7avsqswbxzgd2rmj6kbmnqw`)**, con `scripts/factus-rango-crear-nomina.mjs`, y sincronizados (salen en Numeración).
> Nunca se habían creado: entre el 3 y el 12-nov la contadora intentó emitir las 2 liquidaciones de octubre **9 veces, todas 400**, y
> el motivo no quedaba guardado. Revisado en solo lectura: ambas siguen en BORRADOR, el proveedor no tiene NINGUNA nómina (nada a
> medias) y ninguna factura lleva conceptos de nómina. Arreglo: `volverABorrador` guarda el motivo en `errores` y lo registra, y el
> borrador lo muestra (back `fd714b7` / front `dfad9cf`); **DESPLEGADO el 13-nov** (respaldo `~/respaldos/orbita-antes-nomina13nov-20261113-1137.dump`).
> Verificado en prod sin enviar: las 2 liquidaciones de octubre no tienen faltantes en la ficha y ORBITA no manda `numbering_range_id`,
> así que el proveedor usa su único rango activo (NE → NE13 y NE14; la nota de ajuste, NAN1). Lo que sigue: que la contadora pulse «Emitir».
>
> 📧 **12-nov-2026 · El correo al cliente lleva el PDF de ORBITA (con retenciones), también en notas crédito.** La contadora vio la
> NC93 sin retención en lo que le llegó a SURA. Verificado en prod (solo lectura): la ReteRenta SÍ va en el XML a la DIAN (FE1021/NC93
> $162.360); lo que no la imprime es el PDF del proveedor, que era el del correo automático (`send_email: true`). Cambios: (1)
> `pdfFactura` admite `clase: 'NOTA_CREDITO'` (mismo formato Siigo: título, «Fecha y hora Nota», leyenda con la factura que corrige y
> la causal, CUDE) y `pdfPropioFactura` arma también las NC → «Ver nota»/PDF ya son propios. (2) Se emite con `send_email:false`
> (bandera `FACTUS_CORREO_PDF_PROPIO`, por defecto activa; `=false` vuelve atrás) y, tras validar y contabilizar,
> `enviarTrasValidar` (envio.service.js) pide `GET /v2/{bills|credit-notes}/:n/email-content` (asunto DIAN + ZIP con
> AttachedDocument), cambia el PDF del ZIP por el propio y lo manda ORBITA por su SMTP: asunto oficial y **un solo adjunto .zip**
> (los buzones de recepción de las ARL lo leen solos). Evento CORREO_ENVIADO o CORREO_FALLIDO (el paso «Enviada al cliente» queda en
> rojo). «Enviar al cliente» manda ese mismo correo y ahora sirve para NC. ⚠️ El `POST /…/send-email` que documenta el proveedor
> falló en el sandbox (NC: «Method Not Allowed»; FE: «Error de validación»): no se usa. ⚠️ El correo ahora depende del SMTP de
> ORBITA (Gmail). Probado: PDF de la NC1271 del sandbox, ZIP con el PDF propio y XML intacto, reenvío con driver console.
> **DESPLEGADO el 12-nov** (back `9988034` / front `85882ba`, respaldo `~/respaldos/orbita-antes-numeracion12nov-20261112-2157.dump`):
> en prod el PDF propio de la NC93 sale bien y `email-content` responde. Falta que la contadora reenvíe la NC93 con «Enviar al cliente».
>
> ✍️ **12-nov-2026 · Firmas más grandes en los formatos** (JD&D: «están super pequeñas»; la captura era el registro de ejecución
> PSP-F-006 de Colmena, caja de 15 pt). `formatos-arl.service.js`: Colmena registro `[[0, 497, 93, 166, 28]]` (casi el doble; se monta
> sobre el borde inferior del recuadro de Observaciones y su 3.er renglón se acortó a 425 de ancho para no chocar); AXA asistencia
> `[[0, 165, 133, 190, 34]]` (cruza la raya hacia abajo). Revisado en PNG con la firma de `2-pruebas/firmas-16-oct/` y observaciones
> llenas. El resto (seguimiento Bolívar, ficha AXA, SURA, prestación Colmena) ya salía a buen tamaño y no se tocó.
>
> ✉️ **10-nov-2026 · «Enviar la factura al cliente» llega con el correo precargado** (pedido de la contadora). El detalle de la
> factura (`DOCUMENTO_SELECT` en `borrador.service.js`) trae `tercero_correo_facturacion` y el modal lo precarga, editable; vacío
> solo si el tercero no tiene correo. El backend conserva el respaldo al correo del tercero. **DESPLEGADO el 10-nov** (back `e071537`
> / front `dfbc5e8`, sin migraciones, respaldo `~/respaldos/orbita-antes-correo10nov-20261110-1857.dump`); script
> `docs/4-despliegue/despliegue-correo-envio-10-nov.sh`. Health 200; **sin ver por pantalla en producción**.
>
> 💲 **3-nov-2026 · Prefactura de Bolívar 162914: OS-2026-0009 y 0098 (IPS Los Ángeles, con transporte) salían «Valor distinto».**
> Diagnóstico verificado contra producción (solo lectura) y re-ejecutando la extracción: (1) **la IA intercambiaba «Vlr Actividad»
> y «Vlr a Facturar» y perdía el transporte** en las filas con gastos (con la 162914, 3 de 3 veces); (2) la operadora corrigió desde
> **Editar orden → Valor Total** escribiendo el total CON transporte, y el cruce sumaba `valor_total` + `cobro_*` (252.476), mientras
> el modal de Cobro multiplica horas × valor hora y enseñaba 197.695. (3) OS-0098 sí difiere de verdad: Bolívar paga $135.980 por la
> 508.13.05 (valor hora 67.990) y estaba aprobada por 197.695. **Arreglo, back `50df5d8` (DESPLEGADO EN PRODUCCIÓN el 3-nov 10:22, respaldo `~/respaldos/orbita-antes-prefactura3nov-20261103-1022.dump`; verificado en el servidor con la 162914; el
> push y el despliegue los autorizó el usuario):** `prefacturas.tabla.js` lee los 7 importes de cada fila por su POSICIÓN en la página (pdf.js) y
> solo los acepta si «a facturar = actividad + gastos»; si no, quedan los de la IA. Probado con los 7 PDF de ejemplo y la 162914:
> todos cuadran al peso. El cruce usa `sqlTotalCobro()` y la facturación de una orden aprobada `honorariosDe()` (ambos en
> `cobro-orden.service.js`, misma regla que el modal). Prueba de punta a punta contra prod en solo lectura: 9 «Encontrada» y solo
> OS-0098 «Valor distinto» (correcto). Script: `docs/4-despliegue/despliegue-prefactura-transporte-3-nov.sh`. Guía para operación:
> `3-entregables-y-respaldos/entregas-cliente/2026-11-03-guia-prefactura-valor-distinto/`. **Pendientes:** (a) OS-0009 conserva
> `valor_total`=197.695, ya inofensivo para cruce y factura, pero Informes lo suma; (b) **18 órdenes de AXA tienen `valor_unitario` =
> el TOTAL** (p. ej. OS-2026-0356: 70 h × 4.119.920): al finalizarlas, el modal de Cobro enseñará honorarios absurdos; hay que
> revisar la extracción de AXA; (c) `PUT /orders/:id` sigue dejando editar `valor_total`, horas y valor hora sin anular el visto bueno.
>
> 🔎 **30-oct-2026 (noche) · Por qué a la contadora «no le salía el auxilio»: las fichas de empleado de producción tenían
> marcado «Salario integral».** Con integral `calculo.js` no da auxilio y cotiza sobre el 70 % (por eso tampoco cuadraban salud y
> pensión). Es un error de captura: el integral exige ≥ 13 SMMLV. Los borradores de octubre se guardaron ANTES del despliegue
> (30 días cada uno) y hay que reabrirlos con «Cambiar novedades». Se le explicó al usuario para que la contadora desmarque la
> casilla; **no se tocaron datos de prod**. Queda por confirmar con ella si un salario de ½ SMMLV es medio tiempo o se escribió a
> mano para pagar por días.
> ⏸️ **PENDIENTE (decisión del usuario: documentar, no construir todavía):** bloquear «Salario integral» con salario < 13 SMMLV
> del año (en `validarEmpleado` de `empleados.service.js`, con `parametrosDelAnio`, y aviso junto a la casilla en la ficha).
> Va en la **revisión general de Finanzas de ORBITA** que el usuario quiere hacer en otra sesión.
>
> 🧾 **30-oct-2026 · NÓMINA: correcciones que pidió la contadora por teléfono — DESPLEGADAS EN PRODUCCIÓN (back `3d4b570`, front `c6195d5`; script `docs/4-despliegue/despliegue-nomina-30-oct.sh`, sin migraciones; respaldo `~/respaldos/orbita-antes-nomina30oct-*.dump`). Guía para la contadora (HTML + PDF, 5 págs.) en `3-entregables-y-respaldos/entregas-cliente/2026-10-30-guia-nomina-ajustes/`; capturas con `herramientas/ayuda-capturas/guia-nomina-30-oct.mjs` y datos inventados de `sst_ws/scripts/guia-nomina-30-oct-datos.mjs` (ya borrados de `jdd_dev`; `--borrar` los quita).**
> **Causa probable de lo que vio la contadora:** el modal abría SIEMPRE en el mes anterior; con alguien que ingresó en octubre la vista previa era solo un error (sin salud, pensión ni auxilio). Ahora abre en el mes en curso desde el día 20 y, al elegir a quien ingresó después del mes marcado, salta a su mes de ingreso; el error dice el mes y «Cambie el mes arriba». Visto por pantalla en local (capturas de la guía).
> Lo que anotó el usuario: «que le deje calcular la salud y pensión», «la nómina de Lorena es 2.200.000», «no le deja agregar el
> auxilio de transporte», «lo de la chica nueva será editable porque no es todo el mes: si entra el 19, por días nada más».
> (1) Los días del mes salen de la ficha: `diasConContrato()` en `liquidaciones.service.js` (mes comercial de 30; entra el 19 →
> 12 días; el 31 y el último de febrero cuentan como 30); antes siempre eran 30. (2) En la liquidación hay una sección nueva
> «Días, auxilio de transporte y seguridad social»: días a liquidar, auxilio (automático / pagarlo / no pagarlo, con valor
> opcional), salud y pensión. **Vacío = automático** (el placeholder enseña el valor calculado); lo escrito viaja en `novedades`
> (`diasLaborados`, `auxilioTransporte {incluir, valor}`, `salud`, `pension`) y `calculo.js` lo respeta; `salud.manual` marca el
> valor escrito. El IBC mínimo ahora es proporcional a los días a liquidar, no a 30. Prueba: `verificar-nomina.mjs` con 6
> comprobaciones nuevas, todo OK en `jdd_dev`; `ng build` OK. **No se vio por pantalla.** **Sin confirmar:** con salario 2.200.000
> el cálculo automático YA daba auxilio (249.095) y salud/pensión (88.000 c/u), así que lo que le falló a la contadora puede ser
> otra cosa (salario mal en la ficha de Lorena, la vista previa con error…): no se pudo mirar producción (el permiso automático
> bloqueó la consulta). Revisar la ficha de Lorena en prod al desplegar.
>
> 🔢 **29-oct-2026 · CONTADOR DE DOCUMENTOS («va en X de Y») — DESPLEGADO EN PRODUCCIÓN (back `332260e`, front `c805eff`); en prod: 15 de 1.000 y 0 de 60.**
> `GET /facturacion/cupos` (`facturacion/cupos.service.js`) cuenta lo que llegó a la DIAN (CUFE/CUNE, aunque se anulara después)
> contra `sst.configuracion.cupos_documentos`: facturación **1.000/año** (tope de la anualidad, decisión del usuario; FE+NC+DS+NA,
> del 6-oct-2026 al 5-oct-2027) y nómina **60** (paquete, 7-oct-2026 a 6-oct-2027). Al renovar se cambian `desde`/`hasta` en esa
> fila. Componente `shared/cupo-documentos` en las cabeceras de Facturación, Pago a profesionales y Nómina (naranja ≥80 %, rojo
> agotado/vencido); visto por pantalla en dev a 1440 y 390 px. Desplegar con `docs/4-despliegue/despliegue-cupos-29-oct.sh`
> (el permiso automático lo bloqueó). En prod contaría 15 de 1.000. **Guía para la contadora** (HTML + PDF, 8 págs.) en
> `3-entregables-y-respaldos/entregas-cliente/2026-10-29-guia-nomina-electronica/`.
>
> 👷 **29-oct-2026 (noche) · NÓMINA ELECTRÓNICA DESPLEGADA EN PRODUCCIÓN (back `master 0abec49`, front `main 123ae41`).**
> La rama `nomina-electronica` se fusionó en master/main (conflictos solo en `schema.sql`, el import de `api.service.ts`
> y el menú) y se desplegó con `docs/4-despliegue/despliegue-nomina.sh` (respaldo + ensayo en copia, conteos iguales).
> Antes: `verificar-nomina.mjs`, `verificar-documento-soporte.mjs`, `verificar-24-oct` y `verificar-29-oct` en verde en
> `jdd_dev`. Humo: `/nomina` 200, `/api/nomina/catalogos` 401 sin sesión, 2 años de parámetros, 4 permisos, 0 empleados.
> Usa la cuenta de FACTURACIÓN del proveedor en producción (no hay `FACTUS_NOMINA_*` en el `.env` de prod, a propósito).
> ⚠️ **Sin rangos en el proveedor: no se puede EMITIR todavía.** Confirmados por la contadora: NE desde 13 y NAN desde 1;
> crear con `node scripts/factus-rango-crear-nomina.mjs nomina NE 13 --confirmar` y `… ajuste NAN 1 --confirmar` (la
> simulación en prod del 29-oct dice «ninguno»). Sigue faltando: contabilización, quincenal, liquidación por retiro, tope
> del 40 % no salarial, mes completo de ausencia; los «otros pagos/deducciones» nunca se probaron contra el proveedor.
>
> 📅 **29-oct-2026 · El mes de la cuenta de cobro es el de la VISITA (back `3eec63a`, DESPLEGADO).** `fecha_ejecucion` la
> pone el trigger en now() al pasar a EJECUTADA (subida de soportes); el 20-oct eso metió visitas de jul–sep en las cuentas
> de octubre (17/18 líneas de José Luis Guacas, 7 asesores). `vw_horas_ejecutadas` usa ahora la última franja de visita.
> La migración `2026-10-29-periodo-por-visita.sql` sacó 24 líneas de las cuentas ABIERTAS de octubre (ensayada antes con
> ROLLBACK en prod), borró 3 cuentas que quedaron vacías (Ana Cristina Cuaspud, Angélica Hormaza, Leonardo Pérez) y ese
> trabajo volvió a quedar por cobrar en jul/ago/sep. Respaldo: `~/respaldos/orbita-antes-periodo-visita-20261029-2206.dump`.
> Ojo: el informe de prefactura de Bolívar (`reports.routes.js` ~397) sigue usando `o.fecha_ejecucion`.
>
> 💸 **29-oct-2026 · CUENTAS DE COBRO: 5 peticiones de JD&D — DESPLEGADAS EN PRODUCCIÓN (back `master f092fd8`, front
> `main 453cbfe`; script `docs/4-despliegue/despliegue-cuentas-cobro-29-oct.sh`; respaldo `~/respaldos/orbita-antes-29oct-*.dump`).**
> Humo: health/login 200, `/api/precuentas` 401, `sst.cobro_exclusiones` creada, `orden_id` nullable, 38/38 líneas con
> referencia, sin errores en journalctl. Migración `sst_ws/db/migraciones/2026-10-29-cuenta-cobro-lineas.sql` aplicada también
> en `jdd_dev`. **No se vio por pantalla.** (1/5) cada línea lleva `orden_referencia` = `referenciaOrden(o, { separador: '-' })`
> («134803-67»; avisos siguen con «_») y `actividad` = `tema_actividad` → `tipo_actividad` (el «Tema y/o actividad a realizar»
> del AT-028), no el tipo de orden; la migración rellena la referencia en todas y el tema solo en cuentas generada/rechazada.
> (2) Papelera por línea: una línea de orden pasa a `sst.cobro_exclusiones` (orden×profesional) y `vw_horas_por_cobrar` y
> `generarPrecuentas` la ignoran; el modal lista «Órdenes apartadas del cobro» con «Volver a incluir». Causa del caso de José:
> órdenes ya pagadas por fuera a las que se subió el formato el 20-oct para facturar (no se revisó producción). (3) Horas
> editables (`horas_original` guarda las de la orden). (4) Líneas manuales: `precuenta_items.orden_id` ahora NULLABLE +
> `manual`; sobreviven a «Generar». Rutas: `POST /precuentas/:id/items`, `DELETE /precuentas/:id/items/:itemId`,
> `DELETE /precuentas/exclusiones/:ordenId/:profesionalId`. Prueba: `node --import tsx scripts/verificar-29-oct.mjs` (22/22 OK,
> ROLLBACK) y `verificar-29-oct-http.mjs` (por HTTP contra :4010, incluye regenerar: conserva horas editadas y manuales y no
> vuelve a meter la apartada; borra lo que crea): todo OK.
> Pendiente: una cuenta con SOLO líneas manuales (asesor sin órdenes en el mes) no se puede crear todavía.
>
> 🎬 **27-oct-2026 (tarde) · VIDEO DE BIENVENIDA EN /ayuda — DESPLEGADO (front `main 1087f41`).** «La vida de una orden en ORBITA»
> (62,7 s, 1080p) en la cabecera de `/ayuda`: `public/ayuda/video/introduccion.mp4` (4,2 MB, −16 LUFS, faststart) +
> `introduccion.jpg` de póster; sin autoplay, `preload="none"`. Fuente FUERA del repo: `3-entregables-y-respaldos/videos-ayuda/
> 00-introduccion` (render original en `out/`). **Trampa:** el `pop.wav` del video era una VOZ diciendo «Soft pop»; se cambió por
> un pop sintetizado (`_motor/intro_pop.py`). Humo: video 200/206 `video/mp4`, póster 200. **No se vio por pantalla** (hace falta
> sesión). Queda: versión vertical (se decidió no hacerla por ahora) y la serie de videos cortos.
>
> 🩹 **27-oct-2026 · CORRECCIÓN P3 (audio de la cliente): «Enviar lo programado» se saltaba la vista previa — DESPLEGADA
> EN PRODUCCIÓN (front `main 51743a8`, junto con el centro de ayuda d594f5e).** En una orden repartida a medias el botón enviaba directo (`confirmAssign(true)`), sin el paso «Revisar formatos
> antes de enviar» ni las casillas editables que sí salen con «Continuar». Ahora lleva a ese paso (`previsualizarFormatos(true)`,
> señal `envioParcialEnCurso` en `validation.ts`) y el envío sale de «Confirmar y enviar lo programado», que conserva el diálogo
> de «faltan N h». Solo frontend: el backend ya aceptaba `enviar_parcial` en `POST /orders/:id/assign/preview` (probado el 26-oct
> con `verificar-26-oct.mjs`). `ng build` OK; **no se probó por pantalla** (túnel a `jdd_dev` cerrado). Ayuda actualizada.
> Desplegado el 27-oct con `docs/4-despliegue/despliegue-ayuda-y-envio-parcial-27-oct.sh` (solo frontend; humo: health/login/ayuda/imagen 200, el paquete trae el botón nuevo). Backend sigue en 17c3409.
>
> 📖 **27-oct-2026 · CENTRO DE AYUDA CON PANTALLAZOS EN 20 DE 23 TEMAS — DESPLEGADO el 27-oct (front 51743a8).** 37 figuras con recuadros
> numerados (imagen en `public/ayuda/<tema>/`, datos en `pages/ayuda/ilustraciones/<tema>.ts`), revisadas una a una DENTRO de
> `/ayuda` a 1440 y 390 px; `novedades`, `glosario` y `problemas` siguen en texto a propósito. En el celular la captura conserva
> 640 px y se desliza de lado dentro de su marco (`ayuda.scss`, `.ayu-figura__desliza`). Herramienta reorganizada: recetas en
> `herramientas/ayuda-capturas/recetas/`, revisor `revisar.mjs`, lista `SUSTITUCIONES` (empresas/NIT/correos/celulares que pueden
> ser reales en `jdd_dev` se cambian SOLO en la página capturada). Datos: `sst_ws/scripts/generar-datos-ayuda.mjs` dejó en `jdd_dev`
> las órdenes inventadas de ARL SURA `10998001–006`, una por estado (no borrarlas: las recetas las usan). Guía completa y estado:
> `docs/3-planes/plan-centro-de-ayuda.md`. **Trampas:** la sesión de las capturas debe ser del Administrador Maestro CON
> `es_maestro: true` en el token (si no, «Roles y permisos» falla); Escape no cierra los modales de Órdenes (recargar con `c.ir`);
> en el Bash de Windows los heredocs largos con comillas se rompen (escribir el script a un archivo). **Pendiente:** desplegar (solo
> frontend, sin migraciones) y el video de introducción (§7 del plan, solo en el equipo de Nicolás).
>
> 🚀 **26-oct-2026 (noche) · DESPLEGADO EN PRODUCCIÓN: tanda 23-oct + ARL SURA + centro de ayuda + P1/P2/P3 del 26-oct**
> (back `master 17c3409`, front `main fefcd3f`; script `docs/4-despliegue/despliegue-peticiones-26-oct.sh`; respaldo previo
> `~/respaldos/orbita-antes-26oct-20261026-2019.dump`). Antes de desplegar: migración del 26-oct aplicada en `jdd_dev` (idempotente),
> **P1/P2/P3 probadas de punta a punta por HTTP** con `sst_ws/scripts/verificar-26-oct.mjs` (19/19 OK; dos asesores y una orden
> desechables, correo en consola), `verificar-24-oct.mjs` OK, `ng build` OK y **ensayo de las 5 migraciones contra la base de
> producción dentro de un BEGIN…ROLLBACK** (sin errores). La prueba encontró un fallo y se arregló (`17c3409`): en un envío parcial
> con dos asesores, el correo al principal decía «le corresponden 13 h» (21 − 8) en vez de sus 8 h; ahora cada asesor lee las horas
> de SUS franjas y el correo dice «Por ahora se programaron 16 h de las 21 h». Humo en producción: health/login 200, API 401 sin
> sesión, las 5 migraciones puestas (ajuste `envio_parcial_permitido`=true, ARL SURA, 29 bancos, columnas nuevas), tipos de orden NO
> re-sembrados (7), sin errores en `journalctl`, `/ayuda` y su imagen 200, el buscador encuentra `1375383_128` y `1375383-128`.
> **Para la orden real (OS-2026-0310, Supertaxis, 21 h, SIN PROGRAMAR):** ya tiene 12 h de franjas guardadas como avance; la
> oficina debe completar el reparto (16 h) y pulsar «Enviar lo programado». ⚠️ **Ni GEOVANNY OLIVO RODRIGUEZ ni ROMAN ORDOÑEZ
> están marcados como registrados ante Bolívar en producción** (`profesionales_arl` vacío para ellos): Bolívar solo acepta
> radicados de registrados; JD&D debe marcarlos en Profesionales → Registro ARL o elegir a nombre de quién salen los formatos.
>
> 🧭 **26-oct-2026 · PETICIONES DE JD&D P1/P2/P3 — (detalle de lo construido; ya DESPLEGADO, ver bloque 🚀 de arriba).**
> Tablero: `docs/3-planes/plan-peticiones-26-oct-2026.md`. Commits: back `master` `dd21e05`(P1) `156746e`(P2) `2b04f22`(P3);
> front `main` `2a6de38`(P1) `b75cdb8`(P2) `7330efb`(P3). **Compilan** (`ng build` y `typecheck` backend limpios salvo los
> errores PREEXISTENTES de `src/infrastructure/*.ts` de Prisma, ajenos a esto). Qué entró:
> - **P1 · Avisos y buscador con cronograma_secuencia, sin el código OS.** Función compartida `referenciaOrden(orden)` /
>   `referenciaConEmpresa(orden)` en `sst_ws/src/utils/referencia-orden.js`: Bolívar → «1390041_26», demás ARL → `numero_orden`,
>   y cae al código OS solo si no hay más. Aplicada en TODOS los avisos de órdenes (soportes cargados/corregidos y encuesta
>   respondida en `public.routes.js`; asignación/reprogramación en `orders.routes.js`; orden por vencer en `alertas.service.js`).
>   Buscador de Órdenes: encuentra «1390041_26» y «1390041-26» (unifica guion/guion bajo) en la bandeja (front, `validation.ts`
>   `filtered`) y en `GET /orders?q=`. Migración `2026-10-26-referencia-orden-encuestas.sql` (añade `codigo_cronograma`,
>   `secuencia`, `numero_orden` a `vw_encuestas`, recrea `vw_profesionales_desempeno`). Los avisos ya guardados NO se migran.
> - **P2 · Correo al asesor con cronograma, secuencia y actividad.** Correo de asignación/reprogramación, correo de soportes
>   devueltos y `.ics` (título por `referenciaOrden`; descripción con cronograma/secuencia o n.º de orden y
>   «Actividad a desarrollar» = `tipo_actividad`, no `descripcion`). En `orders.routes.js` y `calendar.service.js`.
> - **P3 · Enviar los formatos de una orden programada A MEDIAS (programación parcial).** Ajuste global
>   `envio_parcial_permitido` (nace activado; `PUT /settings/envio-parcial`, Configuración → Sistema). `POST /orders/:id/assign`
>   acepta `enviar_parcial`: con franjas que no cubren las horas, genera formatos, congela soportes, manda correo/.ics de lo
>   programado y deja la OS **PROGRAMADA**; el historial anota la parcialidad. El reparto entre asesores ya existía (coasesores).
>   Front: botón **«Enviar lo programado (16 h de 21 h)»** en el modal, indicador **«Parcial · faltan N h»** en la fila y el
>   detalle, e interruptor en Configuración. `vw_ordenes_expandidas` y `/drafts` exponen `minutos_programados`.
>   **Decidido con el usuario (26-oct):** envío parcial activado por defecto, la orden queda PROGRAMADA con indicador, y
>   «mínimo primero». **Divergencia M3/M5:** una orden PROGRAMADA puede no cubrir todas sus horas.
> - **PENDIENTE de P3 (lo demás, acordado para después):** (1) al añadir franjas, enviar SOLO lo nuevo —hoy una reprogramación
>   reenvía a todo el equipo—; (2) impedir FINALIZAR una orden parcial hasta completar sus horas (o decidir con JD&D qué pasa si
>   la ARL acepta menos), porque la cuenta de cobro valora `horas_asignadas`; (3) verificar que Geovanny Olivo y Román Ordóñez
>   estén registrados ante Bolívar (`profesionales_arl`) antes de enviar la orden real (necesita la base).
> - ⚠️ **NO PROBADO EN jdd_dev:** el `.env` de este equipo seguía apuntando a Neon y falta el USUARIO de PostgreSQL de `jdd_dev`
>   (no está en el repo ni hay memoria/kit aquí). El túnel SSH quedó abierto en `127.0.0.1:5434` (el 5433 lo ocupa un Postgres
>   local) y la contraseña se leyó del VPS; respaldo del `.env` viejo en `sst_ws/.env.respaldo-26-oct`. **Falta probar P1/P2/P3
>   con órdenes desechables y backend `EMAIL_DRIVER=console` en cuanto se tenga el usuario.** NO desplegar sin autorización
>   (producción va por detrás: la tanda del 23-oct con 4 migraciones sigue sin desplegar; §3 del plan).
>
> ▶️ **CIERRE DE SESIÓN 21-oct-2026 (madrugada) · PARA QUIEN RETOMA.** Todo lo de los bloques de abajo hasta el 📂 está
> **DESPLEGADO en producción**: backend `master cd20fe7`, frontend `main b907134` (unir prefacturas, línea única de Bolívar,
> actividad = descripción del SIPAB, fila TOTAL en actividades). Respaldos de cada paso en `~/respaldos` del servidor.
> **Pendiente:**
> 1. La contadora debe crear la factura conjunta de las prefacturas 161906 + 162117 + 162187 (Por facturar → «Unir en una
>    factura» en las tres → «Crear una sola factura»): 24 órdenes, $22.390.475, saldrá en una línea. El borrador viejo de 24
>    líneas ya lo eliminó ella.
> 2. **Arreglar el lector de prefacturas** (`prefacturas.extraction.js`): la IA pierde la columna de transporte. Propuesta
>    acordada pero aplazada por el usuario: leer el texto del PDF directamente (no son escaneos) y alertar si las filas no
>    suman el total impreso.
> 3. Hacer más visible la factura conjunta: en las prefacturas marcadas para unir, el botón de abajo debería crear la
>    conjunta (la contadora pulsó el de una sola prefactura) y la barra quedar fija al bajar. Propuesto, sin hacer.
> 4. Faltan los informes técnicos de OS-2026-0256 (Supertaxis 104), 0110 (LASA 1014) y 0010 (La Merced 90): se suben con
>    «subir documento corregido» cuando lleguen.
> 5. Encuestas de las 24 órdenes del lote: NO enviadas a los clientes (decisión del usuario); se mandan desde la plataforma.
> 6. OS-2026-0255: `evidencias.pdf` subido por la oficina con el mismo tamaño que el AT-031 corregido (¿casilla equivocada?).
> 7. Paz y salvo del paquete: «Señores:» sin destinatario e «informó» con tilde (¿así es la carta modelo?).
> **Cómo se trabajó desde el portátil:** el clasificador de permisos de Claude Code bloquea `git push` y el SSH de escritura
> a producción; el usuario pega UNA línea con `!` (push de los dos repos + `bash docs/4-despliegue/despliegue-….sh`). Los
> scripts de despliegue de esta noche son intercambiables (todos hacen respaldo + pull + restart); solo cambia el nombre del
> respaldo. Identidad de git del portátil sin configurar: los commits se hicieron con `-c user.name/user.email`.
>
> 📦 **20-oct-2026 (noche, 4) · «3.ACTIVIDADES REALIZADAS» lleva una fila TOTAL** al final (suma de las actividades,
> en negrita; contadora). `pdfActividades` en `paquete.service.js`; despliegue `despliegue-total-actividades-20-oct.sh`.
>
> 📦 **20-oct-2026 (noche, 3) · PAQUETE PARA LA ARL: la actividad es solo la «Descripción» del SIPAB** (contadora). En
> «3.ACTIVIDADES REALIZADAS», en la ventana del paquete y en el nombre de los PDF por orden, la actividad sale de
> `tipo_actividad` (columna «Descripcion» del SIPAB, p. ej. «AUTOCUIDADO»); antes caía a `descripcion`, que guarda las
> Observaciones enteras. Solo `paquete.service.js`; despliegue `docs/4-despliegue/despliegue-actividad-paquete-20-oct.sh`.
> **Trampa:** no poner comillas invertidas en comentarios SQL dentro de una plantilla de JS (cierran la cadena).
>
> 🧾 **20-oct-2026 (noche, 2) · LA FACTURA A BOLÍVAR VA EN UNA SOLA LÍNEA** (petición de la contadora, igual que en
> Siigo): «Servicios de promoción y prevención de riesgos laborales prestados a las empresas afiliadas a la compañía
> según pre facturas: 161906-162117-162187», cantidad 1, por el total de las filas de prefactura (que ya incluyen el
> transporte). Las demás ARL siguen con una línea por orden. Solo backend: `crearBorrador` arma `itemUnicoBolivar` cuando
> el pagador es Bolívar y hay prefacturas; las órdenes van en `documento_ordenes` (nuevo parámetro `ordenIds` de
> `guardarDocumento`, que al EDITAR conserva las que había si las líneas no traen orden). Por eso la emisión (marcar
> FACTURADA y `verificarOrdenesLibres`), la anulación por nota crédito y el paquete para la ARL leen ahora las órdenes de
> `documento_ordenes` y no de las líneas (el paquete toma el valor de cada orden de `cobro_aprobado_total`). Probado
> contra el sandbox (`SETP990028438` en jdd_dev: 1 línea, 3 órdenes FACTURADAS, paquete con su valor por orden).
> ⚠️ Una nota crédito PARCIAL de una factura de Bolívar solo puede acreditar esa única línea (por valor, no por orden).
> Un borrador de Bolívar creado ANTES de este cambio sigue con una línea por orden: eliminarlo y crearlo de nuevo.
>
> 🧾 **20-oct-2026 (noche) · VARIAS PREFACTURAS DE BOLÍVAR EN UNA SOLA FACTURA** (petición de la contadora). En
> Facturación → Por facturar, cada prefactura de Bolívar con órdenes listas trae la casilla **«Unir en una factura»**; con
> dos o más marcadas sale una barra bajo «Bolívar» con el total y **«Crear una sola factura»** / «Relación en Excel».
> Dentro de cada prefactura vale lo marcado en su tabla. Backend: `resolverSeleccion` acepta `prefacturaIds` (y sigue
> aceptando `prefacturaId`); `POST /facturacion/borradores` y `/seleccion/validar` aceptan `prefactura_ids`;
> `relacion.xlsx?prefactura_id=` admite varias separadas por coma (cada fila lleva SU prefactura). Con varias, el
> documento queda con `prefactura_id` NULL y el detalle muestra las suyas sacadas de sus órdenes (`DOCUMENTO_SELECT`).
> Sin migración. Probado con la copia de producción: las 3 prefacturas del lote (161906, 162117, 162187) → un borrador de
> 24 líneas, bruto 22.390.475, RF 11 %; una sola prefactura sigue igual. Despliegue:
> `docs/4-despliegue/despliegue-unir-prefacturas-20-oct.sh`. **Ojo:** `verificar-relacion-facturar.mjs` y
> `verificar-borrador-factura.mjs` YA fallaban antes de este cambio (no conocen el visto bueno de cobro del 30-sep).
>
> 📂 **20-oct-2026 (noche) · FORMATOS CORREGIDOS DE BOLÍVAR CARGADOS EN PRODUCCIÓN — sin cambios de código.** La encargada
> mandó `FACTURACION ARL BOLIVAR 20 DE OCT.rar` (raíz del monorepo): 24 PDF con el AT-031 y el registro de asistencia
> UNIDOS (escaneos, sin texto), uno por orden, + 3 prefacturas + `RELACIOON DE FORMATOS ARL BOLIVAR.xlsx`. Se separó cada
> PDF a ojo (pág. 1 = AT-031; resto = asistencia; el 2.12 son 2 hojas de AT-031; 7 traen solo AT-031) y se cruzó por
> cronograma+secuencia. **Hecho en producción** (respaldo previo `~/respaldos/orbita-antes-carga-formatos-20261020-1957.dump`
> + `storage-…tgz`), con los endpoints reales desde una instancia en proceso con correo en consola (no salió ningún correo):
> - **9 ya procesadas** (8 FINALIZADAS + OS-2026-0091 EJECUTADA): acta/asistencia reemplazadas con «subir documento corregido»
>   (`POST /orders/:id/supports`); conservan su profesional (decisión del usuario), aunque el AT-031 diga otro nombre.
> - **15 SIN PROGRAMAR → asignadas a JOSÉ LUIS GUACAS** (decisión del usuario, aunque 6 formatos digan Estefany o Danny) con las
>   franjas del AT-031; 12 subidas por su enlace → **EJECUTADAS** (falta que la encargada las acepte en Verificación).
>   OS-2026-0111 (Comfenalco) lleva la asistencia en 2 archivos (`asistencia.pdf` + `asistencia-2.pdf`, el límite es 4 MB).
> - **3 asistencias técnicas quedan PROGRAMADAS sin soportes** (OS-2026-0256 Supertaxis 104, 0110 LASA 1014, 0010 La Merced
>   90): la matriz exige acta + **informe** y el rar no trae el informe. Las actas separadas están en el servidor en
>   `~/carga-formatos-bolivar-20oct/separados/<OS>/acta.pdf`; se suben JUNTO con el informe por el enlace de la ficha.
> Ensayo previo: copia de producción restaurada en `orbita_ensayo` (VPS dev, ya borrada) + storage local; huella del resto de
> órdenes idéntica antes/después (`7c869d32…`). Scripts y salida: `~/carga-formatos-bolivar-20oct/` en el servidor.
> ✅ **FASE 2 (misma noche, aplicada por el usuario con `!` porque el clasificador bloqueó el SSH de escritura): las 24
> quedaron LISTAS PARA FACTURAR** — FINALIZADAS, estado ARL APROBADO con su prefactura, «Validado plataforma», valores
> de cobro tomados de la prefactura y visto bueno; las 24 salen FACTURABLES en `/facturacion/por-facturar`. Las 3 sin
> informe pasaron a EJECUTADA a mano + acta por la oficina y se aceptaron (casilla informe VACÍA). Prefacturas: 161906
> cargada por primera vez; 162117 y 162187 re-aplicadas; las tres cuadran al peso (filas = total impreso = vistos buenos;
> 22.390.475 en total). Encuestas: NO se enviaron a los clientes (decisión del usuario): quedaron con `enviado_en` NULL y
> se mandan desde la plataforma si las quieren. Respaldo previo `~/respaldos/orbita-antes-fase2-bolivar-20261020-2021.*`;
> script `~/carga-formatos-bolivar-20oct/finalizar-para-facturar.mjs`. ⚠️ **La lectura con IA de la prefactura de Bolívar
> PIERDE la columna de transporte** (Extras 956: 21.020, Evolti 136: 20.000, IPS Los Ángeles 33: 41.028; comprobado
> contra el texto del PDF): el script lo corrigió con la relación de la encargada y exigiendo que las filas sumen el
> total impreso. **Arreglar `prefacturas.extraction.js`** (o validar la suma en la previsualización) antes de la próxima
> prefactura con gastos.
> **Ojo:** OS-2026-0255 tiene un `evidencias.pdf` subido HOY por la oficina con el mismo tamaño que el AT-031 corregido
> (¿casilla equivocada?); no se tocó. Comfenalco 57: las págs. 10-20 parecen un segundo escaneo de planillas ya incluidas.
> **Trampas:** el portal exige TODAS las casillas obligatorias en un envío; el límite de 4 MB se mide ANTES de comprimir;
> en Windows los `import()` de rutas absolutas necesitan `pathToFileURL`, y los scripts sueltos van con `--import tsx`.
>
> 📦 **20-oct-2026 · PRUEBA DEL PAQUETE PARA LA ARL en local + sandbox: OK, sin cambios de código.** Desde el portátil:
> órdenes desechables `OS-PAQ-88557-1..4` (2 de Bolívar con la prefactura `PF-88557`, 2 de AXA con orden original),
> soportes en el storage LOCAL del portátil, facturas **SETP990028308** (Bolívar) y **SETP990028309** (AXA) emitidas y
> VALIDADAS en el sandbox; se quedan en `jdd_dev`, como las SETP anteriores. Bolívar = zip con 1.factura, 2.k por orden
> (soportes unidos, la foto en hoja apaisada), 3.ACTIVIDADES y 4.PAZ Y SALVO; AXA = un PDF de 7 págs. (orden original +
> soportes de cada orden). Por pantalla (Facturación → Emitidas → Ver → «Paquete para la ARL») funcionan la descarga y la
> selección de órdenes. **Trampas:** con `STORAGE_DRIVER=local`, los soportes y PDF de `jdd_dev` subidos desde OTRO equipo
> no existen en este (el paquete sale con avisos de «ya no está en el almacenamiento»); `firma-representante.jpg` no está
> en el portátil; Bolívar exige `prefactura_id` y la orden necesita `valor_total` (lo pone el visto bueno de operación).
> **Para preguntar a JD&D:** el paz y salvo dice «Señores:» sin destinatario y «informó» con tilde (¿así está la carta
> modelo?); el aviso emergente dice «hay documentos que no se incluyeron» aunque el único aviso sea la firma.
>
> **Última actualización:** 27-oct-2026: **📖 centro de ayuda con pantallazos en 20 de 23 temas, commiteado y SIN desplegar (bloque 📖 al inicio).** Antes, 26-oct-2026 (noche, cierre): **🚀 DESPLEGADO en producción todo lo del 23/24/26-oct (bloque 🚀 al inicio); pendiente: registrar a los dos asesores ante Bolívar y completar la OS-2026-0310.** Antes, 26-oct-2026 (noche): **🧭 PETICIONES P1/P2/P3 CONSTRUIDAS Y COMMITEADAS (bloque 🧭 al inicio), SIN desplegar y SIN probar en vivo (falta el usuario de PostgreSQL de `jdd_dev`); después sigue el centro de ayuda (`docs/3-planes/plan-centro-de-ayuda.md`).** Antes, 26-oct-2026: **▶️ PARA QUIEN RETOMA: `docs/3-planes/plan-peticiones-26-oct-2026.md` (peticiones del cliente del 26-oct, una URGENTE, y el prompt listo para Claude Code); después, el centro de ayuda.** Además, todo lo del 24-oct (🛰️ ARL SURA + tanda del 23-oct, 🎬 centro de ayuda) quedó commiteado y subido, SIN desplegar; para terminar el centro de ayuda en otro equipo: `docs/3-planes/plan-centro-de-ayuda.md`.** Antes, 24-oct-2026: **🛰️ ARL SURA + tanda de peticiones del 23-oct** (bloque 🛰️ justo debajo). Antes, 21-oct-2026 (madrugada): **▶️ cierre de sesión con lo desplegado y lo pendiente (bloque ▶️ al inicio)**: unir prefacturas de Bolívar en una factura, línea única de Bolívar, actividades del paquete; antes, 20-oct (noche): **📂 formatos corregidos de Bolívar cargados en producción y 📦 prueba del paquete para la ARL** (bloques justo arriba). Antes, 20-oct-2026: **📎 la oficina sube el documento corregido — desplegado** (bloque 📎 justo debajo). Antes, 16-oct-2026: **firma digital de los profesionales y en los formatos (bloque ✍️).** Antes, 9-oct-2026 (cierre): **▶️ PARA QUIEN RETOMA: leer el bloque «TRASPASO DEL 9-OCT» (justo debajo de esta cabecera larga, antes de «DÓNDE RETOMAR (8-oct)»).** Antes, 9-oct-2026 (noche): **lote «parametrización 9-oct» (rama `carga-parametrizacion-9-oct`, bloque 🧾 del 9-oct arriba de «DÓNDE RETOMAR (8-oct)»): retenciones, cargue de terceros y CARGA de la parametrización de JD&D en producción.** Nómina sigue EN PAUSA y sin desplegar. Antes, 7-oct-2026 (cierre): **▶️ ver «DÓNDE RETOMAR» más abajo — rama `peticiones-reunion-7-oct` sin desplegar (7 correcciones, PDF propio de factura en muestra, tareas del audio identificadas).** Antes: **🚀 parte 2 del tercer lote DESPLEGADA (DIAN encendida; FE, DS, NC y NA sincronizadas). Falta parametrizar Finanzas en producción con la contadora (emisor, PUC, reglas, productos, retenciones) antes de la FE-1001.** Detalle (ver `docs/4-despliegue/despliegue-lote3.md`, parte 2). Antes: documento soporte completo, A4-01..03 (bloque ✅ del 7-oct, noche). Antes, 7-oct: **tercer lote (parte 1) DESPLEGADO** (bloque 🚀 del 7-oct). Antes, 5-oct-2026: **tres peticiones de JD&D construidas SIN COMMITEAR** (bloque 👥) y alta en el proveedor de facturación en curso (bloque 🧾). Antes, 2-oct-2026: **Fase C construida** en la rama `fase-c-informes` (bloque 📊). Antes, 1-oct-2026 (noche): todo lo del 1-oct COMMITEADO en `fase-b-contabilidad` (los dos repos, sin push): fase visual, auditoría de diseño y dos tandas de peticiones de JD&D (bloques 🧩 🔍 🛠️ 🧪 🧾 🎨). Antes: 30-sep-2026, noche (peticiones de JD&D, reorganización de carpetas, base `jdd_dev` limpia y primeras correcciones de la prueba de punta a punta: ver los bloques 🔧 🧹 🆕🆕🆕 de abajo; antes, Fase B, ver el bloque 🆕🆕; el resto de la cabecera es anterior; ver el bloque de facturación electrónica más abajo
> para lo último; el resto de esta cabecera es del 16-sep) — **🚀 EL SISTEMA ESTÁ EN
> PRODUCCIÓN**
> (desde el 2-sep-2026) y ya lo están usando clientes reales. ORBITA vive en
> **https://orbita.jddconsultores.com**, sobre un VPS de Vultr en Miami
> (`45.77.118.62`, Ubuntu 24.04, 1 vCPU / 2 GB). El tablero completo de la
> subida —qué corre dónde, el runbook paso a paso y los riesgos abiertos— es
> **`docs/4-despliegue/despliegue-vultr.md`**, y es lo primero que hay que leer para tocar el
> servidor. **Lo último desplegado:** el Excel SIPAB de Bolívar dejó de leerse
> cuando llegaba como `.xls` binario (ver §0 punto 2 y la Tanda 23 en §3).
>
> 🎬 **24-oct-2026 (tarde) · VIDEO DE INTRODUCCIÓN + CENTRO DE AYUDA CON PANTALLAZOS — COMMITEADO Y SUBIDO el 26-oct (sin desplegar).** Decisión del usuario: NO habrá suite de videos por flujo; solo un video introductorio (piloto «De la orden de la ARL al asesor en campo», 66 s, horizontal y vertical) y el Centro de ayuda `/ayuda` como guía paso a paso con **pantallazos que llevan recuadros numerados** en cada sección. Video: `3-entregables-y-respaldos/videos-ayuda/` (ver su `ESTADO.md`); marcas ya ancladas a la imagen; **falta que el usuario apruebe audio/vista previa, renderizar y poner el MP4 en `/ayuda`**. Ayuda: tipo `Ilustracion` en `ayuda.contenido.ts` (campo `ilustraciones` del tema), marcas en % sobre la imagen (`ayuda.html/scss`), imágenes en `public/ayuda/<tema>/`, datos generados en `pages/ayuda/ilustraciones/<tema>.ts` por `herramientas/ayuda-capturas/ayuda-capturas.mjs <tema>` (movida al repo el 26-oct) (mide cajas con getBoundingClientRect; **escribe fuera de public/ mientras captura, porque ng serve recarga la página y se pierde el estado**). Solo el tema `importar-ordenes` tiene pantallazos; faltan los otros 22 (una receta por tema en `RECETAS`). **Plan para terminarlo en otro equipo, autocontenido: `docs/3-planes/plan-centro-de-ayuda.md`** (preparación, cómo escribir recetas, los 22 temas en lotes, trampas). jdd_dev tiene órdenes de demostración (Sura 109xxxxx).
> 🛰️ **24-oct-2026 · ARL SURA + TANDA DEL 23-OCT — COMMITEADO Y SUBIDO el 26-oct (front `main`, back `master`), SIN DESPLEGAR** (ramas tal como estaban:
> front `main`, back `master`; sin migrar producción). Plan/tablero: `docs/3-planes/plan-peticiones-23-oct-2026.md`.
> Insumos del cliente: `1-cliente-jdd/{ordenes-reales/sura, formatos-arl/ARL SURA, prefacturas/sura, reuniones/2026-10-23-*}`.
> **Qué entró (todo probado: `scripts/verificar-24-oct.mjs` con ROLLBACK, API por HTTP y capturas en `2-pruebas/herramientas-capturas/shots/24-oct`):**
> - **ARL SURA (4.ª ARL, `sst.arls` «ARL SURA», formato excel).** La orden NO llega como documento: es el «Reporte estado de las
>   tareas» (.xls de 21 columnas) que se descarga de su plataforma → `parseExcelSura()`/`esExcelSura()` en `extraction.service.js`
>   (se reconoce por ORDEN+CONTRATO+PRESTADOR; una fila = una orden; identidad = `numero_orden`; vencimiento = «fecha entrega final de la OC»;
>   horas = «cantidad pedida»; letra A/C sale de CLASIFICACION; NIT/dirección no vienen y son opcionales; contexto en `metadatos_extraccion.sura`).
>   Duplicados (`dedup.service.js`) por número de orden. **Formatos** (`entrega-arl.service.js`): capacitación → `asistenciaSura` (PDF
>   DIBUJADO por `scripts/generar-plantilla-asistencia-sura.mjs`, coordenadas `CASILLAS_ASISTENCIA_SURA`, firma del asesor estampada,
>   lleva orden de compra, fecha, horario 24 h, lugar, producto, tarea, clasificación, domicilio/virtual, nombre y **cédula** del asesor);
>   asesoría → `informeSura` (el Word «Modelo de informe» adjunto). Ninguna pide registro fotográfico (lo dijo el cliente en audio).
>   **Reporte de facturas de Sura** (`prefactura sura.pdf`, FE-1010): `src/modules/prefacturas/sura.reporte.js` lo lee SIN IA (pdfjs por
>   posiciones; una orden puede partirse entre páginas) y entra por el mismo «Cargar prefactura»; cruza por `numero_orden`
>   (`prefacturas.service.js` filtra por `datos.arl`). `profesionales.documento_identidad` nueva (fallback: la del usuario enlazado).
>   **Pendiente con la contadora/JD&D:** crear el tercero «Seguros de Riesgos Laborales Suramericana S.A.» (NIT 800256161-9, verificar con
>   su RUT) y enlazarlo en `sst.arls.tercero_id` (la migración lo hace sola si ya existe), su ReteICA al pagar, el valor hora de venta
>   ($82.000 según el reporte) en tarifas, y cargar la cédula de cada asesor.
> - **Factura manual** (`facturacion`): crear cliente y producto SIN salir (`shared/alta-rapida/*`), retenciones con buscador de chips
>   (`shared/selector-multiple`), **ReteICA permitida** (se guarda como tributo informativo: NO resta del total, no va a Factus ni al
>   asiento ni al PDF; `propuestaRecibo` la usa como la ReteICA de ESA factura), totales con **Subtotal primero y Descuentos después**
>   (pantalla y PDF; antes el PDF ponía Descuentos arriba por pedido de la contadora del 9-oct: ahora manda JD&D del 23-oct).
> - **Cartera**: recibo de caja con **varias retenciones por factura y valor AUTOMÁTICO bloqueado** (tarifa × base; ReteIVA sobre el IVA;
>   pesos enteros como Siigo; lo pagado se reajusta solo); «Por pagar» ya tiene Registrar anticipo/egreso/Documento soporte; el anticipo
>   muestra su **cuenta** (13300501) y el banco, ANTES (`GET /cartera/anticipos/cuenta`) y después, y se puede **eliminar** (= anular;
>   solo si no se ha cruzado); proveedor con buscador y alta rápida en anticipo y egreso.
> - **Terceros**: `sst.bancos` (29 bancos, editable al vuelo) y `sst.terceros_cuentas_bancarias` (varias, una principal, borrar de verdad).
>   Rutas en `terceros.routes.js` (`/terceros/bancos`, `/:id/cuentas`…). Sin pantalla de Excel para cuentas (no se pidió).
> - **Compras y gastos**: centro de costo **por ítem** (`compra_items.centro_costo_id`; la cabecera queda con el centro común o vacía),
>   crear proveedor y centro sin salir. **Centros de costo** pueden enlazarse a una ARL (`centros_costo.arl_id`, único activo por ARL):
>   el **documento soporte** de una cuenta de cobro manda el valor de cada orden al centro de SU ARL (`asientoSoporte`).
> - **Cuentas de cobro**: el detalle muestra fecha de ejecución, orden, actividad, empresa, ARL y viáticos; **«Ajustar valores y
>   viáticos»** (`PATCH /precuentas/:id/items`, solo `generada`/`rechazada`, admin) cambia valor hora y viáticos por línea
>   (`precuenta_items.ajuste_manual`/`valor_hora_original`; el ajuste sobrevive a «Generar» otra vez); PDF NUEVO en hoja horizontal con
>   actividad y viáticos y texto largo partido en renglones (antes se recortaba).
> - **Pago a profesionales**: «Documentos soporte» pasó a llamarse así (menú y título) y tiene la pestaña **Facturas electrónicas**
>   (compras tipo SERVICIO_PROFESIONAL; `/compras?nueva=SERVICIO_PROFESIONAL` abre el formulario). Interpretación MÍA de la nota del
>   Word «dejar cuentas de cobro y facturas electrónicas»: confirmar con JD&D.
> - **Contabilidad**: se pueden **eliminar cuentas** sin subcuentas, movimientos ni uso (`DELETE /contabilidad/cuentas/:id` y masivo
>   `POST /cuentas/eliminar`, checkboxes en el plan). La regla «no hay DELETE» (CNT-01) se levantó por pedido; lo que tiene historia se inactiva.
> - **Alertas de vencimiento** (`alertas.service.js`): órdenes sin finalizar a 7/3 días y vencidas, registro del asesor ante la ARL a 30/7 días,
>   y resumen semanal de cartera por cobrar/pagar vencida o por vencer. Tipos nuevos `ORDEN_VENCE`, `REGISTRO_ARL_VENCE`, `CARTERA_VENCE`.
> - **Centro de ayuda** (`/ayuda`, botón «?» de la barra superior, sin permiso especial): contenido en `pages/ayuda/ayuda.contenido.ts`
>   (23 temas + buscador). **Regla nueva: al cambiar una pantalla, se actualiza su tema.**
> - **Asesores**: buscador en la lista del modal de asignación (nombre/especialidad/correo/ARL) y búsqueda ampliada en Profesionales;
>   campo Cédula. **Firma del AT-031 de Bolívar** un poco más grande (`[0,172,84,215,29]`, no puede subir más: arriba hay texto de la ARL).
> - **Migraciones** (aplicadas en `jdd_dev`, NO en producción; idempotentes; consolidadas al final de `schema.sql`; se aplican una a una con
>   `node --import tsx scripts/aplicar-migracion.mjs db/migraciones/<archivo>` —ojo: `npm run migrate` re-siembra profesionales y tipos de demo—):
>   `2026-10-24-arl-sura.sql`, `…-terceros-bancos.sql`, `…-centros-costo-lineas.sql`, `…-cuenta-cobro-ajustes.sql`. El alta de la ARL también va en `seed.sql`.
> - **NO hecho / pendiente:** (1) el «formato de registro de asistencia cuando son de JD&D Consultores» (nota del Word): JD&D iba a enviar
>   la carpeta con el formato — sin él no se pudo construir. (2) «Archivo plano del banco» y la doble aprobación de pagos que se hablaron en el
>   audio del 23-oct: son ideas, no estaban en la lista escrita. (3) «Cargar facturas de la DIAN recibidas por CUFE sin contabilizar» (pregunta
>   del audio): sin construir. (4) Los audios de WhatsApp tienen mucho ruido; se transcribieron con Whisper `medium` local (no se guardan).
>   (5) Contrato de soporte: José/JD&D hablaron de 2 meses de acompañamiento tras los cuales Orbita queda tal cual.
> - **Trampas nuevas:** (a) `dotenv` carga el `.env` con SMTP real: un script suelto (no el servidor con `EMAIL_DRIVER=console`) puede mandar
>   correos de verdad. (b) `verificar-compras.mjs` y `verificar-cierre-y-centros.mjs` fallan en `jdd_dev` por una cuenta `236525` que ya existe
>   en el PUC cargado (ya fallaban antes de esta tanda). (c) En Windows, los heredocs largos con `$`/comillas en el Bash de la herramienta
>   pueden romperse: escribir el script a un archivo. (d) Las columnas del reporte de Sura caen en x fijas; si Sura cambia su PDF,
>   revisar `sura.reporte.js`.
>
> 📎 **20-oct-2026 · LA OFICINA SUBE EL DOCUMENTO CORREGIDO — ✅ DESPLEGADO EN PRODUCCIÓN el 20-oct** (`master 9809593`,
> `main c527cb1`, rama `soporte-oficina-20-oct` en local; script `docs/4-despliegue/despliegue-soporte-oficina-20-oct.sh`,
> respaldo previo en `~/respaldos/orbita-antes-soporte-oficina-20oct-*.dump`; humo: health 200, ruta nueva 401 sin sesión).
> Petición de JD&D: cuando un profesional sube mal un soporte y la encargada lo necesita ya, lo corrige ella y lo
> sube en su lugar. En **Órdenes → Verificación de soportes**, botón **«Subir documento corregido»** (admin y
> administrativo; solo con la OS **EJECUTADA o FINALIZADA**): se elige la casilla (por asesor si hay varios) y el
> archivo, y **reemplaza** lo de esa casilla igual que el portal. **No mueve el estado ni avisa al profesional.**
> Endpoint `POST /orders/:id/supports` (`orders.routes.js`, mismo `uploadSupports` y compresión que el portal). Queda
> constancia en `archivos_soporte.subido_por_usuario_id` y la lista muestra «corregido por <usuario>».
> **Migración `2026-10-20-soporte-subido-por-oficina.sql`: aplicada en `jdd_dev` y en producción** (también en
> `schema.sql`). Probado contra :4010 + `jdd_dev` (12/12: reemplazo, borrado del binario viejo, constancia, 403 al
> contador, casilla no pedida y asesor ajeno rechazados). **Sin ver por pantalla** (ni en local ni en producción). En PROGRAMADA no se permite: el
> envío del profesional lo pisaría.
>
> 📱 **2-oct-2026 (noche) · CELULAR CON BARRA INFERIOR (aprobada por el usuario).** A ≤820 px desaparece el riel
> lateral de iconos y el menú pasa a una barra inferior fija: 4 módulos fijos por sistema (`FIJOS_MOVIL` en
> `layout/shell/shell.ts`: Operación = Inicio, Órdenes, Importar, Profesionales; Finanzas = Facturación, Cartera,
> Contabilidad, Informes contables) + «Más», una hoja desde abajo con el resto, «Cambiar de sistema» y «Cerrar sesión».
> La barra superior en celular queda con isotipo, sistema, campanita y avatar (sin el título largo). Los íconos del
> menú viven en UNA `ng-template #icono` del shell. Escritorio sin cambios. Además, tras una auditoría visual
> externa: ajustes de Informes contables y Activos fijos (ver commits `d157fce` y `421e22f`). **Decidido por el
> usuario:** los botones Cancelar/Cerrar siguen en rojo tenue.
> **Propuestas de la auditoría, una por una (2-oct):** ✅ 2 barra inferior · ✅ 3 título según el sistema y pestaña del
> navegador por pantalla (`core/titulo.ts`) · ❌ 4 nombres de las cuentas «(por confirmar)» (se resuelve con el PUC
> real) · ✅ 5 «Nuevo activo» en la cabecera · ✅ 6 selector con búsqueda (`shared/selector-busqueda/`: tercero de
> Informes contables, proveedor y cuentas de Nuevo activo) · ✅ 7 «Tipo de activo» que precarga vida útil (tasas
> fiscales máximas) y cuentas (grupos del PUC); es sugerencia, la contadora confirma.
>
> 📊 **2-oct-2026 · FASE C CONSTRUIDA (rama `fase-c-informes`, los dos repos, commiteada en local, sin push).**
> Pantalla **`/informes-contables`** (menú de Finanzas, vista `informes_contables`: admin, contador, auditor) con seis
> pestañas: **Balance de comprobación** (C1-01, niveles del PUC, «Ver» → auxiliar), **Movimiento por cuenta** (C2-01,
> columnas de `puc.xlsx` + saldo corrido), **Por tercero** (C3-01, general/detallado), **Libros auxiliares** (C4-01: IVA,
> retenciones por prefijo del PUC con su base, y CxC/CxP por tercero con las cuentas `es_cartera`), **Ventas por
> cliente** (C6-01, facturas − notas crédito ante la DIAN) y **Estados financieros** (C5-01, **formato provisional**:
> renglones = grupo del PUC hasta que la contadora defina los suyos; ya se asignan en el Plan de cuentas). Todo exporta
> a Excel (números de verdad, encabezado de empresa) y PDF (`core/imprimir.ts`, compartido con `/informes`). Saldos
> como débito − crédito, igual que Siigo. En **Contabilidad → Activos fijos** (C7-01): ficha con sus tres cuentas,
> depreciación en línea recta (comprobante DP mensual, en orden, revertir la última) y **QR** que abre
> `/contabilidad?activo=<id>`. Verificación con ROLLBACK: `scripts/verificar-informes-contables.mjs` (53 OK) y
> `scripts/verificar-activos-fijos.mjs` (31 OK). Migraciones `2026-10-02-informes-contables-permiso.sql` y
> `2026-10-02-activos-fijos.sql` **aplicadas en `jdd_dev`, NO en producción**; el backend tiene una **dependencia nueva
> (`qrcode`)**: al desplegar, `npm install`. Arreglos de la prueba del 1-oct: «Procesar de todos modos» ya fuerza
> (`forzar=true`, sin probar de punta a punta para no gastar IA) y el código de producto del borrador sale «Cód. N».
> **Respaldos automáticos (A0-02): script listo, sin instalar** — `sst_ws/scripts/servidor/respaldo-diario.sh` +
> `docs/4-despliegue/respaldos-automaticos.md`; falta decidir la copia fuera de la máquina. Detalle: bloque del 2-oct
> en el §0 de `docs/3-planes/plan-facturacion-contabilidad.md`.
> **Trampas nuevas:** (1) Python en Windows lee el código por stdin en cp1252: un heredoc con «—» o tildes en una
> cadena de `assert` falla; escribir el script a un archivo. (2) `withTransaction` hace COMMIT: nunca «prestarle» el
> cliente de una prueba con ROLLBACK; los servicios nuevos aceptan `{ client }`. (3) Al expirar el comando que lanzó
> un servidor en segundo plano, el proceso puede seguir vivo (el túnel) o quedar huérfano y morir en el siguiente
> reinicio de `--watch` (el backend): comprobar el puerto antes de relanzar. (4) La extensión de Chrome se
> desconectó tras un `/login` con otra cuenta; plan B: puppeteer desde `2-pruebas/herramientas-capturas/`.
> (5) En `jdd_dev` no hay ficha del emisor: el Excel sale sin razón social ni NIT (en producción sí).
>
> 🚀 **1-oct-2026 (noche) · SEGUNDO LOTE DESPLEGADO EN PRODUCCIÓN** (`master b232b50`, `main 57d5059`). Detalle, respaldo
> y cómo revertir: **`docs/4-despliegue/despliegue-lote2.md`**. Guía para el cliente (16 cambios, HTML + PDF):
> `3-entregables-y-respaldos/entregas-cliente/2026-10-01-segundo-lote-de-cambios/`. **El envío a la DIAN NO está activo**
> (`emisionDian = false` en Facturación, `PROVEEDOR_VISIBLE = false` en Parametrización, sin `FACTUS_*` en el servidor):
> entra en el **tercer lote** con el alta de JD&D. Pendiente en producción: PUC, reglas, productos, retenciones y empresa
> emisora (datos de la contadora). Trampas: el clasificador bloquea `git push`/`ls-remote` (lo corre el usuario con `!`);
> el usuario `orbita` no crea bases (`sudo -n -u postgres createdb -O orbita …` para ensayos).
>
> 🧩 **1-oct-2026 (tarde) · SEGUNDA TANDA DE JD&D — commiteada el 1-oct.** (1) **AXA sin prefactura:** su única aprobación es
> «Aprobar cobro»; `cobro-orden.service.js` (`sincronizarArlAxa`) pone el estado ARL en APROBADO al aprobar y en PENDIENTE al
> retirar o anular el visto bueno, con línea en `historial_estado_arl` (origen MANUAL). Bolívar y Colmena no cambian. ⚠️ El
> backend corría con `npm start` (sin watch) durante la prueba del usuario: hay que reiniciarlo para que tome este cambio.
> (2) **Revisar formatos:** la lista de documentos queda fija y solo `.vista-formatos__campos` hace scroll. (3) **Columna Cobro**
> = visto bueno: el botón dice APROBADO/PENDIENTE (ya no FACTURADA/NO FACTURADA ni la línea «Aprobado/Por aprobar») y el radicado
> se lee «RADICADO ####»; el filtro pasó a «Cobro aprobado / pendiente». (4) Facturación: pestaña **«Pendientes»** (antes
> Borradores). (5) **Ninguna fila de tabla abre nada al pulsarla**: en Terceros, Empresas, Cartera (2), Pagos (2), Compras,
> Comprobantes, Inicio y Facturación (3) se abre solo con su botón Ver/Revisar (columna de ojo nueva donde no había); se
> retiraron las clases que solo ponían `cursor: pointer`. (6) **Modal de Cobro** rediseñado: `modal--xl`, dos columnas
> (`.cobro__layout`: valor, gastos y facturación a la izquierda; prefactura y aprobación a la derecha), cada sección en panel
> propio y la comparación con la prefactura con la tabla estándar (`table-wrap` + `table`, total en `tfoot`). En AXA avisa que
> el visto bueno es la aprobación ante la ARL. Backend reiniciado con el cambio de AXA. (7) **Modal del documento electrónico**
> (Facturación): `modal--xl`, **barra de pasos arriba** como la de Siigo (`pasosDe()`: Borrador → Enviada a la DIAN → Validada
> (roja si RECHAZADO) → Enviada al cliente → Contabilizada (roja si CONTABILIZACION_PENDIENTE), con fecha de cada evento) y un
> aviso de estado (`avisoDe()`); dos columnas (documento | reenvío, contabilización, historial vertical) y el asiento a todo el
> ancho debajo. (8) **Global:** `.modal__body > * { flex-shrink: 0 }` — una `.table-wrap` directa en el cuerpo de un modal se
> aplastaba a ~90 px con scroll propio (la tabla de ítems de la factura); ahora hace scroll el cuerpo. (9) Ajustes al modal
> del documento: columna derecha = reenvío → **historial en acordeón cerrado** (`<details class="fac-acordeon">`) →
> contabilización al final; **copiar CUFE/CUDE** con un ícono (`copiarCufe`, portapapeles); **«Ver factura/nota»** abre el PDF
> en un visor encima (`verPdf()`: el mismo `archivoFactura(id,'pdf')` como blob → object URL; se revoca al cerrar).
>
> 🔍 **1-oct-2026 · AUDITORÍA DE DISEÑO (todo el sistema, 1366×768 y 390 px) — commiteada el 1-oct.** Revisión con un script
> (celdas rotas, desbordes, botones sin nombre) + capturas de las 15 pantallas internas, 3 públicas y 8 modales.
> Corregido: (1) **Profesionales**: `<td class="registros">` tenía `display:flex` y sacaba la celda del modelo de tabla → el flex va
> en un `div` interior (regla: NUNCA `display` en un `td`/`th`). (2) **Órdenes** a 1366: razón social en 4-5 líneas y tabla 24 px
> más ancha que su caja → encabezado «Estado ARL/Plataforma» en dos líneas (`th--wrap`), `min-width` 210 px en la razón social y
> relleno lateral 0.5rem; cabe exacta (1005/1005). (3) Global: `.btn` no parte su texto; `.table td.mono` no se parte (teléfonos,
> códigos OS, montos; `mono--wrap` para excepciones). (4) **`tfoot`** global (antes solo en Cuentas de cobro): los totales de
> Cartera/Pagos/Comprobantes/Facturación salían con relleno de 1 px y descuadrados. (5) **Pesos** con `core/dinero.ts`: entero sin
> decimales, con centavos siempre 2 («$ 2.103.701,9» → «,90») en Cartera, Pagos, Compras, Facturación y Periodos.
> (6) **Terceros**: el selector de roles heredaba `width:100%` y partía la cabecera en 3 filas. (7) **Menú de Finanzas** no cabía a
> 768 px de alto: pistas en una línea con «…» y menú compacto en `max-height: 820px`. (8) **Nueva orden manual**: rejilla sin
> espacio entre filas. (9) **Registrar compra**: valor e IVA de los ítems aplastados (`width` → `min-width`). (10) Portal de
> soportes y cuenta de cobro con enlace inválido: «Gestión SST ·»/«Empresa: —» y tarjeta vacía. (11) Cartera: mínimo de 240 px al
> cliente. **Recomendado, no hecho:** en celular (≤820 px) el menú queda como franja de 76 px (de diseño, T0-14) y le quita ~20 %
> del ancho; el contador de la campanita va a 10 px.
>
> 🛠️ **1-oct-2026 · CINCO ARREGLOS PEDIDOS POR JD&D — commiteados el 1-oct, probados en el navegador contra `jdd_dev`.**
> (1) **NIT de AXA manual:** la orden de AXA no trae el NIT del cliente y la IA tomaba el de JD&D (901203812, el del bloque
> «Señores»). `runExtraction` lo deja vacío para AXA (`esAxa()` nuevo en `utils/bolivar.js` y `core/bolivar.ts`), la vista
> previa lo pide como obligatorio y `materializarOrden` rechaza confirmar una OS de AXA sin NIT. ⚠️ **En producción las órdenes
> de AXA ya cargadas pueden tener el NIT de JD&D y estar enlazadas a una misma ficha de empresa** (el maestro se resuelve por
> NIT): revisar y corregir con el cliente. (2) **AXA con `(número de orden)`** tras la razón social, como Bolívar:
> `etiquetaEmpresa(…, numeroOrden)` quita los espacios del guion ("71-0001146755"); el buscador también lo encuentra sin espacios.
> (3) Columna **«Estado ARL/Plataforma»**. (4) **Botón de Cobro** con borde, sin fondo y con ícono de factura (`.cobro-btn` en
> `validation-cobro.scss`; ya no usa `.pill`). (5) **N.º de radicado (solo Bolívar)** bajo el botón de Cobro («+ Radicado» /
> «Rad. …»), modal pequeño, `PATCH /orders/:id/radicado` (admin, administrativo, contador), columnas `numero_radicado(_en/_por)`
> — migración **`2026-10-01-numero-radicado.sql` aplicada en `jdd_dev`, NO en producción**; se busca desde el buscador. Se eligió
> bajo el botón y no como columna: solo lo usa Bolívar y la tabla ya no cabe a 1366 px. De paso: el pie de Importar ya nombra el
> campo que falta. Datos de prueba que quedaron en `jdd_dev`: AXA `71-0002200301` (SIN PROGRAMAR) y radicado `2026-555123` en
> OS-2026-0002. Trampa nueva: escribir `\b` desde un heredoc de Python lo convierte en retroceso (0x08); revisar con `od -c`.
>
> 🧪 **1-oct-2026 · PRUEBA DE PUNTA A PUNTA COMPLETA (navegador, `jdd_dev` + sandbox).** Lote `demo-bolivar-sipab.xlsx`:
> importar → asignar (agenda) → soportes (1 por el portal, 4 con `subir-soportes-ejemplo.mjs`) → aceptar → prefactura 170601
> (cuadra $2.956.386) → cobro aprobado (5 cuadran, 1380903 con gastos) → factura **SETP990022106 VALIDADA** ($2.363.710;
> RF-HON 11 % −$260.008,1; neto $2.103.701,9) → **FV-2** contabilizado y cuadrado ($2.389.710,81) → Cartera «cuadra con la
> contabilidad» → las 6 órdenes FACTURADAS. PDF/XML y «unir soportes» (3 págs.) responden 200.
> **Arreglado** (`sst_ws/src/services/dedup.service.js`, commiteado el 1-oct): un SIPAB que ya dejó ALGUNA orden quedaba apartado entero
> por la huella del archivo (la regla «todas las filas» del Excel nunca corría) → ahora el Excel se compara fila a fila primero.
> **Hallazgos pendientes:** (1) «Procesar de todos modos» no fuerza: `POST /imports` repite el chequeo y devuelve 409.
> (2) El pie de Importar dice «falta vencimiento y horas» cuando falta la **modalidad**. (3) Bolívar sin regla de formatos para
> *servicio especializado* y *otros* (se envía el juego base). (4) Factura sale **de contado** con vencimiento el mismo día →
> la cartera la marca vencida al día siguiente: configurar el plazo de Bolívar en Terceros. (5) PDF del proveedor sin retención,
> neto ni nº de prefactura (plantilla pendiente). (6) Para la contadora: ¿retención 11 % también sobre gastos reembolsables?;
> la autorretención 1,1 % va a 13551816 «…industria y comercio» (cuenta «por confirmar»). (7) Totales con un decimal
> («$2.103.701,9») y el código de producto «2» sin etiqueta en el borrador. (8) 10 borradores PENDIENTE_REVISION huérfanos
> de importaciones anteriores (no se ven en ninguna pantalla).
>
> 👥 **5-oct-2026 · TRES PETICIONES DE JD&D — construidas en `fase-c-informes`, SIN COMMITEAR y SIN DESPLEGAR.**
> Migraciones `2026-10-05-especialidades.sql` y `2026-10-05-coasesores.sql`: **aplicadas solo en `jdd_dev`**.
> 1. **Varios asesores en la misma orden, mismas fechas y horarios** (audio de JD&D, `audioPeticion.ogg` en la raíz).
>    Tabla `sst.orden_coasesores` (orden, profesional, horas, valor hora congelado). `profesional_asignado_id` sigue
>    siendo el **principal** (enlace de soportes, encuesta, firma, viáticos); sus horas = las de la orden − las de los
>    adicionales. En el modal de asignación: «La orden la ejecutan varios asesores» → asesor + horas. **Cada asesor
>    recibe su correo** con formatos e invitación y sus horas; `vw_horas_ejecutadas` / `vw_horas_por_cobrar` dan una
>    fila por (orden, profesional), así que **cada uno cobra lo suyo en su cuenta de cobro**. `POST /orders/:id/assign`
>    acepta `coasesores: [{profesional_id, horas}]` (lista = reemplaza; omitida = conserva). Verificación:
>    `node --import tsx scripts/verificar-coasesores.mjs` (ROLLBACK, 9 OK) + prueba real contra `:4010` con correo en
>    consola. **No visto en el navegador.** Decisiones mías a confirmar con JD&D: los soportes los sube solo el
>    principal; los formatos de los dos salen iguales (a nombre del principal o del suplente); el cruce de agenda del
>    asesor adicional NO se comprueba (la rejilla pinta la del principal).
> 2. **Catálogo de especialidades** (`sst.especialidades`, `GET/POST/PUT/DELETE /especialidades`, admin): botón
>    «Especialidades» en Profesionales; la ficha elige de la lista. La ficha guarda el NOMBRE: renombrar se propaga,
>    eliminar no le quita la especialidad a nadie. Nace con las seis de la lista fija + las que ya tenían las fichas.
> 3. **NIT opcional en AXA**: ya no bloquea la carga (`drafts.routes.js`) ni se pinta en rojo con 0 % en Importar;
>    sin NIT la empresa se resuelve por nombre.
>
> 🧾 **1-oct-2026 · ALTA DE JD&D EN EL PROVEEDOR DE FACTURACIÓN (en curso).** Decidido: **paquetes individuales**,
> comprando ahora **solo facturación 1.600 ($220.000, trae certificado)**; nómina 24 cuando el módulo vaya a
> producción y RADIAN en la Fase C (tramo pendiente de volumen y de cómo cuenta el consumo). Documentos para
> `activacion@factus.com.co`: RUT ✅ y cámara de comercio ✅ (expedida 26-sep, vale hasta ~26-oct) en
> `1-cliente-jdd/contabilidad-siigo/empresa/`; cédula del representante ✅ (`1-cliente-jdd/2. CEDULA JOSE LUIS GUACAS.pdf`);
> **logo ✅ (5-oct): es el de JD&D, `public/logoJDD-Consultores.png`, no el de ORBITA** — es el que el proveedor pinta
> en el PDF de la factura. Los cuatro documentos y los dos mensajes (compra y activación) están reunidos en
> `3-entregables-y-respaldos/alta-proveedor-facturacion/` (`0-LEEME-mensajes.md`); **solo falta el comprobante de
> compra**, que sale al pagar el paquete. **5-oct, respuesta del proveedor al mensaje de compra:** el paquete de 1.600
> cubre facturas, notas crédito, documentos soporte y notas de ajuste, con certificado **a nombre de JD&D**; nómina y
> RADIAN se activan aparte cuando se quiera (tablas iguales a las de `docs/6-comercial-y-cliente/factus-precios-paquetes.md`).
> **Abierto:** no confirmaron la cifra de $220.000 ni dieron datos de pago, y preguntan si la activación es «alquiler a
> otras empresas» o «software propio». **5-oct (tarde): cambia el orden.** El proveedor creará a EscalApp como ALIADO
> y habilitará un **panel de aliados** desde el que se activa cada cliente y se carga su documentación. Antes pide, en
> PDF y al correo de activación, el contrato de alianza y el acuerdo de confidencialidad firmados y el RUT del aliado:
> están en `3-entregables-y-respaldos/alta-proveedor-facturacion/aliado-escalapp/` (paso 0 del LEEME).
> **5-oct 16:56: solicitud de activación de JD&D ENVIADA desde el panel de aliados — radicado `RAD-218`, estado «En
> revisión»**, paquete F-03 de 1.600 documentos por **$220.000** (precio confirmado en el panel), API v2. Falta: que
> el proveedor la revise, el pago/comprobante, las credenciales de producción y la documentación del certificado. Antes de pagar, confirmar el precio de 1.600 y que
> nómina/RADIAN se compran aparte. Al comprar corren **8 días** para la documentación del certificado.
> **6-oct: `RAD-218` pasó a «Activada».** Sigue faltando: comprobante de pago, credenciales de producción,
> documentación del certificado, resolución de numeración (vence 11-oct) y encender las banderas (tercer lote).
> **6-oct (más tarde):** pago aprobado, credenciales de producción recibidas y certificado activo con el paquete.
> Solo falta la resolución nueva y asociarla en la DIAN. La contadora respondió parte de la lista (PUC de Siigo en
> `1-cliente-jdd/`, provisiones, autorretención 1,1 %, ReteICA 5 ‰ Bolívar / 6 ‰ el resto, seguridad social):
> detalle en el bloque del 6-oct del §0 de `docs/3-planes/plan-facturacion-contabilidad.md`.
> **Resolución nueva recibida (6-oct): FE 1001-1500, 24 meses, n.º 18764116756455** (mismo prefijo que Siigo, solo
> 500 números, dirección distinta a la del RUT: ver el plan). La otra que mandaron es la de documento soporte (DS).
> **PUC real importado en `jdd_dev` (solo activas): 773 cuentas, 430 de movimiento.** Sin commitear:
> Producción sigue sin PUC.
> **`jdd_dev` EN BLANCO desde el 6-oct (noche), a pedido del usuario, para probar Finanzas de punta a punta:** 40
> tablas de movimiento vaciadas (órdenes, borradores, soportes, cuentas de cobro, prefacturas, documentos
> electrónicos, comprobantes, cartera, compras, activos) y consecutivos en 0. Se conservó la configuración:
> usuarios, 3 profesionales, 22 empresas, 7 terceros, PUC de 773 cuentas, 18 reglas, productos, tarifas,
> retenciones, numeración del ambiente de pruebas y catálogos. **Vacíos y por llenar al probar:** empresa emisora,
> UVT, tipos de viático. Respaldo previo en el VPS de desarrollo:
> `~/respaldos/jdd_dev-antes-de-limpiar-20261007-0128.dump`. Guion de la prueba: `2-pruebas/LEEME.md`.
> **7-oct-2026 · tres cambios pedidos por el usuario, SIN COMMITEAR** (`fase-c-informes`, los dos repos):
> (1) `/sistemas`: se retiró «Recordar mi elección» (`SistemaService.elegir(id)` ya no recuerda y limpia lo guardado)
> y las tarjetas son botones con barra «Entrar a…». (2) `/importar`: toda la zona de carga es el botón (`<label
> class="dropzone">`), admite arrastrar y soltar (`sumarALaTanda`) y se encoge a una franja al elegir archivos.
> (3) **Asignación con varios asesores, cada uno con SU horario** (reemplaza al interruptor del 5-oct): se marcan las
> horas de uno, se guardan con el botón de su fila (`guardarProgreso`, señal `equipo`) y se elige al siguiente; el
> chip de cada uno sale en «Visita de esta orden». Backend: `sst.franjas_visita.profesional_id` (NULL = principal;
> migración `2026-10-07-franjas-por-profesional.sql`, **aplicada solo en `jdd_dev`**), un juego de formatos por asesor
> con sus franjas (`generateOrderDocuments`, archivos con el nombre del asesor delante), correo e `.ics` con su
> horario. El primero que se guarda es el PRINCIPAL (enlace de soportes, encuesta, viáticos). Con suplente, todos los
> juegos van a nombre del registrado. Verificación: `node --import tsx scripts/verificar-franjas-por-asesor.mjs`
> (12 OK) y `npx ngc -p tsconfig.app.json --noEmit` limpio. **No visto en el navegador ni probado el envío real.**
> **7-oct-2026 (2.ª tanda) · once cambios más pedidos por el usuario, SIN COMMITEAR.** Órdenes: iconos de personas
> en las franjas compartidas (`BloqueAgenda.personas`); **cada asesor sube SUS soportes** por su propio enlace
> (`enlaces_publicos.profesional_id/rechazados/entregado_en`, `archivos_soporte.profesional_id`, migración
> `2026-10-07-soportes-por-asesor.sql` **solo en `jdd_dev`**): la orden pasa a EJECUTADA cuando no falta ninguno
> (`asesoresSinEntregar`) y el rechazo se marca por asesor (`devueltos: [{categoria, profesional_id}]`); estado ARL
> como botón que explica cómo cambia; modal de prefactura con check angosto y **solo órdenes FINALIZADAS marcables**;
> modal de cobro con chip de facturación en la cabecera y «Resumen del cobro» a la derecha; visor de formatos con
> «Abrir en otra pestaña»/«Descargar» y aviso si el navegador no pinta PDF (`pdfEnPagina`; causa del reporte del
> cliente SIN confirmar, no se vio el video). Importar: el aviso de duplicadas se cierra solo (barra de 15 s) o con X.
> Empresas: sin Eliminar ni Fusionar; **activar/desactivar pregunta siempre** (también en centros de costo, productos,
> tarifas, retenciones, numeración, profesionales, usuarios, formatos y terceros). Configuración: el documento del
> usuario se puede corregir (`PUT /auth/usuarios/:id` acepta `documento`) y «Preferencias del Sistema» con separación.
> **`/informes` ahora es «Estadísticas»** (`pages/reports/estadisticas/`, `GET /reports/estadisticas`): filtro Hoy ·
> 7 días · Este mes · Rango, cifras, tendencia y cinco gráficas en SVG/HTML propios (sin librería), Excel y PDF; las
> tablas de siempre quedan debajo como «Tablas de detalle». Verificado: `ngc --noEmit` limpio,
> `verificar-franjas-por-asesor.mjs` 17 OK; vistos en el navegador `/informes`, `/importar` y `/sistemas`. **Sin ver en
> pantalla:** asignación con iconos, portal de soportes por asesor y rechazo, modales de cobro y prefactura.
> ⏸️ **CIERRE DE SESIÓN 7-oct-2026 · leer primero.** Todo lo del 7-oct (tres tandas, puntos 1-23, bloques de abajo) está
> **SIN COMMITEAR** en `fase-c-informes` de los dos repos; lo del 6-oct sí está commiteado en local, sin push. Las banderas
> `emisionDian` y `PROVEEDOR_VISIBLE` quedaron en `true` SOLO para probar contra el sandbox: al commitear, dejarlas fuera
> (`git add -p` o revertirlas) y encenderlas en un commit propio el día del tercer lote. Migraciones nuevas aplicadas solo en
> `jdd_dev`: `2026-10-07-franjas-por-profesional` y `2026-10-07-soportes-por-asesor` (ya en el runbook del tercer lote).
> Pendiente: el usuario prueba Finanzas con la guía (enlace en la memoria `pruebas-locales-finanzas`), un envío real de
> factura para ver el logo, decidir si se despliega la parte 1 del tercer lote, y asociar el prefijo FE en la DIAN cuando
> aparezca en el portal de producción.
> ✍️ **16-oct-2026 · FIRMA DIGITAL DE LOS PROFESIONALES — ✅ DESPLEGADA Y CARGADA EN PRODUCCIÓN el 16-oct (~11:30 hora
> Colombia)**: `master e8549db` / `main 9ee6ee8`, respaldo `~/respaldos/orbita-antes-firmas-16oct-20261016-1127.dump`,
> migración aplicada, health/login 200. Revertir el código: `git reset --hard 14dd815` / `1b9fbac`, build y restart
> (las columnas no estorban).
> Pedido de JD&D: cada asesor con su firma en el sistema y **estampada en los formatos**. En Profesionales → Editar
> (o Nuevo) hay una sección **«Firma digital»** (vista previa, «Subir/Cambiar firma», «Quitar»; se aplica al pulsar
> Guardar, Cancelar lo deshace) y la tabla marca «✓ Firma digital». Backend: columnas
> `profesionales.firma_url/firma_mime/firma_actualizada_en` (migración aditiva `2026-10-16-firma-profesional.sql`),
> `GET/PUT/DELETE /professionals/:id/firma` (PUT/DELETE solo admin; PNG/JPG ≤ 4 MB, campo `firma`).
> **Al subirla se limpia** (`services/firma.service.js`, con `@napi-rs/canvas`): el blanco pasa a transparente y se
> recorta el margen. Sin eso la firma salía diminuta, «flotando», y su fondo tapaba las rayas del formato.
> **Dónde se estampa** (`utils/firma-pdf.js`; cada formato declara `firma: [[pág, x, y, ancho, alto]]` en
> `formatos-arl.service.js`, medido con `inspeccionar-formato.mjs --png`): AT-031 «FIRMA ARL» · asistencia AXA, 1.ª
> raya «FIRMA EXPOSITOR(ES)» · ficha de gestión AXA, recuadro de la pág. 3 · PSP-F-007 y SPM-F 38 de Colmena, raya
> «FIRMA» · PSP-F-006 V3, raya «FIRMA» del pie (queda pequeña: hay poco alto) · plantilla genérica. **No llevan**:
> AT-028 y la evaluación de Colmena (las firman los asistentes) ni los Word/Excel. Firma quien figura en los formatos
> (`profesional_formatos_id` si hay suplente); con coasesores, cada juego lleva la de su asesor.
> Trampas: el AT-031 y la ficha de AXA traen un **campo PDFSignature** en ese sitio; en la ficha su recuadro se
> pinta encima y tapaba la imagen → se quita el campo y, solo en la ficha, se redibuja el recuadro gris
> (`recuadro: true`). Puppeteer `uploadFile` con una ruta con `..` da `ERR_ACCESS_DENIED`: usar ruta absoluta.
> **Probado en `jdd_dev`** (migración aplicada): API en :4010 (`2-pruebas/firmas-16-oct/probar-api.mjs`),
> generación real con ROLLBACK para las tres ARL (`probar-generacion.mjs`), revisión visual de cada formato
> (`probar-firmas.mjs`) y pantalla (`2-pruebas/herramientas-capturas/revision-firma-16-oct.mjs`, todo OK).
> **Las tres firmas enviadas** (Estefany, José, Dany; sin apellidos) están en
> `1-cliente-jdd/firmas-profesionales-2026-10-16/`; se ligan con `scripts/cargar-firmas-16-oct.mjs` (sin
> `--confirmar` es ensayo; con varios candidatos no carga). Despliegue: `docs/4-despliegue/despliegue-firmas-16-oct.sh`.
> **Cargadas en producción** (asignación confirmada por el usuario): Estefany → DIMELSA ESTEFANY CANCHALA, José → JOSE
> LUIS GUACAS ZAMBRANO (no Juan José Jurado), Dany → DANNY ALEXANDER ROSERO NARVAEZ (no Daniela Paz ni Daniel Getial).
> Verificado en producción con ROLLBACK y `guardar: false` (nada guardado): AT-031, asistencia AXA y PSP-F-007/006 de
> Colmena salen con la firma de cada uno. Trampa: en el script de despliegue `git log | grep -q` con `pipefail` falla
> aunque haya coincidencia (SIGPIPE); se compara la salida en una variable.
>
> ▶️ **TRASPASO DEL 9-OCT-2026 (el desarrollador principal sale de viaje el fin de semana; retoma su compañero).**
> **Qué hay en producción (9-oct, ~18:03 hora Colombia):** `master 14dd815` / `main 4cc8bbf` = el lote «parametrización
> 9-oct» (bloque 🧾 de abajo, con los datos de JD&D cargados) **más las dos opciones del borrador de factura**,
> desplegadas con `bash docs/4-despliegue/despliegue-borrador-9-oct.sh` (respaldo
> `~/respaldos/orbita-antes-borrador-9oct-20261009-1802.dump`; health y login 200). Revertir solo esto último:
> `git reset --hard 69c3f50` (backend) / `24b15f4` (frontend), build y restart; sin migración.
> **🎉 La contadora (Mireya) YA EMITIÓ LAS PRIMERAS FACTURAS REALES el 9-oct por la tarde:** FE-1001 (prueba de $108,
> anulada con la nota crédito NC-90), FE-1002, FE-1003 y FE-1004, todas VALIDADAS por la DIAN y contabilizadas.
> Revisados sus asientos (solo lectura): cuadran, la autorretención va una sola vez, la retefuente a 13551509, la NC
> reversa en 13551510 y la FE-1004 (AXA) tomó sola el 2 % de descuento y el 11 % de sus condiciones. **En producción
> todo lo emitido es real ante la DIAN.** El siguiente número es FE-1005.
> **Las dos opciones del borrador (ya desplegadas, sin probar por pantalla EN producción):** **«Corregir IVA y
> retenciones»** (el IVA de una línea sale de su producto: quitarlo = pasarla a un producto sin IVA; las retenciones,
> por casillas; `PATCH /facturacion/borradores/:id/impuestos`) y **«Ver factura»** antes de emitir (el PDF del
> borrador con marca de agua, sin número ni CUFE; `GET /facturacion/borradores/:id/vista-previa`). Verificaciones:
> `scripts/verificar-impuestos-borrador.mjs` y `2-pruebas/herramientas-capturas/revision-impuestos-borrador.mjs`.
> Ojo: cada guardado de un borrador vuelve a crear sus líneas (cambian los ids).
> **Qué está LISTO y SIN DESPLEGAR:**
> · **Nómina electrónica**, rama **`nomina-electronica`** (los dos repos, en GitHub desde el 9-oct). **EN PAUSA por
>    decisión del usuario: NO desplegar** hasta que el módulo esté completo. Su detalle está en el `HANDOFF.md` DE ESA
>    RAMA (bloques del 8-oct) y en el bloque 📩 de abajo. Decidido el 9-oct: valores en pesos sin centavos (hecho);
>    rango de nómina **NE desde 13** y nota de ajuste desde 1 con prefijo sugerido **NAN** (rangos SIN crear en el
>    proveedor: `scripts/factus-rango-crear-nomina.mjs`, requiere orden del usuario).
> **Pendiente de la contadora** (mensaje enviado el 9-oct): inactivar la autorretención duplicada 23657502; confirmar
> la cuenta de la retefuente 2,5 % de ventas (13551519); correos de facturación de los clientes (95 sin correo); datos
> de 4 asesores sin tercero (Ana Cristina Cuaspud, Johana Rosero, María Camila Tello, Lorena Ortega); para nómina: mes
> completo de vacaciones/licencia y aprendices, revisión de fórmulas, cuentas de contabilización, retiro y quincenal.
> **Reglas que no se rompen:** no desplegar ni tocar datos de producción sin orden explícita; respaldo antes de cada
> despliegue (los scripts lo hacen); ningún texto visible nombra al proveedor de facturación; responder al cliente en
> español; el PDF de la factura sigue el formato del software anterior; nunca `npm run migrate` ni `seed:demo`.
> **Lo que NO está en el repo** (credenciales, llaves, datos del cliente): ver el documento de traspaso que el
> desarrollador principal entrega aparte (`3-entregables-y-respaldos/traspaso-2026-10-09/`).
>
> 🧾 **9-oct-2026 (noche) · LOTE «PARAMETRIZACIÓN 9-OCT» — ✅ DESPLEGADO Y CARGADO en producción el 9-oct (~16:45 hora
> Colombia)**: `master 69c3f50` / `main 7341666`; respaldo `~/respaldos/orbita-antes-parametrizacion-9oct-20261009-1644.dump`
> (+ storage); health y login 200; tras la carga: 256 terceros, 36 retenciones, emisor, 18/22 asesores con tercero, 3
> condiciones; los 2 documentos que había, intactos; reporte en `~/carga-9oct/carga.json`. Revertir el código:
> `git reset --hard b3b15d1` / `d1242a8`, build y restart (la columna nueva no estorba); revertir los datos: restaurar
> ese respaldo (se pierde lo que se haya hecho después). Rama `carga-parametrizacion-9-oct` (los dos repos, sobre
> lo desplegado el 8-oct). Despliegue: `bash docs/4-despliegue/despliegue-parametrizacion-9-oct.sh` (respaldo, ensayo,
> migración `2026-10-09-retenciones-cuenta-devolucion`, código, humo y la CARGA de datos).
> **Código:**
> · **Cada retención se contabiliza en SU cuenta** (`retenciones.cuenta_id`; antes toda retefuente iba a 13551509, la
>   del 11 %) y la nota crédito la reversa en su **cuenta de devolución** (columna nueva `cuenta_devolucion_id`); sin
>   cuenta propia, la regla general como antes (`contabilizacion.service.js`).
> · **ReteIVA sobre el IVA**, no sobre el subtotal (`calculo.js`; salía ~5 veces mayor).
> · **Autorretención:** se calcula SIEMPRE en el asiento, una sola vez (un borrador con dos autorretenciones la
>   duplicaba). **Se sigue viendo en la pantalla del borrador** (la contadora lo quiere así) pero **NO sale en el PDF
>   de la factura** (`representacion.service.js`), que además lleva los totales **Subtotal → IVA → Total bruto
>   (subtotal + IVA) → retención → Total a pagar** (pedido de la contadora, «solo en la factura»; la pantalla no cambia).
> · **Retenciones en Parametrización:** editar (✎), eliminar (🗑: si se usó en algo emitido/contabilizado lo impide y
>   pide inactivarla; si está en borradores o condiciones, se quita de ahí y se recalcula el borrador), una sola
>   autorretención activa, **ReteICA en ‰** en el formulario (ella escribió 6 y quedó 60 ‰), mensajes claros, las
>   dos cuentas como texto en la tabla (antes una lista de ~430 cuentas por fila).
> · **Cargue de terceros:** el nombre de Siigo se lee «NOMBRES APELLIDOS» (antes al revés: ~150 personas invertidas),
>   se ignora el pie «Procesado en…», el repetido dice en qué fila está el primero, avisos de «sin dirección / sin
>   correo», la revisión muestra cómo partió cada nombre y, con el filtro, los errores van primero.
> **Datos (`scripts/cargar-parametrizacion-jdd.mjs <terceros.xlsx> [--confirmar]`, una transacción, NO pisa nada):**
> 33 retenciones de la tabla de impuestos de Siigo (ventas y compras, con cuenta y devolución), empresa emisora (RUT +
> dirección de la cámara), 250 terceros del Excel (6 nombres corregidos a mano), 18 asesores enlazados a su tercero
> (cruce revisado a mano), condiciones de Bolívar/AXA/Colmena (RF 11 % + autorretención, ReteICA 5/6 ‰, AXA 2 %),
> marcas de banco 11100501 y cartera 13050501 / 23352501 / 23359501 (producción no tenía ninguna: recibos, pagos y
> libros de cartera no tenían dónde mirar) y borra la ReteICA 13551801 que la contadora creó con 60 ‰ y pidió eliminar.
> **Probado:** `verificar-retenciones-9-oct.mjs` (todo OK en `jdd_dev` y en una copia de producción), ensayo completo
> en el servidor sobre `orbita_ensayo` (carga idempotente, los 2 documentos existentes intactos) y revisión por
> pantalla `2-pruebas/herramientas-capturas/revision-retenciones-9-oct.mjs` (todo OK). `verificar-borrador-factura`,
> `-relacion-facturar`, `-orden-particular`, `-nota-credito` y `-compras` fallan IGUAL con el código de producción
> (datos de prueba viejos y el visto bueno de cobro del 30-sep): no son de este lote; están por actualizar.
> **Queda para la contadora:** 2 autorretenciones activas (13551816 y 23657502; se usa la primera, conviene inactivar la
> segunda); retefuente 2,5 % de ventas apunta a 13551519 «Autorretención 1.1%» como en Siigo; 95 clientes sin correo
> de facturación (el Excel no lo trae); 4 asesores sin tercero (ANA CRISTINA CUASPUD no está en el Excel; JOHANA
> ROSERO, MARIA CAMILA TELLO y LORENA ORTEGA sin cruce seguro); tarifas de venta vacías (no bloquean: manda el valor
> aprobado de la orden); NIT del Excel = cliente por defecto (EPS, bancos, fondos quedan como clientes).
>
> 📩 **9-oct-2026 · RESPUESTAS DE LA CONTADORA (nómina).**
> 1. **Consecutivo (CONFIRMADO, segunda respuesta del 9-oct):** «La NE12 fue la última emitida, debemos empezar por
>    la 13» y «no se ha hecho ninguna nota de ajuste». Rangos: **NE desde 13** y nota de ajuste de nómina desde **1**
>    (prefijo sugerido **NAN**: **NA** ya es del documento soporte). En el servidor, primero sin `--confirmar`:
>    `node factus-rango-crear-nomina.mjs nomina NE 13` y `node factus-rango-crear-nomina.mjs ajuste NAN 1`.
>    **No se ha creado nada:** necesita la orden del usuario.
> 2. **Redondeo:** «Se redondea». Hecho en `sst_ws/src/modules/nomina/calculo.js` (rama `nomina-electronica`, SIN
>    commitear): cada concepto se liquida en **pesos enteros quitando los centavos** (`r0` = `Math.floor`), porque su
>    comprobante de abril muestra el auxilio de 27 días en 224.185 (exacto: 224.185,50; al peso más cercano daría
>    224.186). Con eso el comprobante de abril cuadra al peso en todo. `verificar-nomina.mjs` actualizado (neto esperado
>    2.770.437) y pasa 46/46; la simulación de las 20 pruebas arma bien. El documento sigue enviando `"…00"`.
> **9-oct (tarde) · MÁS DE LA CONTADORA (facturación y terceros).**
> · **«Agregar la autorretención» y «falta la retención en la fuente, que se pueda escoger»:** NO es código pendiente.
>   Todo está en producción desde el 8-oct: la factura manual muestra «Retenciones que aplican» (casillas) **solo si hay
>   retenciones creadas**, y la autorretención se contabiliza sola si existe una activa de tipo AUTORRETENCION. En
>   producción hay 0 retenciones (consultado el 8-oct) → hay que crearlas en Parametrización → Retenciones con el Excel
>   de retenciones que va a enviar.
> · **Orden de los totales:** «Subtotal – IVA – Retención en la fuente – Total bruto». Su factura FE-787 de Siigo
>   muestra Total bruto → Descuentos → Subtotal → Retefuente 11 % → Total a pagar. En ORBITA la factura manual muestra
>   Total bruto → (Descuento → Subtotal) → IVA y dice que las retenciones se calculan al crear el borrador. **Sin
>   cambiar:** falta decidir si «Total bruto» al final es el total a pagar.
> · **Excel de terceros** (`1-cliente-jdd/terceros.xlsx`, exportación de Siigo del 7-oct, 260 terceros: 157 cédulas y
>   103 NIT). Simulación del cargue contra `jdd_dev`: 250 nuevos, 6 ya existen, 5 errores (4 documentos repetidos en el
>   archivo —CHAMORRO PORTILLA SAS y tres FOSYGA— y la fila «Procesado en…»), 11 teléfonos inválidos; todas las ciudades
>   se reconocen. **Al Excel le falta el correo de facturación en TODAS las filas** (Siigo no lo exporta), 7 no traen
>   dirección y 3 no traen ciudad. **⚠️ BUG del cargue (en producción):** `partirNombre()` supone «APELLIDOS NOMBRES»,
>   pero en este archivo casi todas las personas vienen «NOMBRES APELLIDOS» (solo unas 5, p. ej. ACHICANOY ZAMBRANO
>   ANYELA YURANI, vienen al revés): si se carga así, la mayoría queda con nombres y apellidos invertidos.
> · **«En los profesionales faltan los datos»:** la ficha de profesional solo guarda nombre, correo y teléfono, así
>   que «Crear desde un profesional» deja vacíos la cédula, la dirección y el municipio. Si el profesional está en el
>   Excel, basta con cargar el Excel y luego escribir su cédula al crearlo desde el profesional (se enlaza al tercero
>   existente). Si no está (ANA CRISTINA CUASPUD, la de su captura, no está), esos datos hay que pedírselos.
>
> **Sigue pendiente de la contadora:** mes completo de vacaciones/licencia y aprendices (el API exige ≥ 1 día y sueldo
> mayor que 0); revisión de fórmulas (jornada 220/210 h, recargo dominical 75 % de la tabla frente a la Ley 2466, cifras de
> SMMLV/auxilio 2025-2026, tope del 40 % no salarial, incapacidad en el IBC); cuentas para la contabilización (no
> construida); liquidación por retiro y quincenal. De facturación: orden de los totales sin aclarar y la autorretención
> 1,1 % sin crear en producción (Parametrización → Retenciones; requiere orden del usuario).
>
> ▶️ **DÓNDE RETOMAR (8-oct-2026).** El usuario pidió **desplegar lo del 7-oct con el PDF propio de la factura**.
> **Hecho:** el PDF propio quedó **conectado** (backend `c6df1ae`): «Ver factura», la descarga, «Reenviar al cliente» y el
> paquete para la ARL usan `pdfDeDocumento()` de `representacion.service.js`; si no se puede armar (sin empresa emisora, o
> no es una factura validada) cae al PDF guardado del proveedor. Notas crédito y documentos soporte siguen con el del
> proveedor. La leyenda lateral ahora copia la del PDF del proveedor («generada con software propio autorizado por la
> DIAN»: JD&D opera en modo software propio), y los datos del emisor se parten en renglones (la dirección nueva se montaba
> sobre el logo y el QR). Comprobación: `node --import tsx scripts/verificar-pdf-propio.mjs <carpeta>` (ROLLBACK).
> `master` (`c6df1ae`) y `main` (`521664d`) fusionadas (ff) y **en GitHub**; build de producción del frontend OK en local.
> **✅ DESPLEGADO el 8-oct-2026 (~11:09 hora Colombia)** con `bash docs/4-despliegue/despliegue-peticiones-7-oct.sh`
> (autorizado por el usuario): respaldo `~/respaldos/orbita-antes-peticiones-7oct-20261008-1108.dump` +
> `storage-antes-peticiones-7oct-20261008-1108.tgz`; ensayo de `2026-10-07-codigo-postal` y `2026-10-07-radicados` con
> conteos idénticos; migraciones reales OK (1.122 municipios con código postal, 4 radicados migrados a `orden_radicados`);
> servidor en `master c6df1ae` / `main 521664d`, `jszip` instalado, build 27 s, `orbita-api` y `orbita-web` activos,
> `/api/health` y `/login` en 200, 238 órdenes antes y después; firma del representante copiada. **Sin probar por
> pantalla en producción.** Antes estaba en `4b314ca` / `e3dd38a` (para revertir: `git reset --hard` a esos, `npm ci`,
> build y restart; las migraciones solo añaden).
> **Ojo en producción:** no hay empresa emisora (0 filas) ni facturas validadas: el PDF propio no se verá hasta que la
> contadora llene Parametrización → Empresa emisora y se emita la FE-1001. **El correo automático de la emisión lo manda
> el proveedor con SU PDF y su logo** (`enviarCorreo: true`): para que el cliente vea el logo nuevo ahí hay que subirlo
> también en el panel del proveedor. Sin decidir: si ORBITA debe mandar además su correo con el PDF propio al validar.
> **Nómina (A5-01, sin construir; el usuario pidió solo documentarlo por ahora):** el proveedor habilitó el sandbox de
> nómina el 8-oct y respondió las tres dudas: **(1) se entra con las credenciales PROPIAS del NIT 901203812** (panel de
> aliados → Facturadores → el facturador → Credenciales), **no** con las genéricas del sandbox que hay en el `.env` local;
> **(2) en el sandbox los rangos de nómina y de nota de ajuste ya vienen creados** (en producción hay que crearlos);
> **(3) usando esas credenciales las pruebas quedan registradas para el NIT**. Falta que el usuario copie esas
> credenciales al entorno local (decidir si en variables aparte, p. ej. `FACTUS_NOMINA_*`, para no romper las pruebas de
> facturación contra el sandbox genérico). Piden mínimo 20 pruebas con datos distintos (salarios, colaboradores, prima,
> cesantías, vacaciones, licencia, horas extra y recargos, meses diferentes); al terminar se les avisa y habilitan la nota
> de ajuste. API: `POST /v2/payrolls`, `POST /v2/adjustment-payrolls` (solo documentan la de eliminación),
> `/v2/numbering-ranges/payrolls`; docs en `developers.factus.com.co/nomina/…`. No se ha enviado ninguna nómina.
> **✅ 8-oct (~14:35) · LAS 20 PRUEBAS DE NÓMINA VALIDADAS en el ambiente de pruebas con las credenciales propias del
> NIT:** `NEF1`…`NEF20`, 20 de 20 validadas y sin avisos (comprobado listando `/v2/payrolls`). Cuerpos y respuestas en
> `2-pruebas/nomina/sandbox-26100819*/`. **Siguiente paso: el usuario le avisa al proveedor** para que habilite la nota
> de ajuste (rango `NAN` ya creado en el sandbox). Tres hallazgos que la documentación no dice:
> (1) **el proveedor a veces responde 500 después de crear la nómina**: queda con número y CUNE pero sin validar,
> bloquea las siguientes con 409 «pendiente por enviar a la DIAN» y **no se deja eliminar**; se destraba **repitiendo el
> mismo envío con la misma `reference_code`** (devuelve la misma, ya validada) — el módulo tiene que reintentar así,
> nunca con otra referencia; (2) **`deductions.dedu` (fondo de solidaridad) es una LISTA**: una fila tipo 1 (0,5 %) y
> otra tipo 2 (el resto); (3) las horas extra se aceptan con la fecha `AAAA-MM-DD HH:MM:SS` (con espacio).
> Las credenciales de producción NO sirven en el ambiente de pruebas («Client authentication failed»): las de pruebas
> están en el panel de aliados, tarjeta «Sandbox», y quedaron en `sst_ws/.env` como `FACTUS_NOMINA_*`.
> **📩 8-oct (tarde) · TRES OBSERVACIONES DE LA CONTADORA** (sobre una factura manual que armó en producción para
> Transporte de Sandoná, borrador de $2.075.820,01, comparada con la FV-1-807 de su software anterior):
> 1. **Orden de los totales de la factura:** escribió «primero iría el subtotal - iva - Total bruto». **SIN ACLARAR** qué
>    quiere exactamente (¿Subtotal → IVA → Total bruto, siendo «total bruto» el subtotal + IVA?). Hoy ORBITA muestra
>    Total bruto → Subtotal → IVA → Total a pagar. **No se cambió nada**; el usuario le va a preguntar.
> 2. **«Falta la autorretención»:** su asiento trae 13551816 / 23657502 por $19.188,25 (1,1 % del subtotal). **No es un
>    fallo de código:** la contabilización ya la calcula sola en todas las ventas (`autorretencion()` en
>    `contabilizacion.service.js`) **si existe una retención activa de tipo AUTORRETENCION**, y en producción no hay
>    NINGUNA retención creada (consultado el 8-oct: 0 retenciones, 0 empresa emisora, 2 productos, reglas
>    FV_AUTORRET_DB/CR sí están). Se arregla creando en Parametrización → Retenciones la autorretención del 1,1 % (en
>    `jdd_dev`: código `AUTO-1.1`, «AUTORRETENCIÓN ESPECIAL», tipo AUTORRETENCION, 1,1 %, aplica a VENTA). **No se creó:**
>    es dato de producción y falta la orden del usuario.
> 3. **Comprobante de nómina de su software anterior** (abril de 2026, una empleada): sirve de modelo y de prueba.
>    **(a)** `liquidar()` da EXACTAMENTE lo mismo en sueldo (27 días), vacaciones (3 días), salud y pensión, y confirma
>    el auxilio de transporte de 2026 ($249.095, proporcional a los días laborados). Única diferencia: ellos muestran el
>    auxilio en $224.185 y ORBITA en $224.185,50 (**su software redondea a pesos; SIN decidir si ORBITA debe hacerlo y
>    cómo**). **(b)** El desprendible se rehízo con ESE formato (`desprendible.service.js`, backend `e999ccd`); muestra
>    con los mismos datos en `3-entregables-y-respaldos/propuesta-comprobante-nomina/`.
> También escribió **«NE-12 CONSECUTIVO DE NOMINA ELECTRONICA-DEPENDIENDO»**: el prefijo de nómina electrónica es **NE**;
> **falta saber si el 12 es el último emitido o el siguiente** (el comprobante de abril era el n.º 6) y el consecutivo de
> la nota de ajuste. Con eso se crean los rangos (`factus-rango-crear-nomina.mjs`).
>
> **⏸️ 8-oct (cierre) · NÓMINA EN PAUSA, POR DECISIÓN DEL USUARIO: NO DESPLEGAR hasta que el módulo esté completo.** Se
> retoma cuando responda la contadora (¿emitían nómina electrónica desde el software anterior, con qué prefijo y último
> número?; cómo se reporta un mes completo de vacaciones o licencia; revisión de las fórmulas; cuentas para la
> contabilización; retiro y quincenal). Sin ella no queda nada de peso por hacer: solo liquidar a todos los empleados de
> una vez (poco útil con uno solo), la guía para el cliente (mejor con el módulo desplegado) y los casos del API sin
> explorar (necesitan que el proveedor reactive la nómina en el ambiente de pruebas).
>
> **8-oct (~15:35) · NÓMINA: PARÁMETROS EDITABLES, CORREO DEL DESPRENDIBLE Y SCRIPT DE DESPLIEGUE.**
> · **Pestaña «Parámetros»** (Nómina): salario mínimo y auxilio de transporte por año en `sst.nomina_parametros`
>   (sembrados 2025 = 1.423.500 / 200.000 y 2026 = 1.750.905 / 249.095; **❓ confirmar con la contadora**). `liquidar()`
>   los recibe del servicio (`parametros.service.js`); los de `calculo.js` quedan solo como respaldo para scripts.
>   Cambiar un año no recalcula las nóminas guardadas. Sin el año cargado no se puede liquidar ese año.
> · **«Enviar al empleado»** en el detalle de una nómina VALIDADA: correo con el desprendible en PDF
>   (`enviarDesprendible`, `POST /nomina/liquidaciones/:id/enviar`). La ficha del empleado tiene ahora `correo`
>   (columna nueva `empleados.correo`); se puede escribir otro al enviar. Probado con el correo en modo consola.
> · La migración `2026-10-08-nomina.sql` creció (tabla de parámetros + columna correo): **sigue siendo UNA sola y no se
>   ha desplegado**. Script listo y sin ejecutar: `bash docs/4-despliegue/despliegue-nomina.sh` (respaldo, ensayo,
>   migración, pull, `npm ci`, build, reinicio y humo); antes hay que fusionar `nomina-electronica` en `master`/`main`
>   y hacer push. Revisión por pantalla: `revision-nomina-parametros.mjs`.
>
> **8-oct (~15:25) · NÓMINA: «OTROS PAGOS» Y «OTRAS DEDUCCIONES».** Dos secciones nuevas al liquidar: pagos (auxilio
> salarial o no, viáticos, bonificación no salarial, otro pago con descripción) y deducciones (libranza con descripción,
> retención en la fuente, embargo, cooperativa, anticipo, deuda con la empresa, pensión voluntaria, AFC, otra). Lo
> salarial entra a la base de cotización y lo no salarial no (**sin aplicar el tope del 40 % de la Ley 1393: ❓
> contadora**); el neto no puede quedar negativo. Tablas `OTROS_DEVENGADOS` / `OTRAS_DEDUCCIONES` en `calculo.js`; en el
> documento van a `boni/auxi/tra/otro` y a `libr/anti/otra` (listas) o `rete/emba/coop/deud/pevo/afco` (objeto: varias
> del mismo tipo se suman). **⚠️ El formato de estos conceptos sale de la documentación del proveedor y NO se probó en el
> ambiente de pruebas** (la doc ya falló en `dedu` y `terc`): la primera vez que se usen puede haber un rechazo de
> formato. Verificado en `verificar-nomina.mjs` y por pantalla (`revision-nomina-otros.mjs`).
>
> **8-oct (~15:20) · NÓMINA: EMISIÓN Y ANULACIÓN VERIFICADAS CON UN PROVEEDOR SIMULADO + DESPRENDIBLE EN PDF.**
> `node --import tsx scripts/verificar-nomina.mjs [carpeta]` recorre el módulo entero sin hablar con el proveedor
> (sustituye sus tres métodos por un guion): 500 y luego validada con la misma referencia, rechazo de la DIAN
> (queda RECHAZADO, se elimina en el proveedor, se corrige y se reemite con OTRA referencia), sin respuesta (queda
> ENVIANDO y se retoma), negativa 403 (vuelve a borrador), empleado al que le falta la dirección (no se llama al
> proveedor), anulación y volver a liquidar el mes. Todo pasa y borra sus datos. **Con esto no hace falta reactivar la
> nómina en el ambiente de pruebas para confiar en el flujo**; lo único que sigue sin verse es el clic real en la
> pantalla contra el proveedor. **Desprendible:** `nomina/desprendible.service.js`,
> `GET /nomina/liquidaciones/:id/desprendible`, botón «Desprendible en PDF» en el detalle; hoja carta con logo, datos del
> empleado, devengados, deducciones, neto, y CUNE + QR si está validada (marca «BORRADOR» o «ANULADA» si no).
>
> **8-oct (15:01) · EL PROVEEDOR HABILITÓ LA NÓMINA EN PRODUCCIÓN para el NIT 901203812.** Comprobado en solo lectura
> desde el servidor: `/v2/payrolls`, `/v2/adjustment-payrolls` y `/v2/numbering-ranges/payrolls` responden 200 y **no hay
> ningún rango de nómina**: hay que crearlos (documento **26** nómina, **27** nota de ajuste) con
> `scripts/factus-rango-crear-nomina.mjs <nomina|ajuste> PREFIJO INICIO` (simula; `--confirmar` crea). **El prefijo y el
> número de inicio los decide la contadora** (si ya emitían nómina electrónica desde el software anterior, se continúa
> ese consecutivo); no se creó nada. Sobre el mes completo de vacaciones/licencia y los aprendices, el proveedor remitió
> a la contadora («consulta con tu contador cómo debes realizar el reporte»): sigue sin resolver. En el ambiente de
> pruebas la creación de nóminas sigue apagada (no se ha pedido reactivarla).
>
> **🆕 8-oct (~15:15) · MÓDULO DE NÓMINA (A5-01) CONSTRUIDO — rama `nomina-electronica` de los DOS repos, commiteado en
> local, SIN push, SIN merge y SIN desplegar.** Pantalla **Finanzas → Nómina** (`/nomina`, vista `nomina` en la matriz de
> permisos: admin, contador y auditor). Dos pestañas:
> · **Empleados**: ficha laboral de un tercero persona natural (cargo, salario, integral, contrato, tipo de trabajador,
>   ingreso/retiro, medio de pago con banco y cuenta, seguridad social informativa). Crearla marca al tercero como
>   «Empleado». Avisa qué le falta en Terceros para emitirle (documento solo numérico, dirección, municipio…).
> · **Liquidaciones**: «Liquidar nómina» → empleado, mes, fecha de pago y novedades (horas extra y recargos,
>   vacaciones, licencias, incapacidad, comisiones, bonificación, días de prima y de cesantías); el desprendible se
>   liquida EN EL SERVIDOR mientras se escribe (`POST /nomina/liquidaciones/previa`). Se guarda en BORRADOR, se emite,
>   y una validada se **anula** con nota de ajuste (para corregir: anular y volver a liquidar el mes).
> Backend en `sst_ws/src/modules/nomina/` (`empleados.service.js`, `liquidaciones.service.js`, `nomina.routes.js`,
> `catalogos.js`, `calculo.js`); **migración `2026-10-08-nomina.sql`** (`sst.empleados`, `sst.nomina_liquidaciones`,
> permisos; aplicada solo en `jdd_dev`). La emisión reintenta con la misma referencia, deja ENVIANDO si no hay respuesta
> (se retoma con «Reintentar el envío») y, si la DIAN rechaza, elimina la nómina en el proveedor y queda RECHAZADO con el
> motivo. ORBITA valida lo que la DIAN no: mes futuro, fecha de ingreso/retiro y una sola nómina viva por empleado y mes.
> **Probado:** build de producción y recorrido por pantalla con `2-pruebas/herramientas-capturas/revision-nomina.mjs`
> (crear empleado, liquidar con novedades, guardar, abrir el detalle). **⚠️ SIN PROBAR: la emisión y la anulación desde
> la pantalla**, porque el proveedor tiene apagada la creación de nóminas en el ambiente de pruebas (403); el mensaje de
> ese rechazo sí se vio y devuelve la nómina a borrador. Hay que pedirle al proveedor que la reactive para probarlo.
> **Falta:** PDF/desprendible para el empleado, contabilización (B6-01), nómina quincenal, conceptos no salariales y
> deducciones opcionales (libranza, embargo…), liquidación final por retiro, meses completos de vacaciones/licencia y
> aprendices (el API exige ≥ 1 día y sueldo > 0), rangos de nómina en producción y validar las fórmulas con la contadora.
>
> **✅ 8-oct (~14:52) · NOTAS DE AJUSTE DE NÓMINA: 4 de 4 VALIDADAS** (`NAN1`…`NAN4`, eliminan NEF30, NEF29, NEF28 y
> NEF27; respuestas en `2-pruebas/nomina/notas-ajuste-261008/`). El proveedor confirmó por WhatsApp que **con 4 notas
> validadas el entorno queda habilitado y se puede pasar a producción**, que el 403 al crear nóminas era por haber
> pasado a la fase de notas (habilita un documento a la vez) y que **«es muy común que quede sin validar en sandbox; se
> resuelve enviando la misma petición»**. `POST /v2/adjustment-payrolls { payroll_number, reference_code }`; la nómina
> queda con `related_documents.adjustment_payroll`; una segunda nota sobre la misma nómina o sobre una que no existe
> responde 422. Solo existe la nota de ELIMINACIÓN: corregir = eliminar y volver a emitir. `emitirNotaAjusteNomina()` ya
> está en el adaptador. **Falta para producción:** que el usuario confirme con el proveedor que quedó habilitado, crear
> los rangos de nómina y de nota de ajuste en producción (prefijos por decidir con la contadora) y **construir el
> módulo** (hoy solo hay fórmulas, adaptador y scripts).
> **8-oct (~14:45) · EXPLORACIÓN DEL API** (`scripts/nomina-exploracion-sandbox.mjs`, 47 casos raros; resultados en
> `2-pruebas/nomina/exploracion-2610081942/resumen.json`). Solo llegaron a probarse de verdad los primeros 18: a mitad de
> la corrida **el proveedor dejó de permitir crear nóminas** (403 «La empresa no tiene habilitada la creación de este
> documento»; sin confirmar si es porque pasó el ambiente a la fase de nota de ajuste). Quedaron 30 nóminas validadas
> (NEF1…NEF30) y ninguna pendiente. **Lo aprendido:** `pay_period_half` es un ENTERO 1/2 (la doc dice texto) y la
> quincenal valida; **`days_worked` mínimo 1 y `suel.amount` mínimo 0,01** → un mes entero de vacaciones o de licencia, o
> un aprendiz que solo recibe apoyo de sostenimiento, NO se puede enviar con ceros (**sin resolver cómo se reporta**:
> preguntar al proveedor); el número de documento del trabajador debe ser numérico (la DIAN rechaza un pasaporte con
> letras, regla NIE045); **un rechazo de la DIAN deja la nómina creada y pendiente y bloquea las demás con 409: hay que
> eliminarla con `DELETE /v2/payrolls/reference/:reference_code`**; `deductions.terc` es lista; las horas solo aceptan
> `AAAA-MM-DD HH:MM:SS`. Validaron: periodo de un año anterior, periodo futuro, pago en otro mes, ingreso a mitad de mes,
> liquidación final con `retirement_date`, pensionado sin aporte a pensión, tiempo parcial y cédula de extranjería.
> **Sin probar (bloqueados):** alto riesgo, un solo apellido, tildes y ñ, incapacidades 2 y 3, pagos no salariales,
> viáticos y dotación, horas con fracción o sin fechas, porcentaje de recargo distinto al de la tabla, huelga, todas las
> deducciones opcionales, neto negativo, salario alto sin fondo de solidaridad, medios de pago, importes sin decimales,
> salario bajo el mínimo, dos nóminas del mismo trabajador en el mes y reenvío de una referencia ya validada.
> **8-oct (tarde) · PRIMER BLOQUE DE A5-01, rama `nomina-electronica` del backend, commiteado en local, sin push:**
> `src/modules/nomina/calculo.js` (liquidación mensual: sueldo por días, auxilio de transporte, 7 tipos de horas extra
> y recargos, vacaciones, licencias, incapacidad, comisiones, bonificación, prima, cesantías e intereses, salud,
> pensión y fondo de solidaridad; **las fórmulas y lo marcado con ❓ las valida la contadora**: SMMLV 2026 = 1.750.905,
> auxilio 249.095, jornada 220/210 h, recargo dominical al 75 % de la tabla DIAN), `cuerpoNomina()` /
> `emitirNominaElectronica()` / `listarRangosNomina()` en el adaptador, y el cliente del proveedor con **cuenta aparte
> para nómina** (`FACTUS_NOMINA_*`; sin ellas usa las `FACTUS_*`, que es lo correcto en producción).
> **Las 20 pruebas:** `node --import tsx scripts/nomina-pruebas-sandbox.mjs` simula (arma, revisa que cuadren y guarda
> los cuerpos en `2-pruebas/nomina/`); con `--enviar --solo=1` manda una y con `--enviar` las 20. Se niega a enviar fuera
> del ambiente de pruebas o sin las credenciales propias del NIT. **Falta de A5-01:** tablas (`sst.empleados`,
> `sst.nomina_liquidaciones`), pantalla, nota de ajuste, PDF, contabilización (B6-01) y el rango de nómina en producción.
>
> 🆕 **8-oct-2026 (tarde) · TRES PETICIONES NUEVAS — construidas en la rama `peticiones-8-oct` y DESPLEGADAS en producción el 8-oct (~14:09 hora Colombia)** con `docs/4-despliegue/despliegue-peticiones-8-oct.sh`: respaldo `~/respaldos/orbita-antes-peticiones-8oct-20261008-1408.dump` (+ storage), ensayo de la migración con conteos idénticos, servidor en `master b3b15d1` / `main 0d6d0fb`, servicios activos, health y login 200. Sin probar por pantalla en producción. Revertir: `git reset --hard c6df1ae` / `521664d`, build y restart (la columna nueva no estorba).
> 1. **Factura manual** (Facturación → «Nueva factura manual»): un borrador sin órdenes. Cliente (terceros con rol
>    cliente o ARL), líneas (producto, descripción, cantidad, valor unitario), forma y medio de pago, plazo, descuento
>    comercial, retenciones y observaciones. Al elegir el cliente se proponen sus condiciones de pagador; todo se puede
>    cambiar. Queda en «Pendientes» y sigue el camino de siempre. `crearBorradorManual` en `borrador.service.js`,
>    `POST /facturacion/borradores/manual`. El ReteICA no se ofrece (se practica al pagar). **Sin probar: emitirla
>    contra el sandbox y su asiento contable** (la contabilización une la orden con LEFT JOIN, no debería estorbar).
> 2. **Forma de pago editable** en el borrador de factura: selectores de forma y medio de pago y, a crédito, el plazo
>    en días (recalcula el vencimiento). `cambiarPagoBorrador`, `PATCH /facturacion/borradores/:id/pago`. Contado ignora
>    el plazo; crédito exige ≥ 1 día. `resolverPago()` reemplaza a `formaYMedioPago()`. Notas crédito y documentos soporte
>    no se tocaron (el DS sigue «a crédito a 30 días»).
> 3. **Terceros: «Acreedor» en vez de «ARL»** en las casillas de rol y en el filtro. Columna nueva
>    `terceros.es_acreedor` (**migración `2026-10-08-tercero-acreedor.sql`**, aplicada solo en `jdd_dev`). ⚠️ `es_arl`
>    **no se borró**: lo usan Facturación (producto exento), Cartera y las órdenes particulares; las ARL que existen lo
>    conservan (la ficha lo devuelve tal cual al guardar) y se ve como pastilla «ARL», pero ya no se puede marcar desde
>    la pantalla. El rol acreedor todavía no lo usa ningún otro módulo: es clasificación y filtro.
>
> Comprobado: `node --import tsx scripts/verificar-factura-manual.mjs` (ROLLBACK, todo bien), build de producción OK y
> revisión por pantalla con `2-pruebas/herramientas-capturas/revision-peticiones-8-oct.mjs` (crea una factura manual, la
> pasa a crédito y la elimina). **Para desplegar:** respaldo, la migración con `psql`, pull, build y reinicio (sin
> dependencias nuevas).
> ⚠️ La contraseña del proveedor en el `.env` local tiene un espacio al final: `dotenv` lo recorta, los scripts
> `factus-*.mjs` que leen el `.env` a mano no (dan «credenciales incorrectas»).
>
> ⏮️ **Cierre del 7-oct-2026 (noche) — el frente A (PDF) y el despliegue de C quedan superados por el bloque de arriba.** Todo lo de hoy está commiteado en la rama
> **`peticiones-reunion-7-oct`** de los dos repos (backend `5ac3cdc`, frontend: el commit de este HANDOFF),
> **sin push, sin merge y sin desplegar**. Tres frentes abiertos, en este orden:
>
> **A. PDF propio de la factura — MUESTRA aprobada en lo visual, SIN CONECTAR.** JD&D quiere **el mismo formato de
> su software contable anterior** (trae datos que el PDF del proveedor tecnológico no muestra). Una primera propuesta
> con diseño nuevo fue **rechazada**: no «mejorar» nada. Lo construido: `sst_ws/src/modules/facturacion/representacion.service.js`
> (`pdfFactura`, `valorEnLetras`), medidas tomadas de `1-cliente-jdd/FE 816.zip → 1.FE-816.pdf`, logo nuevo
> (`1-cliente-jdd/nuevoLogo.jpeg` → `assets/facturacion/logo-jdd.jpg`). A pedido del usuario **ocupa la hoja completa**
> (constante `EXTRA = 80`: el marco baja al margen inferior y la tabla gana ese alto). Las filas Descuentos/Subtotal/IVA
> salen solo cuando aplican. Muestras: `node scripts/muestra-factura-pdf.mjs <documentoId> <carpeta> [modelo|descuento|N]`
> («modelo» = datos de la FE 816, «descuento» = FE 756, N = N líneas de relleno); copias en
> `3-entregables-y-respaldos/propuesta-pdf-factura/` junto al original.
> **Falta:** (1) que el usuario diga «conéctalo»: entonces «Ver factura», la descarga, el correo al cliente y el paquete
> para la ARL deben usar este PDF en vez de `pdf_path` (decidir si se genera al validar y se guarda, o al vuelo);
> (2) **el texto vertical del borde derecho**: hoy dice «Software: ORBITA. Documento validado por la DIAN a través de
> proveedor tecnológico autorizado…» para no nombrar al proveedor; **sin verificar** si la DIAN exige nombre y NIT del
> proveedor tecnológico ahí — preguntarle a la contadora; (3) los datos del emisor, el régimen y la actividad económica
> salen de Parametrización (en `jdd_dev` no hay emisor: el script usa los de la factura modelo); (4) notas crédito y
> documentos soporte siguen con el PDF del proveedor: no se pidió cambiarlos.
>
> **B. Tareas del AUDIO de la reunión — identificadas, NADA construido.** El audio pide un **resumen gerencial**
> (facturado, cartera por pagador, mora, bancos, deuda con asesores), el **cruce órdenes ↔ facturación** con el motivo
> de lo pendiente y el **control de pagos dobles** contra el plano de pagos de la contadora. Reconstrucción minuto a
> minuto, tabla G1–G8 y cinco preguntas para el cliente en
> **`docs/1-requerimientos/reunion-contabilidad-7-oct-tareas.md`**. El usuario aún no dijo «constrúyelo».
>
> **C. Las siete correcciones escritas — construidas (bloque 🗒️ de abajo), falta el visto bueno para desplegar.**
> Abierto con el cliente: formato del paquete de Colmena, el correo «Caso aprobado» de AXA y si el paz y salvo sale
> firmado por el sistema. Sin probar con datos reales: el paquete de AXA; sin revisar en pantalla: el código postal
> en el formulario y la descripción editable del borrador.
>
> 🗒️ **7-oct-2026 (noche) · SIETE CORRECCIONES DE LA REUNIÓN DE CONTABILIDAD — construidas y commiteadas en la rama
> `peticiones-reunion-7-oct` de los DOS repos; SIN push, SIN merge y SIN desplegar (falta el visto bueno del usuario).**
> La transcripción de la reunión está en `1-cliente-jdd/reuniones/2026-10-07-reunion-contabilidad-transcripcion.txt`.
> 1. **Código postal automático** (terceros y empresa emisora): `municipios.codigo_postal` con los 1.122 municipios
>    (fuente 4-72, datos.gov.co `ixig-z8b5`); al elegir ciudad se propone y se guarda; editable.
>    Migración `2026-10-07-codigo-postal.sql`.
> 2. **Cargue de terceros por Excel** (Terceros → «Cargar desde Excel»): plantilla en blanco, previsualización
>    (NUEVO / YA EXISTE / ERROR) y cargue. Lee la plantilla de ORBITA y la exportación «Búsqueda de terceros» del
>    software contable tal como sale. No pisa los que ya existen. `terceros/importar.service.js`.
> 3. **Radicados con historial** (Órdenes, solo Bolívar): número + fecha + visto bueno, lista de anteriores
>    eliminables; en la tabla, el último número y su ✓. Tabla `sst.orden_radicados`, migración `2026-10-07-radicados.sql`,
>    `orders/radicados.service.js`. Se quitó el antiguo `PATCH /orders/:id/radicado`.
> 4. **Paquete para la ARL** (Facturación → ver una factura VALIDADA → «Paquete para la ARL»): se eligen las órdenes y
>    se descarga. **Bolívar** = `.zip` «FE n» con `1.FE-n.pdf`, `2.k.AT031-… SEC s.pdf` (soportes de cada orden unidos),
>    `3.ACTIVIDADES REALIZADAS.pdf` y `4.PAZ Y SALVO.pdf` (los dos últimos se generan con el membrete de JD&D, fecha de hoy).
>    **AXA** = un PDF «SOPORTES FE-n.pdf» con la orden original + soportes por orden. **Colmena**: sin formato definido,
>    la pantalla lo dice. `facturacion/paquete.service.js`, rutas `GET|POST /facturacion/documentos/:id/paquete`,
>    dependencia nueva **`jszip`** (→ `npm ci` al desplegar). ⚠️ `assets/paquete-arl/firma-representante.jpg` está en
>    `.gitignore`: **hay que copiarla a mano al servidor**; sin ella el paz y salvo sale sin firma y la pantalla avisa.
>    ⚠️ El modelo de AXA trae además el correo «Caso aprobado» de la ARL: no existe en ORBITA y no se incluye.
>    Probado en `jdd_dev` con dos facturas de Bolívar; **AXA sin probar con datos reales** (no hay factura de AXA en dev).
> 5. **Valor por defecto del cobro**: si la orden no trae precio ni hay tarifa, se propone **$71.457** (`VALOR_POR_DEFECTO`
>    en `orders/cobro-orden.service.js`), editable.
> 6. **Descripción editable en el borrador de la factura** (`PATCH /facturacion/borradores/:id/items/:itemId`).
> 7. **«Próximas a ejecutar»** (Órdenes): botón con contador y ventana con las visitas programadas de los próximos 7 días
>    y las atrasadas sin soportes, ordenadas por cercanía y con colores (atrasada, en curso o < 3 h, hoy, mañana, esta
>    semana). `orders/proximas.service.js`, `GET /orders/proximas`.
>
> **Revisión visual:** `2-pruebas/herramientas-capturas/revision-reunion-7-oct.mjs` (en `jdd_dev` no hay órdenes
> PROGRAMADAS: la lista de próximas se simula interceptando la petición). **Para desplegar:** respaldo, las dos
> migraciones con `psql`, `git pull`, `npm ci` (por `jszip`), build, reinicio y copiar la firma. Pendiente con el cliente:
> formato de Colmena, dónde cargar el correo de aprobación de AXA y si el paz y salvo puede salir firmado por el sistema.
>
> ✅ **7-oct-2026 (noche) · DOCUMENTO SOPORTE COMPLETO (A4-01, A4-02, A4-03), commiteado en local, sin push ni
> despliegue.** Encima de lo de abajo: asiento DS (D costo por PAGADOR de la orden, regla `DS_COSTO` por tercero;
> C 23352501) y cuenta por pagar al asesor que paga el egreso (`abrirCarteraDeFactura(..., 'CXP')`); «pagada» en
> `/precuentas`; DS manual y carga por Excel (`soporte-importar.service.js`, borradores todo o nada); nota de ajuste
> (`POST /v2/adjustment-notes/validate`, motivos 1-5; la de anulación deja el DS ANULADO y libera la cuenta de cobro;
> asiento NA espejo y baja de la CxP con `aplicarNotaCredito(..., 'NOTA_AJUSTE')`). Pruebas:
> `verificar-documento-soporte.mjs` (29/29, contabilidad con ROLLBACK) y `verificar-soporte-manual.mjs`. **Trampas:**
> un comprobante contabilizado NO se puede borrar (trigger): las pruebas de contabilidad van con ROLLBACK; el
> heredoc de bash falla con ciertos textos con comillas: escribir los scripts de edición con la herramienta de
> archivos; `ng serve` puede quedarse con tipos viejos (reiniciarlo; `TaskStop` deja vivo el node hijo en :4001).
> En producción faltan los rangos DS (sig. 1334) y NA en el proveedor, y las reglas de costo de los particulares.
> 🧾 **7-oct-2026 (tarde) · A4-01 DOCUMENTO SOPORTE: emisión + pantalla HECHAS (commiteado en local, sin push ni
> despliegue).** Pantalla nueva `/documentos-soporte` (Finanzas, vista `documentos_soporte` en la matriz de
> permisos): Por generar (cuentas de cobro ACEPTADAS sin DS, avisa si al asesor le falta tercero/dirección/
> municipio) · Pendientes · Emitidos (PDF, XML, historial). Backend `sst_ws/src/modules/facturacion/soporte.service.js`
> + `soporte.routes.js` (`/api/documentos-soporte`); adaptador `POST /v2/support-documents/validate`. Cuentas de
> cobro aceptadas muestran una píldora con el estado de su DS. Migración `2026-10-07-documento-soporte.sql`
> (solo en `jdd_dev`; **va antes del restart**: el detalle de facturas lee `precuenta_id`). Bandera
> `emisionDian` NUEVA en `documentos-soporte.ts` (en `false`; se enciende con las otras dos). **Trampas:** la DIAN
> rechaza el DS si el proveedor residente no va como NIT (31) aunque sea persona natural (la cédula + DV, se
> calcula si falta); `HttpError` usa `statusCode`, no `status` (el `FactusError` sí trae `status`). **Siguiente DS en
> producción = 1334** (confirmado; el rango DS aún NO está creado en el proveedor). Falta: contabilización del DS y su
> CxP. Prueba: `node --import tsx scripts/verificar-documento-soporte.mjs` (siembra y borra; `--conservar` para verlo).
> 🚀 **7-oct-2026 · TERCER LOTE (PARTE 1) DESPLEGADO EN PRODUCCIÓN** (`master 8ae0142`, `main 52ee7cc`): todo lo del
> 2 al 7-oct, con `emisionDian` y `PROVEEDOR_VISIBLE` en `false`. Detalle, respaldo y cómo revertir:
> **`docs/4-despliegue/despliegue-lote3.md`**. Guía para el cliente (14 cambios, HTML + PDF):
> `3-entregables-y-respaldos/entregas-cliente/2026-10-07-tercer-lote-de-cambios/` (capturas con
> `2-pruebas/herramientas-capturas/guia-lote3.mjs`). Lo de «SIN COMMITEAR» de los bloques del 7-oct de abajo
> ya está commiteado y desplegado. Siguiente: parte 2 (DIAN; el prefijo FE ya quedó asociado el 7-oct).
> **7-oct-2026 · visor de soportes en blanco (reporte de JD&D, OS-2026-0157, tres JPG) · SIN COMMITEAR.** Causa en
> producción SIN confirmar (no se pudo leer la base de producción; la compresión de JPG funciona en local). Arreglo
> defensivo en `validation.ts/html`: el tipo se decide por los primeros bytes del archivo (no por el `mime` que declaró el
> móvil), `<img (error)>` muestra aviso, barra «Abrir en otra pestaña / Descargar» siempre que hay archivo, y si
> `pdfViewerEnabled` es false el PDF ofrece abrirse aparte (mismo patrón que el visor de formatos). No se convierten las
> fotos a PDF: en un equipo sin visor de PDF quedaría PEOR. **Probado en local (7-oct)** con puppeteer
> (`2-pruebas/herramientas-capturas/prueba-visor-soportes.mjs`, capturas en `shots/visor-soportes/`): foto JPG real se
> ve, falso .jpg (HEIC) avisa, PDF en iframe, PDF con `pdfViewerEnabled=false` ofrece abrirlo. Soportes de prueba
> sembrados en la OS-2026-0001 de `jdd_dev` y borrados al terminar. Un JPG válido se veía también con el código viejo:
> el blanco de producción apunta a un archivo que el navegador no decodifica (confirmar con la consulta a producción).
> **7-oct-2026 (3.ª tanda, puntos 15-23) · SIN COMMITEAR.** Subidas intermitentes: `server.keepAliveTimeout` 65 s
> (`sst_ws/src/server.js`), latido TCP en el pool de la base y `reintentoInterceptor` (un reintento si la petición
> muere en menos de 1,5 s) — causa probable, NO confirmada. Correo de la factura con logo embebido
> (`sst_ws/assets/correo/logoFacturacion.png`, `correoHtml({ logoCid })`). Facturación: pestañas y filtro en una
> fila, botón de eventos con cuerpo, secciones por ARL con cabecera de color, motivo en píldora, acciones por fila
> (Ver · PDF · Enviar · Contabilización · Historial, señal `vista`) y modal «Ver» de una columna sin el aviso
> repetido. Compras: cuenta con `app-selector-busqueda`. **OJO: `emisionDian` y `PROVEEDOR_VISIBLE` están en `true`
> en el árbol de trabajo para probar; no commitearlas con lo demás.** Vistos en el navegador (7-oct): ventanas Contabilización,
> Enviar e Historial y el selector de Compras. Falta: probar un envío real (logo en el correo) y ajustar el paso 4.5
> de la guía de pruebas (quedó en la cuenta anterior de Claude; editarla a mano).
> **Tercer lote preparado (6-oct, noche):** todo commiteado en `fase-c-informes` de los dos repos (**local, sin
> push**; sin `ng build`: el equipo estaba sin memoria). Runbook: **`docs/4-despliegue/despliegue-lote3.md`**, en dos
> partes: 1) Fase C + peticiones del 5-oct, sin DIAN; 2) encender la DIAN. **Único bloqueo de la parte 2:** la
> resolución nueva aún no aparece en el portal de producción de la DIAN para asociar el prefijo `FE`; el modo de
> operación ya lo creó el proveedor («Software propio», Aceptado). No asociar ningún proveedor tecnológico a mano.
> **Q-21 resuelta:** dirección del emisor = la del RUT (`CR 26 N 19 07 O 103`). Resolución vence el 11-oct (R-01).
>
> 🎨 **30-sep/1-oct-2026 · FASE DE ESTILOS VISUALES Y ESTANDARIZACIÓN — commiteada el 1-oct (aprobada por el usuario).**
> **Para retomar:** (1) arrancar el front con `npx ng serve --port 4001` (el de la sesión anterior se reinició
> desde Claude Code y puede no seguir vivo); (2) la extensión Claude in Chrome ya conecta; (3) siguientes
> candidatos, en este orden: **rejilla de campos de formulario** estándar (en el detalle de la orden los campos
> cortos ocupan todo el ancho), revisar en vivo los modales de Facturación/Compras/Importar (necesitan datos),
> pestañas, estado vacío y KPI globales (ver «Orden sugerido» del inventario).
> Base segura: commits `cd351b4` (front) y `a76f213` (back); TODO lo visual de abajo está solo en el árbol
> de trabajo del front (`git checkout -- . && git clean -fd public/` lo deshace). Detalle técnico y tokens:
> **`docs/2-arquitectura/sistema-visual-inventario.md`**. Pedidos aplicados, en orden:
> 1. **Login + Recuperar/Restablecer + Selector de sistema** con la identidad de JD&D: tokens globales
>    (`--primary-color #000b4f`, `--primary-hover`, `--gradient-brand`, `--radius-card 16px`,
>    `--radius-control 8px`, inputs `#f9fafb/#e5e7eb` con anillo navy, `.chip`), clases `.brand-screen`,
>    `.btn--outline-light`, `.btn--lg`, `.card--interactive`, `.link-cta`. Logos para fondo oscuro nuevos:
>    `public/logo-orbita-claro.webp` y `logo-orbita-horizontal-claro.webp` (texto blanco, órbita a color).
> 2. **Menú lateral** (ítem activo sutil con indicador de 4 px; el logo se queda en ORBITA horizontal, decidido),
>    **KPI** como componente global `.kpi-card--{primary|info|warning|success|neutral}`.
> 3. **Tabla corporativa** global: cabecera navy `#000b4f`, cebra `#f4f7fc`, hover `#e0e7ff`, celda principal
>    (`.who__name`, `.td-id`) en navy 600, badges `--badge-*` vibrantes (SIN PROGRAMAR ámbar, PROGRAMADA sky,
>    EJECUTADA y FINALIZADA verde). Cuatro vistas dejaron de redefinir la tabla.
> 4. **Sin columna `#`** en ninguna tabla y **sin caja exterior** en las tablas con título (`:has()`).
> 5. **Cabecera de tabla variante B** (1-oct, elegida en vivo): `--table-head-bg #eef2fb`, texto `#000b4f`,
>    `--table-head-rule` 2 px navy, cebra `#fafbfe`. Reemplaza la cabecera navy sólida. **Hover**: `#f5f7fd`, solo
>    fondo (con `#eef2ff` se confundía con la cabecera; el usuario descartó el indicador navy a la izquierda).
> 6. **Paginador POR FUERA de la tabla** (1-oct): ya no es una fila más; la tarjeta que envuelve tabla +
>    `app-paginador` deja de ser caja (`:has()` en styles.scss) y el `.pager` perdió su borde superior.
> 7. **Modal estándar + botones** (1-oct): UN armazón global en styles.scss (`--modal-*`); las 14 hojas que lo
>    copiaban ya no lo tienen (−1.300 líneas; el aviso de presupuesto de validation.scss desapareció). Cinco anchos
>    por contenido: `--sm` 480 · (sin clase) 640 · `--lg` 880 · `--xl` 1200 · `--full` 1600; se quitaron `--ancho`,
>    `--form`, `--wide`, `--slim`, `--agenda`, `--cobro`. Cabecera con tinte de tabla + línea navy 2 px, sin filete
>    degradado ni desenfoque. Las `.card` dentro de `.modal__body` son SECCIONES PLANAS con etiqueta navy de punta
>    redondeada (`.section-tag`; `.section-head` para subtítulos sueltos de formulario). Botones: Cerrar/Cancelar
>    `.btn--close` (rojo tenue), destructivos `.btn--danger` (rojo oscuro relleno; se quitaron los `*-peligro`
>    locales). La confirmación (`alert-host`) usa los mismos tokens. Parametrización tenía 3 modales SIN estilo:
>    ahora toman el global.
> La extensión Claude in Chrome YA conecta (1-oct); el plan B de capturas sigue en
> `2-pruebas/herramientas-capturas/` (puppeteer-core). **El usuario quiere hacer commit de lo visual cuando le guste.**
>
> 🔧 **30-sep-2026 (prueba de punta a punta, primeras correcciones).** (a) «Validado plataforma» solo se
> marca en órdenes EJECUTADA/FINALIZADA (servidor y pantalla); desmarcar se deja siempre. (b) El marcado
> MANUAL de facturación (Siigo) del modal de cobro está APAGADO (`marcadoManualSiigo = false` en
> validation.ts): JD&D no ha pedido migrar Siigo. (c) En Facturación → Por facturar, las filas de una
> prefactura cuya orden NO está en Orbita ya no salen como "Lista": se ocultan y solo se cuentan
> (`sin_orden`); la orden se busca también por cronograma+secuencia, así que una importada DESPUÉS de cargar
> la prefactura aparece con el motivo "vuelva a cargar la prefactura". Prefactura de prueba nueva
> `2-pruebas/prefacturas/bolivar/170601-demo-bolivar.pdf` (cuadra con `demo-bolivar-sipab.xlsx`; script
> `sst_ws/scripts/generar-prefactura-demo.mjs`). Correo local: backend arrancado con `correo-pruebas.env`
> (EscalApp, todo redirigido a escalappsystem@gmail.com).
>
> 🧹 **30-sep-2026 (cierre) · CARPETAS REORGANIZADAS Y `jdd_dev` LIMPIA PARA PROBAR DESDE CERO.**
> - **Archivos de ejemplo FUERA de los repos**, en la raíz del monorepo: `1-cliente-jdd/` (de JD&D, solo
>   lectura), `2-pruebas/` (nuestro, con un `LEEME.md` que trae el flujo completo de importar a contabilidad)
>   y `3-entregables-y-respaldos/`. Mapa en `../LEEME.md`; qué se movió de dónde, en
>   `3-entregables-y-respaldos/manifiesto-reorganizacion-2026-09-30.txt`.
> - **`docs/` reordenada por propósito** (`1-requerimientos`, `2-arquitectura`, `3-planes`, `4-despliegue`,
>   `5-guias`, `6-comercial-y-cliente`, `historico`) con `git mv`; todas las rutas que los citaban (HANDOFF,
>   claude.md, skills, scripts, comentarios, memoria) se reescribieron. Índice nuevo en `docs/README.md`.
> - ⚠️ `docs/Colpatria/orden_001.pdf` era una **orden REAL de AXA versionada en git**: sale del repo en este
>   cambio, pero sigue en el historial de commits anteriores.
> - **`jdd_dev` limpia**: se borraron órdenes, importaciones, soportes, prefacturas, facturas, comprobantes,
>   cartera, compras, notificaciones, empresas y periodos; numeración contable a 0. Se conserva la
>   configuración (usuarios, ARL, tipos de orden, profesionales, terceros, tarifas, PUC, reglas, productos,
>   retenciones, resoluciones — su consecutivo NO se tocó: el sandbox del proveedor lleva el suyo). Respaldo
>   previo: `~/respaldos/jdd_dev-antes-limpieza-20261001-0207.dump` en el VPS de desarrollo y copia en
>   `3-entregables-y-respaldos/respaldos-bd/` (más el `storage/` local en zip; `sst_ws/storage` quedó vacío).
> - Script nuevo `sst_ws/scripts/subir-soportes-ejemplo.mjs` (sube soportes de ejemplo por el portal;
>   `--sin-foto`). Los generadores de órdenes ahora escriben en `2-pruebas/ordenes/`.
> - Correcciones de UI: la lista del visor de soportes mide lo mismo que el visor (antes `max-height: 460px`
>   fijo dejaba un hueco) y el ✓ de «Validado plataforma» sin marcar ahora se ve como casilla vacía.
>
> 🆕🆕🆕 **30-sep-2026 (noche) · SEIS PETICIONES DE JD&D ANTES DE SEGUIR CON LA CONTABILIDAD.**
> Rama `fase-b-contabilidad`, **sin commitear**. Migración nueva
> `sst_ws/db/migraciones/2026-09-30-validado-y-aprobacion-cobro.sql`, **aplicada en `jdd_dev`, no en producción**.
> 1. **Registro fotográfico opcional** en el portal (`esOpcional()` en `soportes.service.js`): la entrega
>    inicial ya no lo exige; si el administrador lo DEVUELVE en un rechazo, sí. El correo de asignación dice "(opcional)".
> 2. **Descargar soportes en un solo PDF** (`POST /files/supports/unir`, ids en el orden elegido; las fotos
>    entran como páginas carta). Panel "Descargar en un solo PDF" en el visor de Verificar soportes.
> 3. **Buscar por cronograma** (y por OS / n.º de orden) en `/ordenes`.
> 4. **«Validado plataforma»**: check a mano (`validado_plataforma_en/_por`), ✓ junto al estado ARL. No bloquea nada.
> 5. **Prefacturas: SOLO Bolívar.** El lector (prompt, cruce por cronograma+secuencia, filtro `bol%var`) es de
>    Bolívar y los 5 PDF de ejemplo también. **Colmena y AXA no tienen ejemplo**: pedidos a JD&D. Decidido con el
>    usuario: en Colmena la orden se facturará **por partes** (acumula horas de varias prefacturas) — sin construir
>    hasta tener el PDF. El cruce ahora compara `valor_a_facturar` con honorarios **+ gastos**.
> 6. **Modal de cobro** (la píldora de la columna Cobro; el icono suelto de facturación se quitó): horas × valor hora
>    (si falta, se PROPONE la tarifa de venta), gastos `cobro_*` (transporte, alojamiento, alimentación, tiempo
>    muerto, material — nacen del SIPAB), comparación con la prefactura y **visto bueno de operación** (admin y
>    administrativo). **Sin él la orden no es facturable** (`MOTIVOS.SIN_APROBACION_COBRO` en `relacion.service.js`);
>    cambiar el total cae la aprobación; los gastos van como ítem aparte en la factura. El marcado manual (Siigo)
>    vive dentro del modal y solo sin factura electrónica. Servicio: `sst_ws/src/modules/orders/cobro-orden.service.js`.
> **Trampas:** `cobro_*` NO es `viaticos_valor` (eso se le paga al profesional); los estilos nuevos van en
> `validation-cobro.scss` porque `validation.scss` roza el presupuesto (trampa 20); tras añadir un `styleUrls`, hay
> que **reiniciar `ng serve`** o la hoja no carga. **Transición:** las órdenes ya en borradores/facturas no tienen
> aprobación y no se pueden aprobar (están bloqueadas); las nuevas sí la necesitan.
>
> 🆕🆕 **30-sep-2026 (última sesión) · FASE B — CONTABILIDAD, CASI COMPLETA.** Rama
> **`fase-b-contabilidad`** en los dos repos (creada desde `fase-a-facturacion`, **solo local, sin push**).
> Hecho y probado: plan de cuentas, comprobantes y periodos, contabilización automática de FV/NC (igual que
> Siigo al centavo), cartera por cobrar y recibos de caja, compras y gastos (con carga masiva por Excel),
> cuentas por pagar, anticipos y egresos, centros de costo y cierre de año; pantallas nuevas `/contabilidad`,
> `/cartera`, `/compras`. **Todas las migraciones del 29/30-sep ya están en `jdd_dev`; producción NO tiene
> ninguna** (A3-01 incluida). Falta: B6-01 (❓ D-25), B7-01 (extracto real), B9-01 ⛔, B11-01. Fallo de la
> Fase A corregido: la fecha de emisión salía en UTC (`hoyCO()`). **Retomar por el bloque «DÓNDE RETOMAR (cierre del
> 30-sep-2026)» al principio del §0 de `docs/3-planes/plan-facturacion-contabilidad.md`**: estado, qué pedirle a JD&D, datos de
> `jdd_dev`, el orden de las 17 migraciones del segundo lote y las trampas nuevas.
>
> 🆕 **29-sep-2026 · A3-01 ÓRDENES PARTICULARES (sin ARL) construida en
> `fase-a-facturacion`.** «Nueva orden manual» en `/ordenes` (solo admin) → la orden se factura
> al propio cliente con IVA 19 %. `ordenes_servicio.arl_id` pasa a nullable con
> `pagador_tercero_id` y un `CHECK` de un solo pagador. **⚠️ La migración
> `sst_ws/db/migraciones/2026-09-29-ordenes-particulares.sql` NO está aplicada en `jdd_dev`**: hasta
> aplicarla, Facturación y el alta manual fallan en local. Trampa nueva: `vw_ordenes_expandidas`
> ahora vive AL FINAL de `schema.sql` (cruza con `sst.terceros`). Detalle en el §0 del plan.
>
> 🚀🆕 **29-sep-2026 · CORRECCIONES DEL 26-SEP LISTAS PARA DESPLEGAR (aún NO desplegadas).**
> Rama `correcciones-26-sep` en los dos repos, subida a GitHub y **sin mezclar** a
> `main`/`master`. Qué entra, los 4 cambios de comportamiento que JD&D debe conocer
> antes (el estado ARL pasa a exigirse para facturar), las migraciones en orden y los
> pasos exactos: **`docs/4-despliegue/despliegue-correcciones-26-sep.md`**. El usuario avisa cuándo
> se despliega. La facturación electrónica sigue aparte, en `fase-a-facturacion`
> (worktrees `*-fase-a`, solo local). Arranque local para probar: `iniciar-local.bat`
> en la raíz del monorepo (correo en consola; con `facturacion` usa los worktrees).
> **Trampa nueva:** Excel exporta a PDF con el papel de la impresora PREDETERMINADA; en
> el PC de desarrollo es una térmica de tiquetes (SAT 37TUSE) y la hoja sale de
> 842 × 204 pt (ver `sst_ws/assets/formatos-arl/README.md`).
> 🆕🆕🆕🆕 **29-sep-2026: JD&D aceptó la cotización y todo quedó commiteado.** La Tanda 0
> de correcciones está en la rama `correcciones-26-sep` de los dos repos, **subida a
> GitHub pero sin mezclar a la principal ni desplegar**. La facturación sigue en
> `fase-a-facturacion` (worktrees `sst_ws-fase-a/` y `jdd_consultores_app-fase-a/`,
> commiteada solo en local) y **ya lleva la Tanda 0 mezclada**. Cómo quedó cada carpeta y
> qué sigue: §0 de `docs/3-planes/plan-facturacion-contabilidad.md`, bloque del 29-sep. Lo que
> dice abajo de "NADA ESTÁ COMMITEADO" quedó superado.
>
> 🆕🆕🆕 **CIERRE DEL 27/28-sep-2026 — LEER PRIMERO el §0 de
> `docs/3-planes/plan-facturacion-contabilidad.md` ("ESTADO AL CIERRE").** En una noche, dos
> sesiones ejecutoras (dirigidas y verificadas por una tercera) construyeron casi toda
> la Tanda 0 de correcciones y las fundaciones de la Fase A, **incluida la primera factura
> validada en el sandbox de Factus**. **NADA ESTÁ COMMITEADO** (orden del usuario): el
> trabajo vive en `sst_ws/` y `jdd_consultores_app/` (rama `correcciones-26-sep`) y en
> los worktrees `sst_ws-fase-a/` y `jdd_consultores_app-fase-a/` (rama
> `fase-a-facturacion`). Todas las migraciones ya están aplicadas en `jdd_dev`.
>
> **28-sep-2026 (sesión siguiente) — A1-03 a A1-07, todo backend, sigue sin commitear.**
> Detalle completo en el §0 del plan (nueva sección "Esta sesión") y la bitácora (§11);
> resumen aquí:
> - **Construido:** la relación a facturar (A1-03), el borrador con cálculo de impuestos
>   (A1-04), emitir contra Factus y marcar las órdenes como FACTURADA (A1-05, **probado
>   de verdad en el sandbox**), el envío al cliente (A1-06) y rechazos/corrección/eventos
>   DIAN/aceptación tácita (A1-07, **también probado en el sandbox con un rechazo real**).
>   Nueve endpoints nuevos bajo `/api/facturacion/`.
> - **Tres hallazgos para no repetir:** `npm run typecheck` no cubre `src/modules/**`
>   (usar `node --check <archivo>`); la única cuenta SMTP del repo es la real de JD&D —
>   no usarla para pruebas, usar `EMAIL_DRIVER=console` o, si hace falta un envío real,
>   solo entre correos propios de desarrollador; el endpoint de aceptación tácita de
>   Factus no está confirmado para facturas emitidas (Q-26), así que quedó como apunte
>   interno, nunca una llamada a Factus.
> - **Ojo al juntar ramas:** la modificación de `orders.routes.js` (A1-05, para no dejar
>   desmarcar una factura de Orbita) vive solo en `fase-a-facturacion`; hay que
>   reaplicarla sobre la versión de `correcciones-26-sep` (que tiene sus propios cambios
>   de T0-07).
> - **Siguiente:** **A1-08**, la pantalla de Facturación (frontend). La Tanda 0 sigue con
>   T0-19, T0-02 ⛔ y T0-17 pendientes.
>
> 🆕🆕 **27-sep-2026: EMPIEZA LA IMPLEMENTACIÓN — el tablero es
> `docs/3-planes/plan-facturacion-contabilidad.md`.** El usuario decidió construir ya, aunque la
> cotización no está firmada (falta definir si se constituye una sociedad o se paga;
> por eso el emisor/NIT va 100 % configurable). Orden: **Tanda 0** (17 correcciones de
> Orbita que pidió el cliente: AGR y tema en el AT-031, estado ARL + n.º de prefactura,
> carga de prefacturas con IA, sidebar plegable, estado con Guardar, valor al cambiar el
> tipo…) → **Fase A** facturar → **B** contabilidad → **C** informes → **S** salida.
> Hallazgos clave de los ejemplos reales (`1-cliente-jdd/` en la raíz, fuera de git) en
> su §3: la **resolución FE vence el 11-oct-2026** (JD&D ya lo sabe), AXA lleva
> **descuento del 2 %** (FE-811/812 se anularon por eso), los pagadores **sí retienen
> ReteICA al pagar**, hay un **cuarto pagador (La Equidad)**, y el auxiliar de Siigo
> muestra el asiento exacto de cada documento. Esta sesión dirige y verifica; otras
> sesiones ejecutan las fichas.
>
> 🆕 **26-sep-2026 (cerrado 27-sep): reunión con JD&D/contadora y primera cotización —
> CIERRE DE SESIÓN, LEER ESTO PRIMERO.** Se transcribió el audio de la reunión (72 min,
> Whisper `small` local, calidad irregular; la transcripción **no** se guardó en el repo:
> son conversaciones con el cliente) y se cruzó con la v2 de requerimientos. Esto es lo
> **decidido**, no un borrador:
>
> - **Precio de la integración: $5.700.000 COP, pago único.**
> - **Anualidad: $1.200.000 COP/año**, decidida en dos pasos el mismo día (empezó en
>   $1.000.000 y el usuario la subió). **Incluye el certificado digital y los paquetes del
>   proveedor tecnológico** — en la reunión se había hablado de cobrarlos aparte, y el
>   usuario decidió meterlos dentro.
> - **Tope de la anualidad: 1.000 documentos electrónicos al año** (facturación y RADIAN).
>   Lo que pase de ahí se cotiza aparte. El volumen real estimado son ~600/año (15 facturas
>   + 35 documentos soporte al mes), así que hay margen.
> - **Selección del paquete de Factus: pendiente a propósito.** El usuario decidió
>   posponerla hasta después del desarrollo — no es algo que se nos haya olvidado
>   preguntar. Cuando llegue el momento, `docs/6-comercial-y-cliente/factus-precios-paquetes.md` tiene las tres
>   listas completas (facturación, RADIAN, nómina) y la comparación paquete individual vs.
>   bolsa; con el volumen real de ~600-1.000 documentos, la recomendación de esa sesión es
>   **paquete individual de facturación (tramo 1.600, $220.000) + nómina (tramo 24,
>   $60.000)**, y RADIAN solo si JD&D confirma que quiere gestionar ahí la aceptación de
>   facturas de proveedores.
> - Cotización entregable: **`docs/6-comercial-y-cliente/cotizacion-facturacion-contabilidad-jdd.html`**
>   (imprimible a PDF; no nombra a Factus ni a Siigo, igual que el PDF de requerimientos).
> - **Nuevo en el alcance, viene de la reunión y no estaba en la v2:** órdenes manuales sin
>   documento para clientes privados (cierra D-9), carga masiva por Excel de documentos
>   soporte/cuentas de cobro, tabla de retenciones editable (cambia con la UVT),
>   autorretención y descuento comercial en la factura, comprobantes de gasto internos y
>   paquete de radicación en un solo paso.
> - **Supuestos míos en la cotización, sin confirmar por el cliente:** pago 50/50, vigencia
>   30 días, anualidad desde la puesta en producción, fases A/B/C (de
>   `guia-reunion-jdd.md` §6.2), criterio de aceptación = balance de comprobación igual al
>   del sistema actual tras un mes en paralelo, y respaldos previos a cargar saldos.
> - El precio final ($5,7M + $1,2M) quedó **por debajo** de la reestimación interna previa
>   ($6,8M + $1,2M de `docs/6-comercial-y-cliente/precio-fase-facturacion-contabilidad.md`), que ahora es solo
>   historial de cómo se llegó al número.
> - **Costo de Factus para JD&D, con el paquete individual: $355.000 a $600.000 al año**
>   (lo probable $370.000 a $430.000) — deja entre $600.000 y $845.000 de la anualidad de
>   $1,2M para soporte. Detalle completo, con las cuatro listas de precios (facturación,
>   RADIAN, nómina y la bolsa multifacturador que llegó después) en
>   **`docs/6-comercial-y-cliente/factus-precios-paquetes.md`** (interno). Esa sesión también encontró que
>   **ADMIN_APP tiene las cuentas de la bolsa repartida subestimadas** (suponía que costaba
>   igual que la lista pública de facturación, y no es así): se dejó un prompt listo en
>   `docs/6-comercial-y-cliente/prompt-escalapp-precios-bolsa-factus.md` para pasarlo a una sesión de ADMIN_APP,
>   sin usar todavía.
> - **Sin código ni migraciones.** Lo próximo de esta iniciativa es que JD&D confirme la
>   cotización; solo entonces entra el plan maestro de desarrollo, y al final de ese
>   desarrollo se retoma la selección del paquete de Factus.
>
> 🆕 **22-sep-2026: el desarrollo local dejó de usar Neon.** A pedido de
> centralizar el desarrollo (mismo motivo que llevó a ADMIN_APP a montar
> `escalapp_dev`), `sst_ws/.env` ahora apunta a **`jdd_dev`**, una base nueva en
> un **VPS de desarrollo compartido** con ADMIN_APP (`escalapp-dev`, Vultr
> Miami, `45.77.161.164` — **distinto** del VPS de producción de Orbita,
> `45.77.118.62`). Se aplicó `db/schema.sql` + `seed.sql` contra ella (37 tablas
> en `sst`, cuenta cliente y Administrador Maestro sembrados) y se probó un
> login real end-to-end con `:4000` apuntando ahí — funciona. **Se dejó vacía a
> propósito**: no se copiaron datos de Neon (mismo criterio que la base de
> producción: arranca limpia y se repuebla con fixtures/seed si hace falta).
> Neon **no se tocó ni se borró**, solo se dejó de usar para desarrollo local; su
> `DATABASE_URL` queda comentada en `.env` por si hay que volver atrás rápido.
> ⚠️ **Para desarrollar hace falta el túnel SSH abierto**, o `:4000` no conecta:
> `ssh -i ~/.ssh/id_ed25519 -N -L 5433:localhost:5432 escalapp@45.77.161.164`
> (contraseña: `ssh escalapp@45.77.161.164 "cat ~/.dbpass_jdd_dev"`, no vive en
> el repo). El `.ssh/config` local tiene un alias `escalapp` que apunta a OTRA
> IP (`45.63.105.95`, de otro proyecto/servidor) — no usarlo para esto, hay que
> conectar explícito a `45.77.161.164`. Detalle completo, incluido qué falta
> revisar, en la memoria `vps-desarrollo-compartido.md`.
>
> **Verificado el mismo día con carga real, no solo con el esquema:** se subió
> un PDF de ejemplo por el flujo completo de importación (extracción con
> OpenAI, revisión, confirmación) y quedó materializado como **OS-2026-0001**
> contra `jdd_dev`. La documentación de este cambio (este bloque, `claude.md`,
> `docs/README.md` y los dos documentos de facturación electrónica que llevaban
> días sin subirse) ya está en `origin/main` (commit `8e9ce0c`). La contraseña
> de `jdd_dev` se le pasó al compañero por fuera de git, en chat — nunca quedó
> en ningún archivo del repo.
>
> ⚠️ **Cierre de esta sesión (22-sep-2026), qué queda pendiente para la
> próxima:**
> 1. **El túnel SSH y los servidores locales quedaron apagados** (Claude Code
>    los mató por presión de memoria del sistema, no por un error de la app —
>    ver `servidores-dev-y-watch.md`). Para retomar: reabrir el túnel y volver a
>    correr `npm run dev` en `sst_ws` y `npm start` en el frontend.
> 2. **El acceso SSH del compañero de equipo no se confirmó.** Solo la llave de
>    esta máquina está autorizada en el VPS; si la suya es distinta, alguien con
>    acceso (EscalApp/ADMIN_APP) tiene que agregar su clave pública antes de que
>    el túnel le funcione a él.
> 3. **`sst_ws` tiene archivos sin comitear y sin rama, sueltos en `master`**:
>    `src/utils/nit.js`, `src/modules/facturacion/` y
>    `scripts/verificar-nit.mjs` — el primer código exploratorio de la
>    iniciativa de facturación electrónica (ver más abajo), que quedó como
>    untracked en vez de en la rama `facturacion-electronica-fe`. No se tocó ni
>    se commiteó en esta sesión por no ser parte de la tarea pedida; falta
>    decidir si se mueven a esa rama o se descartan.
> 4. **La orden de prueba `OS-2026-0001`** (creada solo para verificar la
>    migración) sigue en `jdd_dev` — no hace falta limpiarla exprofeso, pero es
>    dato sintético, no confundirlo con carga real de un profesional.
>
> 🆕 **21-sep-2026: eliminar definitivamente una orden deshabilitada.** El
> soft-delete (Deshabilitar) no liberaba el hueco: `dedup.service.js` compara
> contra `ordenes_servicio`, no contra el borrador, así que una orden
> deshabilitada por un error de importación seguía bloqueando para siempre el
> reintento con "esta orden ya existe" — y la fila ya no aparecía en ninguna
> pestaña activa, así que el usuario no tenía dónde mirar. Ahora, en
> **Órdenes → Deshabilitadas**, junto al icono de restaurar hay uno nuevo de
> eliminar definitivamente (`DELETE /drafts/:id`, solo admin, solo sobre un
> borrador ya deshabilitado) que borra el borrador **y** la OS que haya
> materializado. `sst.precuenta_items.orden_id` sigue sin `ON DELETE CASCADE`
> a propósito (ver schema.sql): si la orden ya tiene una cuenta de cobro
> generada, el borrado se rechaza con un mensaje claro en vez de perder ese
> rastro de pago. Verificado con una prueba desechable contra la Neon de
> desarrollo (tres casos, dentro de una transacción con `ROLLBACK`) y **ya
> desplegado en producción** (`orbita-api`/`orbita-web` reiniciados, ruta
> confirmada montada con un `DELETE` sin token → 401). Falta probarlo con un
> clic real desde la pestaña Deshabilitadas.
>
> **Cinco cosas que cambian respecto a todo lo anterior:**
>
> 1. **La base de datos ya no es Neon.** En producción es un **PostgreSQL 16
>    dentro del propio VPS** (decisión del cliente: "todo debe quedar en el VPS").
>    Desarrollo sigue contra la Neon compartida. Son bases **distintas**.
> 2. **La base de producción está VACÍA a propósito.** Un solo usuario —el
>    Administrador Maestro— y cero profesionales, órdenes, empresas y **tipos de
>    orden**. El cliente lo crea todo desde cero para familiarizarse. ⚠️ **Sin
>    tipos de orden NO se puede importar nada**: es lo primero que tiene que hacer.
> 3. **Los correos salen ya de `redes.jddconsultores@gmail.com`**, la cuenta del
>    cliente, con contraseña de aplicación. Probado desde el propio VPS.
> 4. **Aparecieron dos fallos que solo se ven en un servidor de verdad**, los dos
>    silenciosos: `schema.sql` no se podía aplicar sobre una base vacía, y el
>    renderizado en servidor estaba desactivado por un `allowedHosts: []`.
>    Arreglados. Ver trampas 83-87.
> 5. **No hay respaldos.** La base del cliente vive solo en ese disco. Es la
>    tarea número uno de la próxima sesión.
>
> 🆕 **Iniciativa nueva (18-sep-2026), fuera del FRS original: facturación electrónica
> DIAN.** JD&D paga hoy ~$3.000.000 COP/año a Siigo; la idea es que **Orbita/EscalApp se
> convierta en su proveedor de facturación electrónica de forma indefinida** (no un
> proyecto puntual: ingreso anual recurrente, la integración en sí no se cobra), y de
> paso JD&D sea el primer cliente real de la bolsa de documentos que EscalApp compre en
> Factus. Todo el análisis —modelo comercial, gap del modelo de datos de Orbita,
> decisiones pendientes y qué se puede adelantar ya— está en
> **`docs/2-arquitectura/facturacion-electronica.md`**.
>
> **19-sep-2026: reunión con JD&D y su contadora, respuestas volcadas en el propio
> `docs/2-arquitectura/facturacion-electronica.md` §8.** Dos hallazgos que cambian el alcance:
> (1) el pagador **no siempre es una ARL** — hay facturas a empresas privadas
> contratadas directo (ej. Alkosto), lo que rompe el supuesto de §3/§4 de que
> `sst.arls` es la única fuente del receptor; (2) **CONFIRMADO (D-7): JD&D quiere
> dejar Siigo por completo**, no solo su parte DIAN — hace falta además un módulo
> contable (comprobantes de egreso, recibos de caja, provisiones, conciliación
> bancaria) que **Factus no cubre**, sin diseñar todavía. Sigue faltando el
> desglose fino del volumen (D-1/D-3: 15 facturas/mes, AXA Colpatria agrupa
> ~3 actividades por factura, criterio exacto de agrupación sin confirmar).
>
> **Primer código de esta iniciativa, en la rama `facturacion-electronica-fe` de
> `sst_ws`** (aún no mezclada a `master`), siguiendo exactamente lo que §7 marca
> como no bloqueado — nada de esto toca `db/schema.sql` ni producción:
> - `src/utils/nit.js` — algoritmo módulo 11 del DV del NIT, **reimplementado
>   desde el algoritmo público de la DIAN, NO copiado del adaptador ya
>   verificado de ADMIN_APP/EscalApp** (en esa sesión no se había abierto ese
>   repo; el 20-sep sí se accedió a él para otra cosa — ver más abajo — pero el
>   algoritmo de `nit.js` sigue sin contrastarse línea a línea contra
>   `admin_ws/app_core/helpers/nit.js`, que es el ya verificado). Verificado
>   contra un NIT público real (Bancolombia, 890903938-8) con
>   `node --import tsx scripts/verificar-nit.mjs`, pero sigue pendiente
>   contrastarlo contra el RUT real de JD&D y las 3 ARL antes de emitir nada.
> - `src/modules/facturacion/puerto.js` + `adaptadores/factus.adaptador.js` —
>   solo el contrato (patrón puerto+adaptador); todos los métodos lanzan "no
>   implementado" (factura, documento soporte y nómina electrónica). El puerto
>   modela el receptor de forma genérica (no asume ARL) por el hallazgo (1) de
>   arriba.
> - 🆕 **20-sep-2026: primer borrador de requerimientos de contabilidad completa**
>   (`docs/historico/requerimientos-facturacion-contabilidad.md`), armado leyendo capturas
>   reales del Siigo de JD&D — plan de cuentas, comprobantes contables (una
>   docena de tipos), compras y gastos, documento soporte, nómina, un módulo de
>   activos/inventario con QR mencionado sin detalle, y dos reportes fiscales.
>   Sigue siendo un borrador de trabajo: **el documento formal de JD&D no ha
>   llegado todavía**, y varias filas quedan marcadas PENDIENTE (D-10 a D-14) a
>   propósito en vez de asumidas.
> - 🆕 **Hallazgo de código, sin depender de datos que falten:**
>   `sst.ordenes_servicio.arl_id` es **`NOT NULL`** (`db/schema.sql:321`) — hoy
>   es literalmente imposible representar en Orbita una orden sin ARL, así que
>   el caso Alkosto no cabe en el modelo actual. Nueva decisión **D-9** en
>   `docs/2-arquitectura/facturacion-electronica.md` §5: ¿esas órdenes entran a Orbita (con
>   `arl_id` nullable) o quedan fuera del ciclo de vida de la OS y solo tocan el
>   módulo de FE como documento suelto?
> - 🆕 **20-sep-2026, cierre de sesión — cuatro cosas nuevas:**
>   1. **PDF de requerimientos generado para el cliente**:
>      `C:\Users\nicol\Desktop\Requerimientos-Facturacion-Contabilidad-JDD.pdf`
>      (4 páginas, script fuente en el scratchpad de esa sesión, no en el repo).
>      Es la versión LIMPIA de `docs/historico/requerimientos-facturacion-contabilidad.md`
>      — sin capturas, preguntas ni menciones a Factus o Siigo.
>   2. **Precio propuesto para la fase de facturación+contabilidad: $2.300.000
>      COP** (rango $2.000.000–$2.600.000), a la espera de que el usuario lo
>      confirme. Razonamiento completo solo en el chat de esa sesión.
>   3. **Se accedió por primera vez al repo hermano `ADMIN_APP` en disco**
>      (`C:\Users\nicol\Desktop\ADMIN_APP`, memoria de Claude Code en
>      `C--Users-nicol-Desktop-ADMIN-APP`) para resolver D-8 con la fuente
>      primaria (`admin_ws/docs/2-arquitectura/facturacion-electronica.md`) en vez de solo la
>      memoria resumida. **Es un repo real y accesible desde esta máquina** —
>      dejar de decir que "no está disponible en esta sesión" en futuras notas.
>   4. **DECIDIDO: JD&D necesita comprar un paquete de nómina electrónica
>      aparte** de la bolsa de facturación (no viene incluido). Ver
>      `docs/2-arquitectura/facturacion-electronica.md` §0 y D-8.
>
> 🆕 **23-sep-2026: llegó el documento de la contadora de JD&D** (lista resumida de lo
>   que necesitan) y se volcó en **`docs/1-requerimientos/requerimientos-facturacion-contabilidad-v2.md`**,
>   que pasa a ser el alcance vigente de la iniciativa de facturación + contabilidad.
>   Cambios: **10 módulos en vez de 7** (suma CXC, CXP y PAR), informes financieros
>   (situación, resultados, balance de comprobación, libros auxiliares, movimiento por
>   cuenta y por tercero), saldos iniciales, cierre de año, **eventos de la factura**
>   y **aceptación de facturas de proveedores**. De 33 ítems: 9 sin cambio, 7
>   ajustados, 17 nuevos. **Pendiente:** (1) la propuesta formal y el PDF del
>   escritorio son de la v1 y, con su cláusula de cierre de alcance, dejarían fuera lo
>   nuevo — actualizarlos antes de que JD&D confirme; (2) el precio de $2.3M se calibró
>   sobre 7 módulos y sigue sin confirmar; (3) verificar si el proveedor tecnológico
>   expone eventos por API (D-15). Sigue sin código ni migraciones. Nada de esto tocó
>   `db/schema.sql` ni producción.
>   **Mismo día, tres documentos más:** `docs/6-comercial-y-cliente/preguntas-jdd-cierre-alcance.md` (para
>   la contadora, enviable; **versión corta de 10 preguntas** — la primera de ~45 se
>   recortó porque muchas ya estaban respondidas y otras las decidimos nosotros; ver
>   v2 §5 para el rastro. **`docs/historico/jdd.html` es una copia HTML de la versión larga y
>   quedó desactualizada**), `docs/6-comercial-y-cliente/preguntas-factus-cumplimiento.md` (**recortada a 10 preguntas tras revisar
>   toda la documentación de Factus en ADMIN_APP/EscalApp**: el contrato de alianza
>   firmado el 22-sep, la reunión y los WhatsApp del 14/15/22-sep y las pruebas de
>   sandbox; dejan resuelto que el paquete individual trae su certificado, que la
>   asociación de rangos la hace el aliado, que hay `send_email` y descarga de XML/PDF)
>   y
>   `docs/6-comercial-y-cliente/precio-fase-facturacion-contabilidad.md` (**interno**). **D-15 quedó resuelta
>   en lo esencial:** la doc pública de Factus API v2 SÍ tiene emitir eventos RADIAN
>   (`PATCH /v2/receptions/bills/:id/radian/events/:tipo`), consultar los de nuestras
>   facturas y cargar facturas de proveedores por CUFE — pero RADIAN es **bolsa aparte**
>   y la doc dice que **tras una aceptación ya no se pueden crear notas crédito** (afecta
>   FEL-11). Lectura de páginas, **sin probar en sandbox**. **Precio:** el plan real
>   planteado era **$4,5M pago único + $1M/año** (FE) o **$1,8M/año** todo incluido;
>   el "$2,3M" de arriba era una propuesta interna del 20-sep y queda superado.
>   Reestimado con el alcance nuevo: **$6,8M + $1,2M/año** o **$2,4M/año**, con supuestos
>   míos (pesos de esfuerzo y costo de RADIAN) — **sin confirmar por el usuario**.
>
> 🆕 **25-sep-2026, víspera de la reunión con JD&D:** se revisó si las 10 preguntas
>   alcanzan y se escribió **`docs/6-comercial-y-cliente/guia-reunion-jdd.md`** (**interno**): veredicto,
>   agenda, hoja de trampa por pregunta, 8 preguntas adicionales (A1-A5 alcance/precio:
>   declaraciones y exógena, mínimo del día 1, bancos, cierres, lo que queda fuera;
>   B1-B3 proceso: quién valida y cuánto tiempo tiene la contadora, paralelo con
>   Siigo, acceso a la DIAN), 21 preguntas que nos harán con respuesta sugerida, lo que
>   no prometer, ocho decisiones internas previas (precio, fases, condiciones de
>   servicio, respaldos), glosario y hoja de captura. **Hallazgos a vigilar:** el
>   default "no se reabre un año cerrado" probablemente sea demasiado rígido; las
>   cuentas de cobro ya llevan viáticos, y ese caso choca con "legalización de viáticos
>   descartada" (CNT-02). **No se ha comunicado ninguna cifra nueva al cliente.** Tras
>   la reunión: pasar las respuestas a la v2 §5 y recalcular el precio.
>
> **Lo anterior sigue vigente:** la tanda del 22-ago está COMPLETA:
> las cinco fases construidas y migradas**, más los **cuatro ajustes** que el
> cliente pidió sobre lo entregado (§10 del plan): el estado de cobro se cambia
> solo desde el icono de la fila, el eje se queda en **dos** estados, su diálogo
> es estrecho y los **viáticos se eligen de un catálogo** en vez de escribirse.
> Lo que queda no es código: son las decisiones con el cliente
> (`docs/3-planes/plan-peticiones-22-ago-2026.md` §8) y ver la tanda funcionando dentro de
> la aplicación.
>
> **Fase 5 · la orden tiene un eje de FACTURACIÓN aparte del ciclo de vida.**
> `sst.estado_cobro` —**NO FACTURADA → FACTURADA, y nada más**: nació con cinco
> valores y el cliente retiró RADICADA, APROBADA y PAGADA el 23-ago— con su
> propia columna, su historial (`sst.historial_cobro_orden`) y su marcado desde
> `/ordenes`, **de una orden en una y solo desde el icono de facturación de la
> fila** (`PATCH /orders/cobro`, admin y **contador**). No
> toca `sst.estado_orden`: una OS FINALIZADA puede estar en cualquier punto del
> eje, y meterlo en el mismo enum sería un producto cartesiano de estados. El
> eje **solo se mueve sobre FINALIZADAS** y **nada lo mueve solo**: radicar ante
> la ARL es un acto de la contadora. Informes gana la pestaña **Cobro**. ⚠️ Su
> cifra es `valor_total` —lo que se le cobra a la ARL—, **no** lo que se le paga
> al profesional (eso es Cuentas de cobro). No es la Cartera (RPT-06) que se
> retiró: aquello eran tres fechas sueltas que nadie llenaba.
>
> **Fase 4 · los formatos pueden salir a nombre de OTRO profesional.** Bolívar
> solo acepta radicados a nombre de quien tiene registrado, y no todo el equipo
> lo está: ahora `sst.profesionales_arl` guarda quién lo está ante cada ARL (con
> código y vigencia) y `ordenes_servicio.profesional_formatos_id` dice a nombre
> de quién se imprime. ⚠️ **`profesional_asignado_id` NO cambió de significado**:
> sigue siendo QUIEN EJECUTA, y de él siguen colgando el correo, el `.ics`, el
> enlace de soportes, la agenda, la cuenta de cobro y la encuesta. El único sitio
> donde los dos papeles se separan es `generateOrderDocuments`. La tabla **nace
> vacía**: hasta que alguien marque los registros, la suplencia no ofrece a nadie.
> Migración `2026-08-23-registrado-arl-y-cobro.sql` aplicada (**rehace
> `vw_ordenes_expandidas`**).
>
> **Fase 3 · las órdenes pueden llevar viáticos.** Opcional, aparte de las horas,
> para lo que se ejecuta fuera de la ciudad. ⚠️ **No se escriben: se ELIGEN** de
> `sst.tipos_viatico` (catálogo con valor por categoría, administrado en
> Configuración → Preferencias del sistema, calcado de los tipos de orden), y
> "No aplica" es no elegir ninguna. El importe se **congela** en la orden al
> elegirla. **El catálogo nace vacío**, así que hasta que JD&D cree categorías la
> única opción es "No aplica". Lo que el SIPAB de Bolívar traía sigue guardado en
> `viaticos_detalle` como justificación, pero **la cifra la manda el catálogo**.
> Van a la cuenta de cobro como línea SEPARADA de los honorarios —el correo, el PDF y el enlace del
> profesional desglosan `honorarios + viáticos = total`— y **no entran en
> `valor_cobro_total`**, que es la columna generada que hace trazable la tarifa.
> ⚠️ En el export real, `Valor Transporte` y `Valor Desplazamiento` traen **el
> mismo dinero**, así que NO se suman las columnas: ver
> `docs/3-planes/plan-peticiones-22-ago-2026.md` §5.1. Migración
> `2026-08-22-viaticos.sql` aplicada (**rehace cuatro vistas**).
>
> **Fase 2 · lo que se manda y lo que se pide dependen ahora de la ARL.** Una
> asesoría de Bolívar ya no lleva registro de asistencia; una capacitación
> **virtual** no lleva AT-028 (lo prohíbe el comunicado de la ARL); una asesoría
> de AXA de más de 16 horas lleva informe técnico y la de menos, ficha de
> gestión; una asistencia técnica exige informe. Y **de la misma regla salen las
> casillas del portal**: `sst.ordenes_servicio.soportes_requeridos` se congela al
> asignar y el portal deja de pedir siempre las mismas tres. La matriz vive en
> `sst_ws/src/services/entrega-arl.service.js`; los 7 assets nuevos, en
> `assets/formatos-arl/` con su README rehecho. Migración
> `2026-08-22-soportes-por-orden.sql` **ya aplicada**.
>
> 🔴 **Dos cosas de la fase 2 necesitan al cliente:** falta el **informe de
> gestión de Bolívar en blanco** (lo único que entregó es un ejemplo con datos
> reales de otra empresa, así que no se versiona), y el **catálogo de tipos de
> orden no tiene "Asesoría"** — sin ella el corte de 16 h de AXA solo funciona
> porque se dedujo del título de la orden. Detalle en
> `docs/3-planes/plan-peticiones-22-ago-2026.md` §4.6.
>
> **Fase 1 · el AT-031 sale marcado.** El AT-031 de Bolívar sale con **el tipo de actividad
> (A/T/C/E/M/O) y el presencial/virtual ya marcados**: la letra la trae el propio
> SIPAB —se leía y se tiraba— y la modalidad es ahora obligatoria al revisar la
> orden. La trampa era que **los seis botones del grupo comparten el mismo valor
> de exportación**, así que seleccionarlos por valor los encendía todos; se
> marcan dibujando sobre el widget (trampa 70). La migración
> `sst_ws/db/migraciones/2026-08-22-at031-bolivar.sql` **ya está aplicada** a la
> Neon compartida: dos columnas nulables, sus CHECK y —esto era lo que faltaba—
> **rehacer `vw_ordenes_expandidas`**, que congela su `SELECT o.*` al crearse y
> sin lo cual el formato habría salido sin marcar y sin un solo error (trampa
>   69). Falta **verlo dentro de la aplicación**. Detalle en
>   `docs/3-planes/plan-peticiones-22-ago-2026.md` §3.1.
>
> De la reunión con el cliente del 22-ago-2026 salieron **seis
> peticiones** (viáticos, tipo de actividad de Bolívar, profesional registrado y
> suplente, presencial/virtual, matriz de formatos por ARL y estado de
> facturación). Están mapeadas y repartidas en cinco fases en
> **`docs/3-planes/plan-peticiones-22-ago-2026.md`**, que es el tablero de esa tanda:
> ahí van el estado de cada petición, las nueve decisiones pendientes con el
> cliente y los hallazgos de la revisión. **Al cerrar cada fase hay que volcar
> su resumen aquí, en §3, como una tanda más.** Nada de eso está construido
> todavía.
>
> **Tanda 18 (21-ago-2026) — la app cambió de logo.**
> El cliente mandó la marca **ORBITA · Gestión Inteligente** y ahora es la que
> lleva la plataforma en las nueve pantallas que enseñaban un logo, más el
> favicon. El logo **JD&D Consultores no se borró**: sigue en
> `public/logoJDD-Consultores.png` porque ORBITA es el **producto** y JD&D la
> **empresa** — ver §3, "Tanda 18", que propone dónde va cada uno.
>
> **Tanda 17 (20-ago-2026):** al guardar una tanda de
> varios archivos, parte de las órdenes fallaba con *"duplicate key …
> ordenes_servicio_codigo_key"* y parecía culpa de tener el **NIT repetido**. No
> lo era: el **código OS-YYYY-NNNN** se repartía con `count(*) + 1` y sin
> cerrojo, así que dos archivos confirmados a la vez pedían el mismo número. Dos
> órdenes de la misma empresa siempre se pudieron guardar. Ver §3, "Tanda 17".
>
> ⚠️ **La numeración da un salto**: el siguiente código será **OS-2026-1027** y no
> OS-2026-0048, porque las 26 órdenes de demostración sembradas (OS-2026-1001…)
> ocupan la parte alta de la serie. Ver §3.
>
> **Tanda 16 (20-ago-2026):** cinco correcciones pedidas
> por el cliente: pulsar una orden reciente del **Inicio** ya no abre un panel
> lateral, lleva a esa orden **en Órdenes**; la **hora del SIPAB** dejó de leerse
> como `1899-12-30` y las **horas de una orden que no se mide en horas** las
> escribe quien revisa; **los archivos a importar se acumulan** entre selecciones;
> el aviso de **baja confianza se retira al corregir** el campo y vuelve si se
> borra; y el formulario de revisión **distingue el tipo de cada campo** (el
> teléfono del contacto ya no admite letras). Ver §3, "Tanda 16".
> **Última actualización:** 20-ago-2026 (tanda 16) — en Cuentas de cobro, el
> aviso de que un profesional **aceptó o rechazó** su cuenta ya recarga la tabla
> aunque se esté en esa misma pantalla; el atajo del administrador para **marcar
> una cuenta como aceptada se retiró** (aceptar es del profesional, y el servidor
> lo exige); y **"Generar" sobre una cuenta rechazada por fin hace algo**: la
> rehace. Ver §3, "Tanda 16".
>
> **Tanda 15 (19-ago-2026):** el rol **'profesional' pasó
> a llamarse 'administrativo'** (se confundía con los profesionales de campo) y
> ya no le pide una ficha que no necesita; **"Guardar cambios" del perfil por fin
> guarda**; los formularios de personas **validan y guardan en mayúsculas**; el
> **día de corte** ahora avisa por la campanita; y las plantillas de PDF a medida
> quedaron ocultas. Ver §3, "Tanda 15".
>
> **Tanda 14 (misma fecha):** se **retiró la pestaña
> Cartera** (RPT-06) de Informes: pestaña, endpoints, vista `vw_cartera` y las
> tres columnas de la orden. No tenía datos. Ver §3, "Tanda 14".
>
> **Tanda 13 (misma fecha):** se cerró el agujero de la
> cuenta de cobro: lo ya facturado sale de "por cobrar", y el trabajo que se
> finaliza **después** de cerrarse la cuenta del mes se cobra en una **cuenta
> complementaria** en vez de desaparecer. Se anularon dos cuentas de agosto
> aceptadas en $0 que estaban tapando el mes entero. Ver §3, "Tanda 13".
> **Última actualización:** 19-ago-2026 (tanda 13) — llegó el **export real de
> SIPAB de Bolívar** (99 órdenes) y se leía mal sin dar un solo error: las 99
> descripciones decían "Activa", 76 fechas se perdían y la ciudad era un párrafo
> entero. El Excel de Bolívar ahora se lee **por nombre exacto de columna** y hay
> un verificador (`sst_ws/scripts/verificar-sipab.mjs`) para pasar cualquier
> SIPAB nuevo antes de subirlo. Al subirlo desde la app salió "1 archivo(s) no se
> pudieron procesar", que **era mentira**: el lote entraba entero pero tardaba
> 25 s y la vista se rendía a los 21 s. El worker pasó de ~260 consultas a 3
> (**1,6 s**) y la espera del cliente se mide ahora en tiempo, no en intentos.
> La **fecha de vencimiento se sigue escribiendo a mano**: decisión del cliente.
> Ver §3, "Tanda 13".
>
> **Tanda 12 (18-ago-2026):** **el tipo de orden es
> obligatorio** y de él sale el valor hora con el que se le paga al profesional.
> "Valores por hora según actividad" dejó de ser una lista escrita a mano y pasó
> a ser el catálogo con el que se categoriza cada OS; al asignar, la orden se
> queda con una **copia** del valor, para que subir una tarifa no reescriba el
> historial. Ver §3, "Tanda 12".
>
> **Tanda 11 (misma fecha):** la campanita tiene
> **papelera y tres recortes** (No leídas · Leídas · Eliminadas), la fila entera
> lleva al registro y el aviso de encuesta ya abre las calificaciones del
> profesional (hizo falta **rellenar los avisos viejos**, que no traían a quién).
> Y el enlace de soportes se cierra al entregar: solo vuelve a abrirse si
> devuelven algo, y cada casilla guarda **un** documento — el nuevo borra al
> anterior. Ver §3, "Tanda 11".
>
> **Tanda 10 (misma fecha):** el ciclo de la orden tiene
> un cierre de verdad: **FINALIZADA**. La pone el administrador al aceptar los
> soportes, y de ella cuelgan la encuesta al cliente y la cuenta de cobro; la
> bandeja por fin distingue lo revisado de lo que nadie ha mirado. Además, la
> campanita **recarga** antes de abrir, y el aviso de encuesta respondida lleva a
> la ficha del profesional. Ver §3, "Tanda 10".
>
> **Tanda 9 (misma fecha):** la **encuesta de satisfacción**
> pasó a calificar también al **profesional**: pregunta nueva, correo con la
> maqueta de marca, observaciones topadas a 500 caracteres, y el promedio con
> estrellas en el listado de Profesionales (con el detalle de cada nota y su
> observación a un clic). El historial de estados de una orden ahora es un
> **acordeón**, y el sidebar cambió de orden. Ver §3, "Tanda 9".
>
> **Tanda 8 (misma fecha):** el rechazo de soportes pasó a
> ser **por documento**: el administrador marca cuál se devuelve y el portal solo
> le abre esa casilla al profesional, que además **ve lo que ya envió**, tiene que
> mandar **todo lo devuelto junto**, y cuyo archivo anterior **se borra al llegar
> el nuevo**. Importar **ya no gasta IA en órdenes repetidas**: se comprueban al
> elegirlas. La campanita entra al **visor de archivos**. Los errores de archivo
> dejaron de salir en inglés, y el **máximo por archivo bajó a 4 MB**.
> Ver §3, "Tanda 8".
>
> **Tanda 7 (16-ago-2026):** "Pre-cuentas" pasó a llamarse
> **Cuentas de cobro** y se rehízo: se entra por año y mes, las filas aparecen al
> **aceptar los soportes** (ya no con un botón de cierre mensual), hay columna Mes,
> las aceptadas tienen su pestaña y **ya no se pueden generar cuentas en cero**.
> Ver §3, "Tanda 7".
>
> **Tanda 6 (misma fecha):** una OS de más de 24 h **no se podía
> programar**: la app acotaba las horas a un día y anunciaba "faltan 0 h por repartir"
> mientras el servidor guardaba un avance. Y el correo de rechazo sí funcionaba: el
> servidor de :4000 corría con `npm start` (sin `--watch`) y no tenía ese código.
> Ver §3, "Tanda 6".
>
> **Tanda 5 (misma fecha):** reparto de responsabilidades en
> `/ordenes`: el cambio de estado solo en "Editar", los soportes solo en "Verificar
> soportes", y los tres botones del visor por fin se distinguen. Y **el rechazo de
> soportes ya avisa al profesional por correo**, que no lo hacía. Ver §3, "Tanda 5".
>
> **Tanda 4 (misma fecha):** **las tres ARL tienen ya su
> formato oficial** (llegó el de AXA Colpatria); el registro de asistencia de
> Colmena pasó de `.docx` a PDF porque Word descuadraba las casillas; y se
> corrigió que **no se pudiera cambiar de profesional en una orden con la visita
> a medio repartir**. Ver §3, "Tanda 4".
>
> **Tanda 3 (misma fecha):** el correo de asignación deja de
> mandar hojas genéricas: adjunta los **formatos oficiales de Bolívar y Colmena
> ya diligenciados** con los datos de la orden, uno por franja de visita. Ver §3,
> "FOR · El correo de asignación lleva los formatos REALES de la ARL". Por el
> camino se descubrió y corrigió que **la compresión de soportes de la tanda 2
> guardaba los archivos en blanco** (trampas 40-42); ningún soporte real se
> perdió. Las cifras de compresión de la tanda 2 eran falsas y están corregidas.
>
> **Tanda 2 (misma fecha):** tres correcciones reportadas por el
> cliente: `/precuentas` devolvía 400 y no abría, el paginado no respetaba las 10
> filas que anunciaba, y Empresas y Profesionales abrían paneles laterales en vez
> de modales. Ver §3, "Tres correcciones del 16-ago-2026 (tanda 2)". Además, el
> correo de la pre-cuenta (PRE-04) dejó el texto plano y usa ya la maqueta de
> marca del correo de asignación. Cierra la tanda 2: **editar la OS en cualquier
> estado** (`PUT /orders/:id`), el portal de soportes ya no anuncia un éxito
> falso, **la migración de estados quedó aplicada** en la Neon compartida y los
> soportes se guardan **comprimidos (95-96 % en fotos; los PDF ya optimizados no bajan), con nombre
> propio y clasificados** por casilla.

---

## 0. Si retomas en frío, lee esto primero

### 🚀 Dónde retomar (sesión del 2-sep-2026)

**El sistema está desplegado.** Abre **`docs/4-despliegue/despliegue-vultr.md`** antes que
nada: ahí está el mapa del servidor, el runbook y los riesgos. Resumen del
estado y de lo que sigue:

| | |
|---|---|
| URL | https://orbita.jddconsultores.com (HTTPS, certificado hasta el 1-dic-2026) |
| Servidor | Vultr Miami · `45.77.118.62` · Ubuntu 24.04 · 1 vCPU / 2 GB |
| Entrar | `ssh orbita@45.77.118.62 -i ~/.ssh/id_orbita` (root y contraseñas cerrados) |
| Código | `/opt/orbita/sst_ws` y `/opt/orbita/frontend` · `/opt/orbita/storage` |
| Servicios | `orbita-api` (:4000) · `orbita-web` (:4001) · nginx · postgresql |
| Base | PostgreSQL 16 **local**, solo `localhost`. Neon queda para desarrollo |
| Cuenta | Administrador Maestro · documento `9999999999` · `Orbita2026` |

**Lo siguiente, por orden de urgencia:**

1. 🔴 **Respaldos.** No hay ninguno. `pg_dump` diario + `tar` de `storage/`, con
   copia **fuera de la máquina**. Antes de que entre el primer dato real.
   (`docs/4-despliegue/despliegue-vultr.md` §7.1.)
2. 🔴 **Empujar el commit que el servidor tiene aplicado a mano como parche:**
   `fix(ssr)` en el **frontend** (`angular.json`, `src/server.ts`). En el
   servidor: `git checkout -- angular.json src/server.ts && git pull && npm run build`.
   ✅ El lado de `sst_ws` (`fix(schema)`) ya se reconcilió y desplegó el
   16-sep-2026, junto con el fix de importación de Excel `.xls` (trampa 88):
   el servidor está al día con `origin/master` en ese repo.
3. 🟠 **Ensayo funcional completo en producción**, con un archivo real del SIPAB:
   importar → revisar → asignar → correo → portal de soportes → aceptar →
   cuenta de cobro. **Nada de eso se ha ejecutado nunca en el servidor.**
4. 🟠 **El resumen ejecutivo se inventa el texto** (sin `GEMINI_API_KEY`,
   `mockSummary()` devuelve un párrafo con pinta de análisis). Conseguir clave,
   migrarlo a OpenAI —que ya está pagado— u ocultarlo. §7.7.
5. 🟡 **`pdf.service.js` (líneas 170 y 189)** usa `toLocaleDateString('es-CO')`
   sin zona explícita, como ya hace bien `utils/formato.js`. Hoy no muerde
   porque el servidor está en `America/Bogota`, pero es frágil.
6. 🟡 **`npm run migrate` vuelve a sembrar lo que borramos**: la cuenta cliente,
   tres profesionales inventados y tres tipos de orden con tarifas inventadas.
   Gatearlo por variable de entorno.

---

**Tres cosas antes de tocar nada:**

1. ✅ **La migración de estados YA SE APLICÓ** contra la Neon compartida
   (16-ago-2026, tanda 2, con el visto bueno del equipo). Quedó viva la matriz de
   tres estados, el trigger de EST-06 relajado y las **5 OS** que estaban en
   `EN VERIFICACIÓN` pasaron a `EJECUTADA` con su entrada de auditoría. Se aplicó
   **solo esa parte**, no `npm run migrate` entero: el runner completo además
   corre `seed.sql` y **reescribe el correo y el celular de la cuenta admin del
   cliente con lo que haya en el `.env`**, que es un efecto que nadie pidió.
   Las 23 tablas del `schema.sql` ya existían, así que no había más DDL pendiente.
   El SQL aplicado se extrajo literal de `db/schema.sql` (las dos funciones y el
   bloque `DO $$` de migración).
2. ✅ **Las tres ARL mandan ya sus formatos oficiales prediligenciados**
   (Bolívar y Colmena en la tanda 3, AXA Colpatria en la tanda 4) y ninguna
   necesita ya plantillas genéricas. Los archivos base viven en
   `sst_ws/assets/formatos-arl/`, con su README. La plantilla genérica "Ficha de
   Gestión — AXA" que sigue en Configuración → Formatos **ya no se emite**: el
   formato propio manda sobre ella, y se puede dar de baja.
3. ⚠️ **Casi nada de las últimas cuatro tandas se probó dentro de la app**: no hay
   credenciales de administrador para el asistente. Lo verificado va anotado tanda
   por tanda en §3 ("Deuda de pruebas"); lo demás es lo primero que debería
   mirarse.

**Qué se hizo en la sesión del 16-ago-2026** (todo commiteado en los dos repos):

| Tanda | Qué cambió | Dónde |
|---|---|---|
| Dashboard e Importar | Tabla de recientes cortada en 10 con "Ver todo" y con las columnas de Órdenes; iconos de trazo en los KPI; **Importar acepta varios archivos**; **guardar de a una** (`POST /drafts/:id/confirm`); las **duplicadas ya no se listan**, se avisan con el estado de la OS que ya existe | §3 |
| Ciclo de vida de la OS | **Tres estados**: SIN PROGRAMAR → PROGRAMADA → EJECUTADA. Fuera EN VERIFICACIÓN y CANCELADA. Las órdenes llegan de Importar **ya validadas**. Solo se programa con **todas** las horas repartidas | §3 |
| Modal de asignación y correo | No deja pisar horarios ocupados ni pasarse de horas; fuera el formulario manual y el doble scroll; correo en **HTML con identidad**; `.ics` en **un archivo por franja** | §3 |
| Paginación | 16 tablas de 8 módulos, con helper y componente compartidos | §3 |
| Órdenes de ejemplo | Generador de PDF de AXA y Excel SIPAB con **datos inventados** | §2 punto 8 |
| Errores en cadena de Importar | Editar un borrador ya guardado se rechaza; reintentar no parece fallo; mensajes de error que dicen qué falló | §3 + trampas 29-31 |
| **Tanda 2** · tres correcciones del cliente | `/precuentas` devolvía 400 y no abría (`?estado=undefined`); el paginado empezaba en 25 aunque el pie dijera 10; Empresas y Profesionales abrían **panel lateral** en vez de modal | §3 + trampas 32-34 |
| **Tanda 2** · correo de la pre-cuenta | PRE-04 pasó de texto plano a la **misma maqueta de marca** que el de asignación: total destacado, órdenes incluidas y botón de respuesta | §3 |
| **Tanda 2** · editar en cualquier estado + soportes | `PUT /orders/:id` (nuevo) para corregir una OS ya materializada; el portal público dejó de anunciar éxito cuando el envío falla; **migración de estados aplicada** a la Neon | §3 + trampas 35-36 |
| **Tanda 2** · almacenamiento de soportes | Compresión (**95-96 %** en fotos), nombre interno propio (`acta.pdf`) y **categoría** visible en el visor del administrador | §3 + trampas 37-38 |
| **Tanda 3** · formatos reales de la ARL | El correo de asignación adjunta los **formatos oficiales de Bolívar y Colmena prediligenciados**, uno por franja; `assets/formatos-arl/` + `formatos-arl.service.js` | §3 + trampa 43 |
| **Tanda 3** · la compresión guardaba hojas en blanco | Dos fallos silenciosos de la tanda 2, corregidos y con red de seguridad; las cifras de compresión de la tanda 2 eran falsas | §3 + trampas 40-42 |
| **Tanda 4** · las tres ARL con formato | Llegó el de AXA Colpatria; el de asistencia de Colmena pasó de `.docx` a PDF porque Word descuadraba las casillas | §3 + trampa 46 |
| **Tanda 4** · agenda a medio repartir | Se podía quedar sin poder cambiar de profesional en una orden larga: el guardado de avance existía en el backend pero la UI lo hacía inalcanzable | §3 + trampas 44-45 |
| **Tanda 5** · `/ordenes`: cada cosa en su sitio | Estado solo en "Editar", soportes solo en "Verificar soportes", los tres botones del visor diferenciados (`.btn--danger` nuevo) | §3 |
| **Tanda 5** · el rechazo no avisaba | `POST /orders/:id/reject` solo tocaba la campanita —y solo con ficha enlazada a una cuenta—; ahora manda correo con el motivo y el enlace reabierto | §3 + trampa 47 |
| **Tanda 6** · órdenes de más de 24 h | El tope de un día se aplicaba al total de la orden: una OS de 50 h se creía de 24 y nunca llegaba a PROGRAMADA ("faltan 0 h") | §3 + trampas 49-50 |
| **Tanda 7** · Cuentas de cobro | Renombrada, reorganizada por año/mes, alimentada por la aceptación de soportes y con la generación en cero bloqueada | §3 |
| **Tanda 8** · rechazo por documento | El administrador marca QUÉ se devuelve; el portal abre solo esa casilla, enseña lo ya enviado y **reemplaza** el archivo anterior | §3 + trampas 51-53 |
| **Tanda 8** · importar sin gastar IA | Comprobación previa por huella del archivo y por número de orden en su texto: la orden repetida se aparta al elegirla | §3 + trampa 51 |
| **Tanda 8** · avisos y tamaño | La campanita de soportes abre el visor de archivos (`&vista=soportes`); el máximo por archivo pasó de 25 MB a **4 MB** en importación y soportes | §3 |
| **Despliegue** · producción (2-sep-2026) | ORBITA sale a **https://orbita.jddconsultores.com** sobre un VPS de Vultr en Miami. La base pasa de Neon a un **PostgreSQL local en el propio VPS**; la base de producción nace **vacía** (solo el Administrador Maestro) porque el cliente lo crea todo desde cero; los correos salen de la cuenta del cliente; la landing de Hostinger se queda intacta en el apex y `www`. Dos fallos silenciosos encontrados y corregidos | `docs/4-despliegue/despliegue-vultr.md` + trampas 83-87 |
| **Tanda 18** · logo ORBITA | La plataforma pasó a la marca **ORBITA · Gestión Inteligente**: tres piezas en `.webp` con fondo transparente (vertical, horizontal e isotipo) + `favicon.ico` de 16/32/48. El logo de JD&D **sigue en el repo**: es la marca de la empresa, no la del producto | §3 |
| **Tanda 17** · media tanda sin guardar | El código OS-YYYY-NNNN se repartía con `count(*)+1` sin cerrojo: dos archivos confirmados en paralelo pedían el mismo número y la segunda orden moría con "duplicate key". Ahora va con `pg_advisory_xact_lock` por año y desde el MÁXIMO usado. El motivo del fallo se enseña en cristiano, no con el mensaje crudo del driver | §3 + trampa 67 |
| **Tanda 16** · las 5 correcciones del 20-ago | Inicio navega a `/ordenes?os=<id>` en vez de abrir el drawer (y el drawer se fue); la hora del SIPAB se lee como hora; las horas que el documento no da son obligatorias y se escriben a mano; importar acumula archivos entre selecciones; el aviso de baja confianza se retira al corregir; cada campo del modal solo admite lo suyo (`shared/campos-orden.ts`) | §3 + trampas 64-66 |
| **Tanda 16** · el aviso recarga la vista | Estando ya en Cuentas de cobro, la campanita no navegaba a ninguna parte; ahora el aviso lleva la cuenta en el query param y la tabla se recarga y la señala | §3 + trampa 64 |
| **Tanda 16** · aceptar es del profesional | Fuera el botón de "marcar como aceptada"; ante un rechazo se **rehace** la cuenta y se reenvía. `PATCH /precuentas/:id/estado` ya no admite aceptada ni rechazada | §3 + trampa 65 |
| **Tanda 15** · rol Administrativo | `profesional` → `administrativo` (rename del enum, sin perder cuentas ni permisos); el panel de inicio se bifurca por FICHA enlazada, no por rol | §3 + trampa 61 |
| **Tanda 15** · validación de personas | Nombre, correo, teléfono y documento con reglas reales y en MAYÚSCULAS, compartidas por usuarios y profesionales (`utils/personas.js` / `core/personas.ts`) | §3 |
| **Tanda 15** · perfil y día de corte | "Guardar cambios" del perfil existía sin endpoint; el día de corte ahora avisa por la campanita del mes anterior sin cobrar | §3 |
| **Tanda 14** · Cartera retirada | Fuera la pestaña RPT-06 completa: UI, `GET /reports/cartera`, `PATCH /orders/:id/cartera`, `vw_cartera` y `facturado_en` / `validado_arl_en` / `cartera_marcada_por` | §3 |
| **Tanda 13** · cuentas complementarias | Lo facturado sale de "por cobrar"; el trabajo finalizado tras cerrar la cuenta del mes genera una cuenta complementaria en vez de perderse | §3 + trampa 60 |
| **Tanda 12** · tipo de orden obligatorio | Catálogo real (`sst.tipos_orden`), obligatorio al importar y editable en Órdenes; de él sale el valor hora | §3 + trampa 59 |
| **Tanda 12** · el valor se congela en la orden | `valor_hora_cobro` + `valor_cobro_total` (columna generada): cambiar el catálogo no toca lo ya asignado | §3 |
| **Tanda 11** · papelera de la campanita | Eliminar (en blando) + recortes No leídas / Leídas / Eliminadas, con restaurar; la fila entera es el enlace | §3 |
| **Tanda 11** · el enlace de soportes se cierra | Solo admite carga en la entrega inicial y en la corrección; cada casilla guarda un documento y el nuevo reemplaza al anterior | §3 + trampa 58 |
| **Tanda 10** · estado FINALIZADA | Cierre real del ciclo: EJECUTADA la pone el profesional al subir soportes, FINALIZADA el administrador al aceptarlos | §3 + trampas 56-57 |
| **Tanda 10** · avisos que refrescan | La campanita recarga la bandeja antes de abrir el visor, y "encuesta respondida" lleva a las calificaciones del profesional | §3 |
| **Tanda 9** · la encuesta califica al profesional | Pregunta nueva (ENC-03), correo con la maqueta de marca, observaciones a 500 caracteres y `calificacion_profesional` en BD | §3 + trampa 55 |
| **Tanda 9** · calificación en Profesionales | Columna con órdenes ejecutadas + estrellas del promedio; al pulsarlas, las encuestas de ese asesor con su observación | §3 |
| **Tanda 8** · errores en cristiano | "Error de archivo: File too large" y compañía, traducidos; `core/errores.ts` centraliza el mensaje en las 13 vistas | §3 + trampa 54 |

---

**Para arrancar una sesión nueva basta con decir:**

> *"Continúa con el trabajo pendiente que nos pidió el cliente."*

Eso significa **la tanda del 22-ago-2026**, y lo que hay que hacer es:

1. Leer **`docs/3-planes/plan-peticiones-22-ago-2026.md`**, empezando por su **§0 Dónde
   retomar** — ahí está qué toca ahora, qué comprobar antes de escribir código y
   qué hay que preguntarle al cliente.
2. Volver aquí para el estado general del proyecto y las trampas conocidas (§6).

Si en el futuro esa tanda se cierra entera, lo pendiente vuelve a ser §3
"Pendiente" de este archivo.

---

### 🎯 Las TRES tareas abiertas al cerrar el 26-ago-2026

**Las seis peticiones del cliente están CONSTRUIDAS y migradas** (fases F1-F5 +
los cuatro ajustes del §10 del plan). No queda funcionalidad pendiente de esa
tanda. Lo que queda son estas tres, independientes entre sí — **hay que elegir
por cuál arrancar**:

| # | Tarea | Tipo | Qué la bloquea |
|---|---|---|---|
| **1** | **Ver la tanda funcionando dentro de la app**, con las órdenes de demostración de la tanda 22 (`2-pruebas/ordenes/`, con su README) | operación | **no hay credenciales de administrador** para el asistente. Además hay que crear antes el **catálogo de viáticos** (nace vacío) y marcar los **registros ante Bolívar** |
| **2** | **Cerrar las decisiones abiertas con el cliente**: D-1 a D-5, D-9, D-10 y D-11, más las filas de "lo que hay que llevar al cliente" del §0 del plan | reunión | necesita al cliente. Ninguna bloquea el código, todas cambian el resultado |
| **3** | **Arreglar el desorden de `db/schema.sql`**: `ALTER TABLE sst.borradores_extraccion …` aparece **sobre la línea 498** y la tabla se crea en la **678**, así que `npm run migrate` **sobre una base vacía moriría ahí**. Sobre la base existente no molesta | código | nada — es reordenar el archivo. Es el único trabajo de código pendiente de la tanda |

La 1 es la que más valor da y la que más tiempo lleva sin ayuda del equipo; la 3
es la única que se puede hacer entera sin depender de nadie.

---

## 1. Advertencia: qué documentación creer

| Fuente | ¿Viaja por git? | ¿Confiable? |
|---|---|---|
| `jdd_consultores_app/HANDOFF.md` (este archivo) | ✅ sí | **Sí — fuente de verdad del estado** |
| `jdd_consultores_app/CLAUDE.md` | ✅ sí | Sí (estado por módulo y convenciones) |
| `jdd_consultores_app/.claude/skills/*` | ✅ sí | Sí — revisadas y alineadas con este archivo el 13-ago-2026 |
| `jdd_consultores_app/docs/1-requerimientos/requerimientos-completos.txt` | ✅ sí | Sí — **FRS v1.0, el alcance contratado** |
| `jdd_consultores_app/docs/historico/req_fase_1.txt` | ✅ sí | **No** — era el recorte de la primera entrega. Se conserva solo como registro histórico. |
| `jdd_consultores_app/docs/1-requerimientos/02-frs-detallado.md` | ✅ sí | Mismo sistema, pero con **otra numeración de módulos**. Ante duda mandan los `.txt`. |
| `jdd_consultores_app/docs/{Ordenes,BasesDatos}Ejemplo/` | ❌ no (`.gitignore`) | Documentos **reales** de clientes; se pasan a mano entre equipos (ver §2). Los que empiezan por `ejemplo-` son **generados y con datos inventados** (ver §2, punto 8). |
| `1-cliente-jdd/formatos-arl/` (raíz) | ❌ no (fuera del repo) | Los formatos que entregó el cliente el 22-ago-2026, por ARL y por tipo de actividad. Material de **referencia**: dos de ellos son ejemplos diligenciados con datos reales. Los que la app necesita están **en blanco y versionados** en `sst_ws/assets/formatos-arl/`. Se pasa a mano. |
| `jdd_consultores_app/docs/3-planes/plan-peticiones-22-ago-2026.md` | ✅ sí | **Sí — el tablero de la tanda en curso**: qué se construyó, qué falta y las decisiones pendientes con el cliente. |

**Desde el 13-ago-2026 ya no hay documentación de proyecto fuera de git.** `docs/` y
`.claude/skills/` colgaban de la raíz del monorepo, que no es un repo, así que cada
máquina tenía su copia y divergían: las skills llegaron a contradecir a este archivo
durante semanas. Ahora ambas viven dentro de `jdd_consultores_app/` y un `git pull`
las sincroniza. Las rutas de este archivo son relativas a la raíz del monorepo.

La Fase 1 se entregó: la demo se presentó y **el cliente aprobó continuar el
27-jul-2026**. Estamos en Fase 2 y el alcance vigente son los 12 módulos del FRS.

---

## 2. Sincronizar un equipo nuevo

Dos repos git independientes (la raíz del monorepo no lo es):

| Carpeta | Remoto | Rama |
|---|---|---|
| `sst_ws/` | `github.com/Juanskpc/sst_ws.git` | `master` |
| `jdd_consultores_app/` | `github.com/NicolasPa00/j-d_consultores_app.git` | `main` |

> ⚠️ **22-ago-2026: lo último NO está en la rama por defecto.** Las fases 1-3 de
> la tanda del cliente viven en la rama **`tanda-22-ago-formatos-y-viaticos`**,
> que existe con ese mismo nombre en los DOS repos. En un equipo nuevo:
> `git fetch origin && git checkout tanda-22-ago-formatos-y-viaticos` en cada uno.
> Si se mezcla a `main`/`master`, borrar este aviso.

1. `git pull` en ambos. Verifica que existan `sst_ws/src/modules/billing/`,
   `sst_ws/src/modules/surveys/`, `jdd_consultores_app/src/app/pages/billing/` y
   `jdd_consultores_app/docs/`; si no están, el pull no trajo lo último.
2. `npm install` en ambos.
3. **`sst_ws/.env` está en `.gitignore`**: cada equipo necesita el suyo (hay
   `.env.example`). Mínimo: `DATABASE_URL` (Neon), `JWT_SECRET`, `OPENAI_API_KEY`
   y credenciales SMTP.
4. **La BD Neon es compartida entre equipos** y ya tiene aplicadas todas las
   migraciones. `npm run migrate` es idempotente, así que correrlo no rompe nada,
   pero normalmente no hace falta.
5. Levantar: `cd sst_ws && npm run dev` (**:4000**) y
   `cd jdd_consultores_app && npm start` (**:4001**).
6. **Los documentos de ejemplo NO vienen por git.** Desde el 30-sep-2026 viven en la
   RAÍZ del monorepo, fuera de los dos repos (mapa en `LEEME.md` de la raíz):
   `1-cliente-jdd/` (lo que entregó JD&D: órdenes reales, formatos, facturas de
   Siigo, prefacturas; documentos reales de clientes con razones sociales, NIT y
   hasta la seguridad social de una persona) y `2-pruebas/` (lo que generamos
   nosotros). Si los necesitas en otro equipo, copia esas carpetas a mano;
   **nunca dentro de un repo**.
7. **`1-cliente-jdd/formatos-arl/` tampoco viaja** (desde el 22-ago-2026): son
   los formatos que entregó el cliente por ARL y tipo de actividad, material de
   REFERENCIA, y dos de ellos son ejemplos diligenciados con datos reales. **No
   hace falta para trabajar**: los formatos que la aplicación usa están en blanco
   y sí versionados, en `sst_ws/assets/formatos-arl/`.
8. **Órdenes de ejemplo con datos inventados:**
   `cd sst_ws && node --import tsx scripts/generar-ordenes-ejemplo.mjs`.
   Escribe 8 PDF con el formato de AXA Colpatria en `2-pruebas/ordenes/axa/`
   y 2 Excel SIPAB de Bolívar en `2-pruebas/ordenes/bolivar/`, todos con el prefijo
   `ejemplo-`. Sirven para probar Importar sin tener los documentos reales, que
   no viajan por git. **Ninguna empresa, NIT, persona ni correo de esos archivos
   existe**: por eso sí se pueden compartir y enseñar en una demo.
   Los dos Excel son a propósito distintos: `ejemplo-bolivar-sipab.xlsx` es fiel
   al SIPAB real y por tanto **no trae fecha de vencimiento** (reproduce el
   problema del punto 1 de "Pendiente"); `…-con-vencimiento.xlsx` añade esa
   columna y entra de una pasada, que es lo que sirve para enseñar el flujo.
   Desde el 19-ago-2026 los dos imitan también las **rarezas** del SIPAB real, sin
   las cuales una prueba pasa por casos que el archivo del cliente no tiene: el
   bloque de `Ubicacion Actividad`, las observaciones con el contacto dentro, el
   título de la actividad en su columna, las fechas en los **dos** formatos
   (fecha de Excel y `18/aug/2026`) y una fila medida en UNIDADES.
   Los identificadores salen de un bloque propio (orden `00022001xx`, cronograma
   `13705xx`) para no chocar con el dedup de las órdenes ya cargadas.
9. Abre Claude Code desde la **raíz del monorepo**, no desde una de las dos carpetas:
   así ve los dos proyectos y carga las skills de `jdd_consultores_app/.claude/skills/`
   (aparecen prefijadas, `jdd_consultores_app:jdd-context`).

---

## 3. Estado por módulo

Todo lo marcado ✅ está construido **backend + frontend** y funcionando contra el
backend real. No queda nada mockeado ni ninguna costura de BD sin implementar.

| Módulo | Estado |
|---|---|
| M1 Autenticación y roles (AUTH-01..05) | ✅ |
| M2 Importación y extracción IA (IMP-01..09) | ✅ |
| M3 Estados y auditoría (EST-01..06) | ✅ · ⚠️ **EST-01 y EST-06 divergen del FRS a pedido del cliente**: el ciclo son tres estados (SIN PROGRAMAR → PROGRAMADA → EJECUTADA) |
| M4 Formatos (FOR-01..06) | ✅ · el correo lleva los **formatos oficiales de la ARL prediligenciados**, uno por franja de visita · ⚠️ **falta el formato de AXA Colpatria**: sus OS siguen saliendo con la hoja genérica |
| M5 Asignación y reprogramación (ASG-01..08) | ✅ · salvo ASG-06 (WhatsApp), que el FRS deja en Fase 3 y declara omisible |
| M6 Soportes por enlace público (SUP-01..07) | ✅ · SUP-05 diverge: subir soportes deja la OS **EJECUTADA**, no EN VERIFICACIÓN |
| M7 Verificación y cierre (VER-01..05) | ✅ · la revisión se hace **sobre la OS ya EJECUTADA**: aceptar deja constancia y manda la encuesta, rechazar la devuelve a PROGRAMADA y **avisa al profesional por correo** |
| M8 Encuesta de satisfacción (ENC-01..07) | ✅ · ENC-03 editable desde Configuración → Formatos y encuesta |
| M9 Pre-cuenta de cobro (PRE-01..09) | ✅ · el cierre de mes se dispara **a mano** (no hay cron); CFG-05 avisa de los meses vencidos |
| M10 Reportes (RPT-01..05, 07) | ✅ · dashboard, buscador NL, vencidas, satisfacción, horas, **cobro** y exportación · **RPT-06 (Cartera) retirado** el 19-ago-2026; la pestaña **Cobro** de ago-2026 NO es su vuelta: aquello era un reporte con tres fechas sueltas, esto es un **estado de la orden** con historial y marcado en lote |
| M11 Notificaciones (NOT-01..04) | ✅ correos + campanita interna |
| M12 Configuración | ✅ completo · CFG-01, CFG-02, CFG-03, CFG-04 (tarifas de M9) y CFG-05 |

### CFG-02 · qué quedó construido

Tabla `sst.empresas` + vista `/empresas` (sidebar, entre Pre-cuentas y Profesionales).

- La OS conserva `empresa_nombre` / `nit_nic` como **registro histórico de lo que
  decía el documento de la ARL** y se enlaza por la columna nueva
  `ordenes_servicio.empresa_id` (nullable, `ON DELETE SET NULL`).
- El maestro se derivó de las 33 OS que ya había → **15 empresas, 33/33 enlazadas**.
  La derivación vive en `db/seed.sql`, solo toca filas con `empresa_id IS NULL` y
  es idempotente.
- **Se alimenta sola:** al validar un borrador (`POST /drafts/:id/validate`) se
  resuelve la empresa por NIT → por nombre → alta automática
  (`modules/companies/companies.service.js`).
- Identidad: NIT normalizado = dígitos antes del guion (el DV se descarta porque
  las ARL lo omiten a discreción); nombre normalizado = alfanuméricos en
  mayúscula. Están declarados como columnas generadas y replicados en JS/TS con
  la misma regla.
- Endpoints `/empresas`: listado con conteo de órdenes, ficha con sus últimas 20
  OS, alta/edición/activar-desactivar (admin) y baja. **La baja de una empresa
  con órdenes se rechaza**; para eso está `DELETE /empresas/:id?reasignar_a=<id>`,
  que traspasa las órdenes y borra la ficha (fusión de duplicados, expuesta en la
  ficha de la UI).
- Queda fuera: reasignar **una** OS suelta a otra empresa desde `/ordenes` (hoy
  solo se puede fusionar fichas completas).

### CFG-03 y ENC-03 · qué quedó construido

Pestaña **Configuración → "Formatos y encuesta"** (visible para el rol admin, no
solo para el Maestro: es configuración del negocio, no mantenimiento de la
plataforma).

- CRUD de `sst.plantillas` (`/templates`): nombre, tipo, ARL, orden de impresión,
  activar/desactivar y baja.
- **Decisión: no hay "subir plantilla".** El PDF se dibuja con `pdf-lib` desde la
  OS (`services/pdf.service.js`); un archivo base no tendría quién lo consumiera.
  Lo que se hizo editable es lo que **sí sale impreso**: el título, un
  `encabezado` bajo el título y una `nota_pie` justo encima de las firmas
  (columnas nuevas de la tabla). Si algún día se quiere partir de un PDF
  preexistente, hay que escribir el estampado de campos sobre el archivo, que es
  otro trabajo.
- Una plantilla con PDF ya emitidos **no se puede eliminar** (`documentos_generados`
  la referencia): se desactiva, y así los documentos que ya están en manos de las
  ARL conservan su origen.
- ENC-03: los cuatro enunciados de la encuesta se editan en la misma pestaña.
  Solo cambia la redacción — las dos escalas siguen siendo 1-5 y siguen
  alimentando el promedio de satisfacción, así que las respuestas viejas siguen
  siendo comparables.

### CFG-05 · qué quedó construido

Día de corte en `sst.configuracion → precuenta_dia_corte` (1-28, para que exista
en febrero), editable desde `/precuentas`.

- **No automatiza nada** y es deliberado: el despliegue no tiene cron. Lo que hace
  es que `/precuentas` avise en rojo de los periodos que ya pasaron su fecha de
  corte y siguen sin generarse, que era el riesgo real (un mes sin cobrar por
  olvido). `GET /precuentas/periodos` devuelve ahora `precuentas_generadas` para
  poder distinguirlos.
- Si en algún momento hay cron (o un worker), el disparo automático son ~20 líneas
  sobre `generarPrecuentas()` leyendo esta misma clave.

### Ajuste de RPT-01

`sst.vw_kpis_dashboard` ganó `ejecutadas_mes` (ejecutadas del mes en curso, que es
lo que pide el requisito) y el KPI del dashboard ahora muestra esa cifra con el
rótulo "Ejecutadas este mes". El acumulado histórico (`ejecutadas`) sigue en la
vista porque lo usan los porcentajes por ARL.

### ASG-05, ASG-08 y SUP-07 · lo que faltaba de verdad

**La tabla de estado de este archivo venía con los rangos truncados** (`AUTH-01..04`,
`ASG-01..07`, `SUP-01..05`…), heredados del recorte de la Fase 1. El FRS de
`docs/1-requerimientos/requerimientos-completos.txt` tiene más requisitos por módulo, y los que
sobresalían del rango nunca se habían mirado. Al auditarlos uno a uno:

- Ya estaban hechos, solo sin rastrear: **AUTH-05** (perfil con teléfono y
  especialidad), **IMP-08** (anti-duplicados por ARL+cronograma+secuencia *y* por
  ARL+número de orden), **IMP-09**, **FOR-05** (espacios de firma), **FOR-06**
  (CFG-03), **SUP-06** (`notifyAdmins`), **ENC-06** y **ENC-07**.
- Faltaban: **ASG-08**, **ASG-05** y **SUP-07**. Construidos ahora.

**ASG-08 · el profesional ve sus órdenes.** El cimiento que faltaba era el
vínculo entre la cuenta de acceso y la ficha: `profesionales.usuario_id` existía
desde el primer esquema pero estaba **NULL en las 11 fichas**, porque las fichas
se dan de alta en `/profesionales` y las cuentas en Configuración → Usuarios, y
nada las cruzaba. Ahora el seed lo rellena por correo (solo 1-a-1 por ambos
lados: hay fichas que comparten buzón y enlazar las dos mostraría las órdenes de
un compañero) y el alta/edición de ficha enlaza sola. `GET /orders/mias` acota
por la sesión, **no por un parámetro**: el filtro del listado general acepta
cualquier `profesional_id`. El dashboard se bifurca por rol y le muestra su
agenda, porque la matriz de permisos le niega la vista Órdenes.

**ASG-05 · evento de calendario.** Invitación iCalendar adjunta al correo de
asignación, no la API de Google Calendar: esa exige OAuth por usuario (o cuenta
de servicio con delegación de dominio) y credenciales que el despliegue no
tiene, y solo funcionaría si administrador y profesional usaran cuentas del
mismo dominio Google. El UID es estable por orden y `secuencia_calendario` sube
en cada asignación, de modo que al reprogramar el calendario **mueve** la visita
en vez de dejar dos eventos. El admin que asigna va como organizador y en copia,
que es la otra mitad del requisito.

**SUP-07 · sus envíos anteriores.** `GET /orders/mias` devuelve, por orden, los
archivos ya subidos por el enlace público, y la agenda los lista: así el
profesional comprueba si mandó el acta o solo la asistencia sin buscar el correo.

### ASG-02 · el modal de asignación es ahora una agenda (14-ago-2026)

Solo frontend: `pages/validation/` (modal "Asignar profesional"). **No cambió
ningún endpoint, ni el esquema, ni el contrato de datos**; lo que cambió es cómo
se elige la hora.

Antes había dos campos de fecha/hora para la visita y otros tres para registrar
una franja ocupada, más una lista de texto. Para saber si el profesional estaba
libre había que leer la lista y hacer la cuenta mentalmente. Ahora:

- **Rejilla semanal** de lunes a domingo, de 6:00 a 20:00 en celdas de media
  hora, con navegación por semanas y botón "Hoy". Abre en la semana de la cita
  (o en la de hoy si aún no hay fecha).
- **Tres capas sobre la misma rejilla**: la visita de esta orden (azul), las
  **otras OS ya programadas al profesional** (gris, solo lectura, traídas con
  `GET /orders?profesional_id=`) y sus franjas ocupadas (ámbar; rayadas mientras
  no se guardan). El cruce se ve, ya no hay que deducirlo.
- **Un solo gesto**: arrastrar traza una franja de la visita; un clic simple crea
  una con las horas que falten por repartir (el caso normal, "las 4 h de un
  tirón", es un clic). Hubo un interruptor "Programar visita / Marcar ocupado" y
  se quitó por confuso: dos conceptos para el mismo gesto.
- **La visita ya no es un instante: es un conjunto de franjas.** Ver más abajo.
- Las **ocupaciones** se marcan en el `<details>` "Agregar franjas a mano", que
  además es el camino accesible por teclado y el único que admite minutos
  sueltos (10:15): la rejilla trabaja en medias horas.
- La agenda se dibuja **siempre**, con o sin profesional elegido: las franjas son
  de la orden, no del asesor. Así el modal no cambia de tamaño a mitad de camino.
  Sin profesional no hay disponibilidad que pintar (se avisa en la barra) y el
  botón de asignar sigue deshabilitado.
- La lista de profesionales se estira al alto de la agenda: la columna izquierda
  no aporta alto (su contenido va `position: absolute`), así que el alto de la
  fila lo fija el calendario. Antes la lista medía por su contenido y se quedaba
  corta cuando el modal crecía al cargar la agenda.
- Aviso nuevo: si alguna franja de la visita choca con **otra OS** del
  profesional se advierte, igual que ya se advertía el choque con una franja
  ocupada. Avisa, no bloquea: el administrador puede tener contexto que la
  agenda no refleja.

### ASG-02 · La visita se reparte en franjas (concepto nuevo)

Hasta ahora una OS tenía **un** instante (`ordenes_servicio.fecha_programada`) y
punto. En la práctica una visita se parte: mañana y tarde, o dos días. Eso ya se
puede modelar.

- **BD:** tabla nueva `sst.franjas_visita` (`orden_id`, `fecha`, `hora_inicio`,
  `hora_fin`, con `CHECK hora_fin > hora_inicio`). **`npm run migrate`** ya
  aplicado en la Neon compartida el 14-ago-2026.
- **`fecha_programada` NO desaparece** y no es redundante: de ella cuelgan los
  reportes, la cartera, el periodo de la pre-cuenta y el orden de los listados.
  Vale el **inicio de la primera franja** y la deriva el servidor
  (`POST /orders/:id/assign`), no el cliente.
- **Una OS sin franjas es una OS a la antigua** y todo sigue funcionando: el
  modal, al reprogramarla, sintetiza una franja con su `fecha_programada` y sus
  horas para no arrancar de un lienzo vacío.
- **API:** `POST /orders/:id/assign` acepta `franjas: [{fecha, hora_inicio,
  hora_fin}]` y las **reemplaza en bloque** (reprogramar es volver a decidir la
  visita entera); `GET /orders/:id/franjas` las lee (el modal se abre desde el
  listado de borradores, sin haber pedido la OS completa); `GET /orders/mias` y
  el detalle las devuelven agregadas.
- **Correo:** con más de una franja el cuerpo las lista una a una en vez de dar
  una sola "fecha programada".
- **.ics (ASG-05):** **un VEVENT por franja**, con UID `os-<id>-<n>`. Un único
  evento largo le ocuparía al profesional también las horas del medio, que están
  libres. Al reprogramar con menos franjas que antes, las sobrantes se mandan con
  `STATUS:CANCELLED` y el mismo UID: si no, quedarían vivas en su calendario y se
  presentaría un día que ya no toca.
- **Lo que NO se toca:** `horas_asignadas` (lo contratado con la ARL, que valora
  la pre-cuenta) sigue siendo solo una **referencia** en pantalla — la cabecera
  compara "6 h en 2 franjas · de 6 h asignadas"—, pero no limita lo que se puede
  programar ni se reescribe desde la agenda.
- **Límite conocido:** una **pre-asignación sobre un borrador** (OS todavía sin
  materializar) solo guarda la fecha de inicio, no las franjas; el pie del modal
  lo dice. Es coherente con lo que ya pasaba: al validar el borrador, la OS nace
  SIN PROGRAMAR y ni el profesional ni la fecha del borrador se copian.

En el frontend, las franjas viven en el signal `franjasVisita` y **no tocan la BD
hasta pulsar "Asignar profesional"**, igual que las ocupaciones. Dos franjas de
la misma visita no pueden solaparse (se rechaza con aviso); cruzarse con la
agenda del profesional u otra OS suya solo **advierte**.

### Ajustes de `/ordenes` (15-ago-2026)

- **Los modales escalan con la pantalla.** Eran fijos (720 / 940 / 1100 px) y en
  un monitor de 27" se veían perdidos en el centro. Ahora
  `width: min(calc(420px + 38vw), 1400px, 100vw - 2rem)` (y sus variantes
  `--wide` y `--agenda`): el término en `vw` da la escala, el tope evita líneas
  de texto interminables y el tercer término respeta los portátiles. A partir de
  1400 px de viewport, "Datos de la orden" pasa a **tres columnas** en vez de
  estirar cada campo.
- **Los soportes del profesional se ven en el detalle**, no solo tras el icono
  del clip de la fila —que además únicamente aparece cuando ya hay archivos, así
  que sin conocerlo no había forma de saber si habían llegado—. La tarjeta lista
  cada archivo y al pulsarlo abre el visor ya posicionado en él
  (`openVerify(order, id)`).
- **Aviso de ARL sin formatos** (ver trampa 17): en el modal de asignación antes
  de enviar, y en el toast después si `formatos_generados` llega en 0.
- **Cómo se escriben fechas y horas de cara al usuario: `sst_ws/src/utils/formato.js`.**
  Horas en 12 h con AM/PM (`08:00 AM`, `02:00 PM`), fechas como `vie 14 ago 2026`
  y cantidades de horas como `4`, `4 y 30 min` o `45 min` — nunca `4.00`. Lo usan
  el correo de asignación, la invitación .ics y los formatos PDF: son la misma
  visita contada por tres canales y tenían que decir la hora igual escrita.
  El PDF además ganó la zona horaria, que no tenía (`toLocaleString` a secas usa
  la del proceso: en un servidor en UTC imprimía el acta con cinco horas de más).
  **La pre-cuenta (M9) queda aparte a propósito**: ahí las horas son una cantidad
  que se multiplica por una tarifa, no un horario, y van en una columna numérica.

### Dashboard e Importar (16-ago-2026)

**Dashboard.**

- "Órdenes recientes" se corta en **10 filas** con botón **"Ver todo" → `/ordenes`**
  y una nota al pie de cuántas quedan fuera. Listaba las 200 que devuelve el
  endpoint y se había convertido en un segundo listado de Órdenes.
- Las columnas son ahora **las mismas de Órdenes** (#, NIT, razón social con el
  profesional debajo, ARL, horas, fecha de vencimiento con los días que faltan,
  confianza y estado), con las mismas píldoras y umbrales. **Las acciones no se
  replican**: aquí es consulta, y para operar está "Ver todo".
- Los KPI dejaron los **emoji** por SVG de trazo iguales a los del sidebar (los
  emoji los dibuja el sistema operativo y cambiaban entre Windows, Mac y Android).
  El icono es una clave (`orders`/`calendar`/`clock`/`check`/`search`) que pinta
  un `ng-template` compartido por los dos paneles (admin y profesional).

**Importar.**

- **Varios archivos a la vez.** Cada archivo abre **su propio lote**: un lote =
  un archivo no es un capricho del cliente, `lotes_importacion` guarda un solo
  `nombre_archivo`/`url_archivo` y la vista previa compara cada orden contra su
  documento. Se procesan en paralelo y **un archivo que falla no tumba a los
  demás**: los fallos se acumulan en un aviso aparte con el nombre de cada uno.
  Con más de un archivo aparece la columna "Archivo" en la tabla.
- **Guardar de a una** (`POST /drafts/:id/confirm`, endpoint nuevo). Es la misma
  transición que el confirm del lote (PENDIENTE_REVISION → PENDIENTE_VALIDACION)
  con la misma regla de fecha de vencimiento. Al guardarla, la fila desaparece de
  la vista previa; el botón de abajo pasó a llamarse **"Guardar todo en Órdenes"**
  y solo confirma los lotes que aún tienen filas.
- **Las duplicadas ya no se listan.** Se descartan del procesamiento y se avisan
  arriba, con el **estado de la OS que ya existe**: código, estado, profesional y,
  sobre todo, si está **deshabilitada** — el caso que más confunde, porque la OS
  existe pero no aparece en la bandeja y el reflejo es volver a importar el
  archivo. Además salta un toast al terminar la extracción. Datos nuevos en
  `GET /imports/:id` (`duplicado_codigo`, `duplicado_estado`,
  `duplicado_deshabilitado`, `duplicado_profesional`).
- El modal se llama **"Revisión de orden"** (era "Revisar extracción").
- **Responsive del documento.** El modal pasó a `dvh` (en móvil `100vh` incluye la
  franja de la barra de direcciones, así que el pie y parte del documento caían
  fuera de la pantalla), las filas del split se miden en `1fr` en vez de `50%`, y
  la cabecera ofrece **"Abrir aparte"**. Esto último es lo que de verdad resuelve
  el problema: el visor de PDF incrustado **no recibe los gestos táctiles** (ni en
  un móvil ni en el modo responsive de las DevTools) y en Android ni se renderiza.
  Con puntero grueso se muestra además un aviso dentro del panel.

### Ciclo de vida de la OS: tres estados (16-ago-2026)

A pedido del cliente, EST-01 se recortó. Los estados son ahora:

| Estado | Cuándo |
|---|---|
| **SIN PROGRAMAR** | No tiene responsable ni horario completo. Es como nace. |
| **PROGRAMADA** | Tiene profesional **y** franjas que cubren TODAS las horas. |
| **EJECUTADA** | El profesional subió los soportes. |
| *(Deshabilitada)* | No es un estado de la OS: es el soft-delete del borrador. |

**Qué se fue y qué pasó con lo que colgaba de ello.**

- **EN VERIFICACIÓN** ya no existe. Subir soportes (SUP-05) deja la OS
  **EJECUTADA** directamente. **La revisión del administrador NO desapareció**:
  VER-01/02 se hacen ahora sobre la orden ya ejecutada — aceptar deja constancia
  en la auditoría y dispara la encuesta (ENC-01), rechazar la devuelve a
  PROGRAMADA con motivo obligatorio y reabre el enlace de carga. `POST
  /orders/:id/verify` dejó de cambiar el estado; solo registra la aceptación.
- **CANCELADA** ya no existe y `POST /orders/:id/cancel` se eliminó. Una orden
  que la ARL anula se **deshabilita** desde la bandeja.
- Los dos valores **siguen en el enum `sst.estado_orden`**: Postgres no permite
  quitar valores de un tipo enumerado. Simplemente ya no se alcanzan.
- **Divergencias del FRS, asumidas:** EST-01 (lista de estados), SUP-05 (destino
  del upload) y EST-06 (prohibía salir de EJECUTADA; ahora se admite la vuelta a
  PROGRAMADA, que es el rechazo). El trigger `fn_bloquear_regresion_ejecutada`
  sigue bloqueando cualquier OTRO retroceso desde EJECUTADA.

**Las órdenes llegan validadas.** Confirmar en Importar (`POST /drafts/:id/confirm`
y `POST /imports/:id/confirm`) **materializa la OS** en SIN PROGRAMAR en vez de
dejar el borrador en PENDIENTE_VALIDACION. La revisión de fondo ya se hizo campo
por campo en la vista previa; pedir un segundo "validar" en la bandeja era pedir
dos veces lo mismo. La lógica vive en `materializarOrden()`
(`drafts.routes.js`), compartida con la validación manual, que se conserva para
los borradores heredados. En `/imports/:id/confirm` **cada orden va en su propia
transacción**: en un SIPAB de 40, una que choque no puede tumbar a las otras 39.

**Las pestañas de Órdenes son los estados**: Todas · Sin programar · Programadas
· Ejecutadas · Deshabilitadas.

**Migración incluida en `db/schema.sql`** (idempotente): las OS que estaban EN
VERIFICACIÓN pasan a EJECUTADA con su entrada de auditoría y su
`fecha_ejecucion`; si no, quedarían en un estado sin transiciones válidas. Las
CANCELADA históricas **no se tocan**: son un hecho del pasado.

### Modal de asignación: correcciones (16-ago-2026)

- **Un horario ocupado ya no se puede ni empezar a marcar.** Antes se dejaba
  trazar encima y se avisaba al final, cuando el usuario ya creía haberlo
  programado. Ahora `ocupacionEn()` es la fuente única para tres cosas: no dejar
  empezar el trazo, **recortarlo** para que muera justo antes de lo ocupado, y
  rechazar la franja si aun así se cuela. Cuenta tanto la agenda del profesional
  como las visitas de sus otras OS.
- **No se pueden asignar más horas de las que tiene la orden.** El tope es duro
  en los dos lados: el trazo se recorta al llegar al límite y `POST
  /orders/:id/assign` rechaza un total mayor que `horas_asignadas`. La pre-cuenta
  (M9) valora esas horas, así que programar de más es trabajo que nadie factura.
- **Menos horas de las contratadas ⇒ la OS NO pasa a PROGRAMADA.** Se guarda el
  avance (profesional + franjas), la orden sigue SIN PROGRAMAR, **no se generan
  formatos y no se manda correo**. La cabecera del modal dice cuánto falta y el
  botón de asignar está deshabilitado hasta cuadrar.
- **Se quitó el tooltip de hora** al pasar el ratón sobre los bloques.
- **Se quitó "Agregar franjas a mano"** entero, con su formulario de ocupaciones.
  Las ocupaciones se dan de alta en `/profesionales`, que es donde vive la agenda
  del asesor; desde el modal solo se pueden **liberar**.
- **Un solo scroll.** `.agenda__scroll` tenía `max-height: 46vh` + `overflow:
  auto`, así que dentro del panel —que ya se desplaza— aparecía un segundo scroll
  vertical. Ahora la rejilla se dibuja entera y solo queda el desplazamiento
  horizontal de la semana. Contrapartida: la cabecera de días deja de quedarse
  pegada arriba.

### Correo de asignación: HTML con identidad (16-ago-2026)

- **`services/email-layout.service.js`** (nuevo): maqueta de marca reutilizable
  (`correoHtml`, `parrafo`, `tablaDatos`, `filaDato`, `bloqueLista`,
  `bloqueTotal`, `bloqueAviso`, `boton`, `enlaceCrudo`). Tablas y estilos **en línea**, sin
  `<style>`, sin clases y sin recursos externos: Gmail descarta lo primero y
  bloquea lo último. El texto plano se conserva íntegro en paralelo.
- **`.ics`: un archivo por franja.** Se confirmó lo que este archivo daba por
  sospecha: con dos VEVENT en un mismo adjunto, Gmail pinta **solo el primero**
  (`… (1/2)`) y la segunda mitad de la visita nunca llega al calendario. Ahora
  `construirInvitaciones()` devuelve un `.ics` por franja
  (`OS-2026-0034-1de2.ics`); los UID no cambian, así que reprogramar sigue
  moviendo cada evento y cancelando los sobrantes.

### Paginación de las tablas (16-ago-2026, noche)

Las tablas se estiraban sin límite y la página perdía el pie de acciones. Ahora
todas paginan **en cliente**: el backend ya devuelve el listado completo (acotado
a 200 en `/orders`), así que paginar aquí no cuesta una petición más y responde
al instante. El día que un listado no quepa en memoria se cambia por paginación
de servidor sin tocar los componentes: lo que consumen es `visibles()`.

**Dos piezas compartidas, ninguna vista con lógica propia:**

- **`shared/paginacion.ts`** · `paginar(origen, tamaño)` envuelve una señal de
  lista y devuelve `visibles`, `total`, `desde`, `hasta`, `paginaActual` y la
  navegación.
- **`shared/paginador/`** · el pie con el rango, los números y el selector de
  filas (10/25/50/100). Se monta debajo del `.table-wrap`.

**La página vigente se acota AL CALCULAR, nunca escribiendo la señal.** Es lo que
evita el fallo clásico de las paginaciones en cliente: filtrar estando en la
página 7 dejaba la tabla en blanco porque el resultado ya solo tenía 2 páginas.
`paginaActual()` siempre devuelve una página que existe, sin efectos ni
escrituras cruzadas — y como la página *pedida* se conserva, quitar el filtro
devuelve al usuario donde estaba.

**Todas arrancan en 10 filas** (16-ago-2026, tanda 2). Antes cada vista elegía su tamaño
inicial —25 en casi todas, 12 en los desgloses por mes— y ninguna coincidía con
lo que anunciaba el pie; ver más abajo "Filas por página: lo que el pie decía y
lo que la tabla hacía". El tamaño inicial ya no se pasa por parámetro: es
`TAMANOS_PAGINA[0]`, la primera opción del selector.

En Órdenes e Importar la columna `#` numera **en global** (`pag.desde() + i`), no
desde 1 en cada página. Filtrar, buscar o cambiar de pestaña reinicia la página.

**Los desgloses de Informes también se paginan.** En la primera pasada se
dejaron fuera por "agregados acotados" y **era un juicio equivocado**: "por
profesional" crece con el equipo y "por mes" con el rango que elige el usuario
(en Horas, tres años son 36 filas). Solo quedan sin paginar los que tienen un
tamaño **estructural**: "por ARL" son las tres ARL y la distribución de notas son
los cinco valores de la escala.

**Lo que NO se paginó, a propósito:** el detalle de una pre-cuenta es un
**documento con `<tfoot>` de totales** y partirlo separaría la itemización de su
total justo cuando hay que aprobarla; el histórico de estados y los soportes de
una orden son unas pocas filas dentro de un modal; la matriz de Roles y permisos
es de tamaño fijo; el gráfico de barras de satisfacción por profesional no es una
tabla. La tabla de "Órdenes recientes" del dashboard ya estaba acotada a 10 con
"Ver todo".

**Cada carga reinicia su tabla.** En Informes los filtros los resuelve el
servidor, así que cada recarga trae una lista distinta: el reinicio va en el
`next` de cada loader, no solo al cambiar de pestaña. Sin eso, ajustar el umbral
de "Vencidas" estando en la página 3 dejaba al usuario en un tramo que no había
pedido.

### Importar: la cadena de errores del 16-ago (corregida)

El cliente reportó varios errores encadenados al guardar dos órdenes. Reconstruido
desde la BD, el origen era **uno solo**: se editó un borrador que **ya se había
guardado**, y el sistema lo aceptó sin efecto.

- `PUT /drafts/:id` escribía en `metadatos_extraccion` aunque la OS ya estuviera
  materializada. La OS ya no lee ese JSON, así que la corrección se perdía en
  silencio (quedó la prueba: el borrador con `@udenar.com` y `OS-2026-0035` con
  `@gmail.com`). **Ahora responde 409** diciendo en qué OS seguir editando, y la
  vista previa quita la fila.
- Reintentar guardar la fila devolvía **400** "ya no está pendiente de revisión".
  Ahora responde **200 `ya_estaba: true`** con el código de la OS: la fila se
  quita igual y se avisa que no se duplicó.
- "Guardar todo" con un lote ya guardado devolvía **400** y hacía fracasar el
  envío completo. Ahora responde 200 con `ya_guardadas` y el frontend cuenta
  aparte lo guardado y lo que ya estaba.
- **Los mensajes de error eran inservibles.** `middleware/error.js` traduce ahora
  23503 / 23502 / 23514 con el nombre del campo en castellano, registra la
  restricción exacta en el log y, en los 500, devuelve una **referencia corta**
  (`ref A3F9K2`) que también queda en el log del servidor.

**Sin resolver:** el cliente vio además un error de llave foránea que **no se
pudo reproducir**. `materializarOrden` con sus datos exactos no falla y ninguna
FK de ese camino encaja. Si reaparece, el log del backend ya imprime
`[error 23503] <restricción> · <tabla> · <detalle>`: con eso se cierra.

### Tres correcciones del 16-ago-2026 (tanda 2)

Reportadas por el cliente en la misma tanda. Las tres estaban en piezas
**compartidas**, así que ninguna era del módulo donde se vio.

**1 · `/precuentas` no abría: 400 en el listado.** La petición salía como
`?periodo=undefined&profesional_id=undefined&estado=undefined`. La causa es una
trampa de `URLSearchParams`: **no omite las claves cuyo valor es `undefined`, las
serializa con el texto literal `"undefined"`**. Eso llega al backend como un
filtro real, entra al `WHERE`, y contra la columna uuid Postgres devuelve `22P02`
→ 400 "Valor no válido en la solicitud". Con la pantalla sin datos no se podía ni
revisar el módulo.

- **Frontend (la causa):** `core/api.service.ts` arma ahora las cadenas de
  consulta con `queryString()`, que descarta `undefined`, `null` y `''` antes de
  construir la URL. Se aplicó a **las siete** llamadas que las armaban a mano
  (pre-cuentas, encuestas y sus estadísticas, empresas, cartera, vencidas y
  órdenes), no solo a la que falló: el fallo era del patrón, no del endpoint.
- **Backend (defensa):** `GET /precuentas` ignora los valores vacíos y los
  literales `"undefined"`/`"null"`. Un filtro ausente es *sin filtrar*, nunca un
  filtro con basura.

**2 · Filas por página: el pie decía 10 y la tabla mostraba 25.** Cambiar a 25 y
volver a 10 lo arreglaba; al abrir, no. Eran dos fallos superpuestos:

- El `<select>` del paginador se ataba con `[value]="pag().tamano()"`. En Angular
  ese binding se aplica **antes** de que el `@for` cree las `<option>`, así que el
  navegador no encontraba el valor y se quedaba mostrando la primera opción (10)
  mientras la tabla paginaba de 25 en 25. Ahora la opción vigente se marca con
  `[selected]` en cada `<option>`, que sí sobrevive al orden de render.
- El tamaño inicial real era 25. Ahora `paginar()` arranca en `TAMANOS_PAGINA[0]`
  = **10** y ninguna vista pasa el parámetro.

Si algún día una vista necesita un tamaño fuera de la lista estándar, el selector
lo añade solo (`tamanos()` en `paginador.ts`): sin eso volvería a enseñar un
número que no es el que la tabla usa.

**3 · Empresas y Profesionales: los paneles laterales pasaron a modales.** El
alta, la edición y la ficha de `/empresas` y el formulario de `/profesionales`
eran `.drawer` deslizantes desde la derecha; el resto de la aplicación
(pre-cuentas, órdenes, importación) usa el **diálogo centrado** `.modal`. Ahora
las cuatro usan el mismo: `.modal-backdrop` + `.modal` con `__head`/`__body`/
`__footer`, y el filete de marca superior que `styles.scss` ya pinta con
`.modal::before`. La ficha de empresa aprovecha el ancho para poner sus datos en
dos columnas. **El único drawer que queda** es el del dashboard, que está oculto
desde la entrega de Fase 1.

### Correo de la pre-cuenta: la misma maqueta que el de asignación (16-ago-2026, tanda 2)

`PRE-04` salía en **texto plano** mientras el de asignación ya iba con la
identidad de la casa. El profesional recibe los dos y no tiene por qué reconocer
solo uno como nuestro, así que ahora comparten `email-layout.service.js`:
cabecera azul, tabla de datos, botón y pie.

- **`bloqueTotal(etiqueta, valor, nota)`** (nuevo en la maqueta): la cifra en
  grande, porque es el dato por el que se abre ese correo. La `nota` es el
  desglose que la sostiene ("12 órdenes · 38 h 15 min").
- **`bloqueFranjas` pasó a llamarse `bloqueLista`**: ya no es solo para las
  franjas de una visita, también lista las órdenes incluidas en la pre-cuenta.
- **El listado se corta en 8 órdenes** y remite al PDF adjunto para el resto. Un
  profesional con treinta visitas recibiría si no un correo de tres pantallas, y
  el detalle valorado orden por orden ya va adjunto (PRE-03).
- **`horasConUnidad()`** en `utils/formato.js`: `horasTexto` devuelve "4" a secas
  porque siempre va bajo una etiqueta "Horas", pero suelto dentro de una línea de
  listado ese "4" no se entiende — y "4 y 30 min h" tampoco. Da `4 h`,
  `4 h 30 min`, `45 min`.
- **La fecha de cada orden se arma sin convertir zonas.** `fecha_ejecucion` es
  `DATE` y el driver la entrega como un `Date` a medianoche **local del proceso**:
  pasarla por un formateador con zona horaria la correría un día en un servidor
  en UTC y la visita del 1 de agosto aparecería fechada el 31 de julio, fuera del
  periodo que se está cobrando.

**Siguen en texto plano** los correos de `auth` (recuperación de contraseña) y el
de la encuesta de satisfacción (M8): no se tocaron en esta tanda.

### Editar una OS en cualquier estado · EST-05 (16-ago-2026, tanda 2)

El lápiz de la bandeja solo aparecía mientras el borrador seguía **sin validar**.
En cuanto la OS existía, un dato mal leído por el OCR se quedaba dentro para
siempre — y eso es justo cuando se descubre, al ir a llamar al contacto. Ahora se
edita en **cualquier estado**, incluida una OS EJECUTADA.

- **`PUT /orders/:id`** (nuevo, admin). Lista blanca de 23 columnas; el resto
  tiene dueño: `estado` se mueve con `POST /:id/status` (valida la transición y
  deja auditoría) y el profesional con `POST /:id/assign` (regenera formatos y
  reenvía el correo). Un UPDATE plano se saltaría las dos cosas.
- **Editar no mueve el ciclo de vida.** Una OS EJECUTADA sigue EJECUTADA.
- **Sí se recalcula el enlace con el maestro de empresas (CFG-02)**: corregir el
  NIT o la razón social suele ser precisamente lo que arregla una OS colgada de
  la ficha equivocada.
- **La identidad no puede quedar vacía**: se exige `numero_orden`, o bien
  `codigo_cronograma` + `secuencia`. Sin eso la OS no se reconoce contra el
  documento de la ARL ni se detectan duplicados.
- **El formulario lee la OS, no el borrador.** `abrirDetalle` pide
  `GET /orders/:id` y superpone los valores vigentes: el
  `metadatos_extraccion` del borrador es lo que leyó la IA el día de la
  importación y, tras una corrección, deja de ser cierto. La confianza por campo
  sí se conserva del borrador, porque es de la extracción, no del dato.
- **`utils/parseo.js`** (nuevo): `parseNumeroCO`/`parseFechaCO` salieron de
  `drafts.routes.js` para que la materialización y la edición conviertan igual.
  Si divergieran, el mismo "588.560,00" quedaría guardado como dos números
  distintos según por dónde entrara.
- El listado trae `o.empresa_nombre AS os_empresa_nombre` y la fila lo prefiere:
  sin eso, corregir la razón social no se veía en la bandeja.

### El portal de soportes anunciaba un éxito falso (16-ago-2026, tanda 2)

Dos fallos distintos que se sumaban, y el segundo tapaba al primero:

1. **La transición estaba prohibida en la BD.** `PROGRAMADA → EJECUTADA` daba
   `Transición de estado inválida` porque la Neon tenía todavía la matriz de
   cinco estados. Se resolvió aplicando la migración (ver §0, punto 1).
2. **El portal daba por bueno el envío igualmente.** La condición era
   `@if (!sent() && !error())` para el formulario y `@else` para el banner de
   éxito, así que **cualquier error caía en el `@else`** y el profesional veía a
   la vez el mensaje del servidor y un "Soportes enviados con éxito · Estado:
   EJECUTADA" que era mentira: se iba convencido de haber entregado. Ahora el
   banner se pinta solo con `sent()`, el formulario sigue en pantalla tras un
   fallo de envío (los archivos siguen elegidos, reintentar es lo razonable) y un
   token inválido no enseña formulario porque la orden nunca cargó.

### Soportes: compresión, nombres propios y categoría (16-ago-2026, tanda 2)

El grueso del almacenamiento en producción son **actas fotografiadas con el
móvil y escaneos**: 2-6 MB por archivo, tres por visita, decenas de visitas al
mes. Además llegaban con el nombre del móvil (`IMG_20260815_142233(1).jpg`), que
no le dice nada a quien revisa y mete símbolos raros en la clave de S3.

**Compresión — `services/compress.service.js`.**

> 🩹 **Corregido el 16-ago-2026 (tanda 3).** La versión de la tanda 2 **guardaba
> los archivos en blanco** y las cifras de abajo eran otras, mucho mejores y
> falsas. Ver "Dos formas de guardar una hoja en blanco" más abajo. Ningún
> soporte real se perdió: los 3 que habían pasado por ahí eran PDF y tomaron la
> ruta de reescritura, que es intacta.

Medido sobre los documentos reales del cliente, ya con el arreglo:

| Entrada | Antes | Después | Ahorro | Vía |
|---|---|---|---|---|
| Foto 2449×1567 desde el móvil | 845 KB | 33 KB | **96 %** | imagen recomprimida |
| PDF de "escanear a PDF" (foto por página) | 1,63 MB | 77 KB | **95 %** | páginas rasterizadas |
| PDF ya escaneado y optimizado (2 pág.) | 517 KB | 517 KB | 0 % | reescritura de estructura |
| PDF vectorial (formato de la ARL) | 169 KB | 169 KB | 0 % | se queda el original |

Lo que de verdad pesa **son las fotos**, sueltas o metidas en un PDF por la app
de escanear del móvil. Un PDF que ya venía optimizado no da nada, y está bien:
la alternativa sería estropearlo.

- **Nunca se guarda algo más grande ni peor que el original.** Rasterizar un
  escaneo ya comprimido lo **engorda entre un 4 y un 8 %**, y a un PDF vectorial
  le quita además el texto seleccionable, así que cada estrategia se mide y solo
  gana si de verdad recorta. Rasterizar exige un ahorro mínimo del **25 %** para
  aceptar ese peaje, y ni se intenta por debajo de 300 KB.
- Imágenes: lado mayor a 2000 px y JPEG q72 (un PNG de cámara sale como JPEG:
  no hay transparencia en la foto de un acta).
- **Ante cualquier fallo se guarda el archivo tal como llegó.** Un soporte es
  prueba de una visita; perderlo por optimizar sería absurdo.
- ⚠️ **`@napi-rs/canvas` pasó a ser dependencia DIRECTA de `sst_ws`.** Ya se
  instalaba, pero como dependencia *opcional* de `pdfjs-dist`, es decir sin
  garantía de estar en producción. El servicio la carga tarde y, si no está, se
  desactiva sola y guarda sin comprimir — pero entonces no habría compresión
  ninguna, así que conviene comprobar tras el despliegue que el log dice
  `[soportes] … % menos`.
- Coste: ~1,1 s por un PDF de 1,6 MB con dos páginas-foto (la rasterización es
  lo caro); las imágenes sueltas van en décimas de segundo.

**Dos formas de guardar una hoja en blanco (16-ago-2026, tanda 3).** La
compresión de la tanda 2 producía archivos diminutos, perfectamente válidos y
**vacíos**. Dos causas independientes, las dos del mismo tipo:

1. `new Image(); img.src = buffer` de `@napi-rs/canvas` **no decodifica a
   tiempo**. El alto y el ancho quedan disponibles enseguida —así que todo
   parecía ir bien y hasta se escalaba correctamente— pero los píxeles aún no
   están cuando llega el `drawImage`. Toda foto salía como un rectángulo blanco.
   Se arregla con `await loadImage(buffer)`.
2. `getDocument()` sin `standardFontDataUrl`. Fuera del navegador pdf.js no tiene
   de dónde sacar las 14 fuentes estándar del formato, así que **rasterizaba los
   PDF sin su texto**: un acta escrita a máquina se convertía en una hoja de
   rayas. Se resuelve apuntando a `pdfjs-dist/standard_fonts/`, resuelto con
   `createRequire` y no por ruta relativa.

Las dos daban 0 % de tinta medida sobre el resultado, y ninguna lanzaba error.
Por eso ahora hay una **comprobación explícita de que el resultado no salió en
blanco**: si la imagen recomprimida no tiene tinta se descarta y se guarda el
original, y si la primera página rasterizada sale en blanco teniendo contenido se
aborta el rasterizado entero.

⚠️ **Al medir compresión, medir la TINTA, no solo los bytes.** Un 99 % de ahorro
en un acta escaneada es sospechoso, no una buena noticia.

**Nombres — `services/soportes.service.js`.** El nombre lo pone el sistema:
`acta.pdf`, `asistencia.pdf`, `evidencias.jpg`, y `evidencias-2.jpg` para el
segundo de la misma casilla. La extensión sale del mime **final**, después de
comprimir, o el visor (que elige `<iframe>` o `<img>` por el tipo) mentiría. El
nombre del usuario ya no llega a la clave del objeto. `nombre_original` se
conserva aparte para poder decirle al profesional cuál de los suyos repetir — y
se **decodifica**: busboy interpreta el `filename` como latin1, así que
`simbolos ¿?¡!.pdf` se guardaba como `simbolos Â¿?Â¡!.pdf`.

**Categoría.** Los archivos viajan en un campo POR CASILLA (`acta`,
`asistencia`, `evidencias`) en vez de un montón anónimo en `files`, que es como
se perdía la clasificación. El campo `files` se mantiene como cajón de
compatibilidad → categoría `otros`: una pestaña del portal abierta desde antes
del cambio sigue enviando por ahí. El visor del administrador enseña **qué es**
cada documento (etiqueta grande) y con qué nombre se guardó (pastilla
monoespaciada), y `GET /orders/:id/supports` los devuelve **ordenados por
categoría** —acta primero, que es la que decide si la visita se da por buena—
en vez de por hora de subida.

**Migración aplicada** a la Neon: `archivos_soporte` ganó `categoria`,
`nombre_archivo` y `tamano_original_bytes`. Los **35 soportes ya existentes**
quedan con categoría NULL y se muestran como "Sin clasificar"; no se
reclasifican porque no hay forma de saber cuál era cuál.

### FOR · El correo de asignación lleva los formatos REALES de la ARL (16-ago-2026, tanda 3)

Hasta ahora el profesional recibía hojas genéricas dibujadas por la plataforma
(`sst.plantillas` + `pdf.service.js`). Servían para comprobar que el correo traía
adjuntos, pero **no para radicar**: lo que la ARL acepta es SU formato, con su
membrete y su código de forma. Ahora se abre el formato en blanco que entrega la
ARL y se le escriben encima los datos que la orden ya conoce.

**Dónde viven.** `sst_ws/assets/formatos-arl/`, versionados en git (son
formularios vacíos de la ARL, no documentación de clientes) con un `README.md` al
lado. Sin ellos el despliegue no genera nada. Los ejemplos diligenciados que
sirvieron para mapear las casillas **no** están ahí: llevan nombres, cédulas y
firmas de asistentes reales y siguen fuera de git, en `documentos/`.

| ARL | Formato | Tecnología |
|---|---|---|
| Bolívar | Registro de Asistencia · FORMA AT-028 | campos AcroForm |
| Bolívar | Seguimiento de Reuniones y Actividades · Forma AT-031 | campos AcroForm |
| Colmena | Registro de asistencia · PSP-F-006 | texto dibujado por coordenadas |
| Colmena | Evaluación Sesión de Capacitación · PSP-F-010 | texto dibujado por coordenadas |
| AXA Colpatria | Formato Registro Listado de Asistencia | texto dibujado por coordenadas |

**Las tres ARL quedaron cubiertas** (tanda 4, 16-ago-2026). Ya no hay ninguna
cayendo en la hoja genérica, así que la plantilla "Ficha de Gestión — AXA" que
sigue viva en Configuración → Formatos ya no se emite y se puede dar de baja.

**Qué se rellena y qué no.** Va prediligenciado todo lo que la OS ya sabe
—empresa, NIT, dirección, teléfono, correo, ciudad, fecha, horario, horas, tema,
profesional y su cargo, contacto de la empresa, aliado estratégico— y queda
**intacto** todo lo que solo existe después de la sesión: temas desarrollados,
compromisos, observaciones, próxima reunión, la lista de asistentes y las firmas.
Rellenar eso sería inventarse el acta de una visita que aún no ocurrió.

**Un juego de formatos POR FRANJA.** Una visita partida en dos días son dos
sesiones, cada una con su fecha, su horario, sus horas y su propia lista de
asistentes; los adjuntos salen como `asistencia-1.pdf`, `asistencia-2.pdf`… y sin
sufijo cuando hay una sola. Tope de **8 juegos** por correo. Sin franjas (se
puede asignar profesional antes de cerrar la fecha) sale un juego con las
casillas de fecha y horario en blanco: en el papel un hueco se rellena a
bolígrafo, una fecha inventada no se puede corregir.

**Decisiones que costaron descubrirlas:**

- Los PDF de Bolívar **no llegan vacíos**: arrastran `PECAT` en el plan y el
  nombre y código de aliado de la última vez que alguien los usó. Se limpian
  todos los campos antes de escribir. Esos tres valores pasaron a
  `sst.configuracion → aliado_estrategico` (`{nombre, codigo_bolivar,
  plan_bolivar}`), ya aplicado en la Neon, para que el formato siga saliendo como
  hasta ahora pero sea editable sin tocar código.
- **Los campos se dejan de solo lectura, no se aplana el PDF.** Así el
  profesional todavía puede escribir a máquina el resto si prefiere no hacerlo a
  mano, pero no puede alterar sin querer lo que la orden ya fijó.
- **Las casillas son estrechas de verdad** — la de "De:" del horario mide 33
  puntos, donde `08:00 AM` a 8 pt no cabe, y el visor recorta por el borde sin
  avisar (salía `08:00 A`). `ajustarACasilla()` encoge la letra hasta 5,5 pt y,
  si aun así no entra, recorta con puntos suspensivos.
- Los **grupos de opción** de Bolívar (Tipo de Actividad, Tipo de Servicio,
  ¿Próxima reunión?) van sin marcar: sus seis botones comparten el mismo valor de
  exportación (`Opción1`), así que marcar uno los encendería todos. Se marcan a
  mano sobre el impreso.
- El `.docx` de Colmena venía **con los datos de una sesión anterior** y con el
  texto partido en fragmentos por Word. La plantilla del repo se derivó vaciándolo
  y dejando un marcador por casilla, cada uno en un único `<w:r>` para que
  sustituirlo sea un reemplazo de texto plano. Sus dos imágenes de membrete
  pesaban 1,7 MB entre las dos y se recomprimieron: la plantilla pasó de 1,27 MB
  a **61 KB**.
- `jszip` pasó a dependencia DIRECTA de `sst_ws` (venía solo como transitiva de
  `exceljs`), igual que `@napi-rs/canvas` en la tanda anterior.

**Qué más cambió por arrastre:**

- `generateOrderDocuments()` decide el origen y **no los mezcla**: si la ARL trae
  formato propio, sus plantillas genéricas dejan de emitirse. Adjuntar los dos
  dejaría al profesional eligiendo entre dos hojas parecidas sin saber cuál vale.
  AXA Colpatria sigue con la plantilla genérica, sin cambios.
- `GET /files/documents/:id/download` deducía la extensión: servía **todo** como
  `application/pdf`, así que el `.docx` de Colmena habría llegado roto. Ahora la
  saca de la key almacenada.
- `GET /catalog/arls` devuelve `formatos_propios`, y el aviso de "la ARL no tiene
  formatos configurados" de `/ordenes` ya no salta para Bolívar ni Colmena, que
  es donde ahora sería justo al revés.
- El correo dice qué falta por diligenciar en vez de un genérico "para
  diligenciar y firmar".

### Tanda 4 (16-ago-2026): agenda a medias, Colmena en PDF y el formato de AXA

**1. Cambiar de profesional en una orden larga era imposible.** El botón de
asignar exigía la visita COMPLETA (`visitaCompleta()`), así que en una OS de 50 h
con 24 h repartidas no se podía guardar nada — ni siquiera un simple cambio de
asesor— sin repartir antes las 26 h restantes. El backend sí sabía guardar el
avance (`if (!result.completa)`), pero la UI hacía ese camino **inalcanzable**.

- Ahora basta con haber elegido profesional; el botón dice **"Guardar avance"**
  cuando la visita está a medias y el pie explica qué falta.
- De paso: las dos respuestas del endpoint tenían **forma distinta** —en el caso
  completo `correo_enviado` va en la raíz y en el parcial iba dentro de `data`—,
  así que si ese camino se hubiera alcanzado, el frontend habría leído
  `undefined`, lo habría tomado por "sí" y habría anunciado un correo que nunca
  salió. Las dos ramas devuelven ya la misma forma, con un `completa` explícito.
- La fecha solo se exige cuando la asignación va a salir por correo: guardar el
  avance sin haber marcado nada en la agenda es válido.

**2. El registro de asistencia de Colmena dejó de ser `.docx`.** Word recolocaba
el texto a su aire y con el dato dentro la casilla de "Empresa" saltaba a una
segunda línea. Se convirtió **una vez** a PDF (con Word, tras vaciar los datos de
la sesión anterior que traía el documento del cliente) y ahora el valor se dibuja
sobre la raya, donde no se mueve. Efectos: el adjunto es PDF, `rellenarDocx`
desapareció y **`jszip` volvió a salir de las dependencias** de `sst_ws`.

⚠️ Al vaciar la plantilla hay que cuidar el largo de la raya: el guion bajo de
Gill Sans MT mide ~5,5 pt, así que una raya demasiado larga hace saltar la línea
**ya en el formato vacío**. Se comprobó contra el documento original del cliente,
que no salta.

**3. AXA Colpatria ya tiene su formato** (`colpatria/asistencia.pdf`, apaisado,
plano): ciudad, fecha, duración, orden de servicio, empresa, sede (la dirección
de la OS), proveedor, tema y expositor. "Pagina" se numera a mano, porque el
profesional añade hojas si se le llenan los 15 renglones.

### Tanda 5 (16-ago-2026): dónde vive cada cosa en `/ordenes`, y el rechazo que no avisaba

**Reparto de responsabilidades del detalle.** "Ver orden" se había convertido en
un cajón donde cabía todo: consultar, cambiar el estado y revisar soportes.

- El **cambio manual de estado** solo aparece ya en modo **edición**
  (`editMode()`). En "Ver" quedaba un desplegable que cambia el ciclo de vida de
  la orden e invitaba a tocarlo de paso; la pastilla del encabezado sigue
  diciendo en qué estado está.
- Los **soportes del profesional** salieron del detalle: se ven solo en
  **"Verificar soportes"**, que es la pantalla hecha para eso (visor, aceptar y
  rechazar). Se fueron con ellos `detailSupports`, `cargarSoportesDelDetalle` y
  `verSoporte` — y **una petición menos** cada vez que se abre una orden.
- El icono de soportes de la lista ya no se pinta en ámbar cuando hay algo por
  verificar: va gris como los demás.

**Los tres botones del visor de soportes se distinguen.** "Rechazar" y "Cerrar"
eran los dos `.btn--ghost` y se confundían. Ahora: **Cerrar** en gris (no decide
nada), **Rechazar soportes** con la nueva variante `.btn--danger` (contorno rojo)
y **Aceptar soportes** en primario, los dos últimos con icono. El botón "Cerrar"
además no existía en el modo decisión: solo se salía por la X.

⚠️ `.btn--danger` es nuevo en `styles.scss` y está pensado para todo lo
destructivo; conviene usarlo en vez de inventar estilos sueltos.

**El rechazo de soportes no avisaba al profesional (VER-04).** Solo creaba la
notificación de la campanita, y **solo si la ficha del profesional está enlazada
a una cuenta de acceso** (`profesionales.usuario_id`), cosa que muchas no tienen.
Un profesional trabaja en campo y no vive dentro de la plataforma: el rechazo
podía quedarse semanas sin que se enterara nadie.

Ahora `POST /orders/:id/reject` manda correo con la maqueta de marca: el motivo
destacado en un bloque de aviso, los datos de la orden y el **botón al enlace de
carga reabierto** (se reutiliza el token vigente, así que el enlace que ya tenía
le sigue sirviendo). El administrador va en copia. Si el envío falla el rechazo
NO se deshace —ya está guardado— pero la respuesta trae `correo_enviado: false`
y la app avisa con "Soportes rechazados, pero sin avisar · avísele por otro
medio" en vez de dar por notificado a quien no lo está.

Probado de punta a punta contra una instancia temporal en :4010 con
`EMAIL_DRIVER=console` y una OS desechable: correo con destinatario, motivo y
enlace correctos, OS de vuelta en PROGRAMADA y enlace reabierto. Todo borrado
después.

### Tanda 6 (16-ago-2026): "faltan 0 h por repartir", y por qué el rechazo no mandaba correo

**1. Una orden de más de 24 h no se podía programar nunca.** `duracionDeOrden()`
acotaba las horas a un día (`Math.min(…, 24 * 60)`). El tope tenía sentido para
PINTAR el bloque de otra visita en la agenda —no puede desbordar la columna del
día— pero se aplicaba también al total de la orden que se está programando.

Con una OS de **50 h** el frontend creía que eran 24: a las 24 h daba la visita
por completa, el botón decía "Asignar profesional"… y el servidor, que sí sabía
que eran 50, guardaba un avance. El aviso salía como **"faltan 0 h por
repartir"**, porque `minutosPorRepartir` va con `Math.max(0, …)` y el cálculo
partía de las 24 h equivocadas.

- `duracionDeOrden()` ya no acota; el tope vive en `duracionEnLaRejilla()`, que
  es la que usan los tres sitios que pintan bloques de OTRAS visitas.
- Y el "faltan" **lo manda ahora el servidor** (`faltan_minutos`,
  `minutos_orden`, `minutos_programados` en la respuesta incompleta). La app
  calculaba su propia cuenta y por eso pudo contradecirse; quien decide si la
  visita está completa es el backend, así que también dice cuánto falta.

Comprobado contra el endpoint real con una OS desechable de 50 h: con 24 h
repartidas responde `completa:false, faltan_minutos:1560, minutos_orden:3000`;
con las 50 h pasa a PROGRAMADA, manda el correo y genera los 14 formatos (7
franjas × 2). Todo borrado después.

**2. El rechazo SÍ manda correo; el servidor de :4000 no tenía ese código.** El
proceso se había arrancado a las 22:24 con `node --import tsx src/server.js`
—o sea `npm start`, **sin `--watch`**— y el cambio del rechazo se escribió a las
23:12. Node no recarga solo en ese modo.

⚠️ **Para desarrollo, `npm run dev` (con `--watch`), no `npm start`.** Con
`npm start` el proceso se queda con el código del momento en que arrancó y da
igual cuántas veces se guarde el archivo.

Lo que sí era un fallo de la app: anunciaba "recibió por correo el motivo"
aunque la respuesta **no dijera nada** del envío. La condición era
`correo_enviado === false`, así que un servidor que no informa —porque falló o
porque corre una versión anterior— pasaba por éxito. Ahora es `!== true`: si no
hay confirmación explícita, se avisa de que hay que avisar por otro medio.

### Tanda 22 (26-ago-2026): órdenes de demostración de las seis peticiones

**No cambió el producto.** Lo que se hizo fue construir el material para
**enseñarle al cliente** la tanda del 22-ago ya terminada: un juego de órdenes
donde cada una dispara UNA rama concreta de las seis peticiones.

**Qué hay y dónde.** `sst_ws/scripts/generar-ordenes-demo-peticiones.mjs`
(nuevo, sí viaja por git) genera en `2-pruebas/ordenes/` —carpeta **ignorada**,
como las otras tres de ejemplo— :

| Archivo | Qué demuestra |
|---|---|
| `Bolivar/demo-bolivar-sipab.xlsx` · **6 órdenes** | las seis letras `C`/`C`/`T`/`A`/`E`/`O`, presencial vs. virtual, y las **tres formas de viáticos** del SIPAB |
| `Colpatria/` · **3 PDF** | el **corte de 16 h**: la misma asesoría a 12 h (ficha de gestión) y a 24 h (informe técnico), más una capacitación |
| `Colmena/` · **2 PDF** | tercera ARL, y el bloque de gastos de desplazamiento del SPM-F 38V2 diligenciado |
| `README.md` | el guion de la presentación, paso a paso |

Los datos son **inventados** (empresas, NIT, personas, correos). Los números de
orden salen de bloques propios (`00022003xx`, `224xxxx`, cronogramas `13809xx`)
para que el dedup de IMP-08/09 no los confunda con lo ya cargado ni con los del
otro generador.

**Lo que hace que este README no envejezca:** sus columnas de "qué formatos se
envían" y "qué soportes se piden" **se las pregunta el generador a
`entrega-arl.service.js`**, que es la misma matriz que corre al asignar. Si
mañana cambia una regla, se regenera y el guion sigue diciendo la verdad.

**Verificado por script** (no dentro de la app, que sigue sin credenciales):

- Las 6 filas pasan por `parseExcelSipab`: letra, horas, vencimiento, ciudad y
  cronograma-secuencia correctos.
- Los viáticos salen **$ 21.020 y no $ 42.040** en la fila que repite
  `Valor Transporte` y `Valor Desplazamiento`; **$ 220.000** en la del desglose
  completo; **$ 32.500** en la que solo trae desplazamiento.
- Las 11 órdenes pasan por `entregaDeLaOrden()`: los cinco juegos de formatos y
  las casillas del portal salen como se pretendía, y las letras `E` y `O` caen
  en el respaldo **con su aviso**, que es justo lo que hay que enseñar.
- Los dos PDF nuevos, **renderizados a PNG y mirados** (el de Colmena es un
  layout nuevo: réplica del SPM-F 38V2, que en esa ARL hace de orden).

🪤 **Dos cosas hay que dejar creadas ANTES de la demo**, o se enseñan dos
peticiones a medias y no por culpa de las órdenes:

1. **El catálogo de viáticos** (`sst.tipos_viatico`, Configuración →
   Preferencias del sistema). **Nace vacío** (D-10) y desde la tanda 21 el
   importe se ELIGE: sin categorías la única opción es "No aplica" y la OS se
   guarda **sin viáticos aunque el Excel traiga la cifra** —
   `drafts.routes.js` hace `viaticos = tipoViatico ? valor : null`. El README
   trae las cinco categorías con sus importes ya cuadrados con estas órdenes.
2. **Marcar registros ante Bolívar** en Profesionales: uno **sin** marcar (quien
   ejecuta) y otro marcado (a nombre de quien salen los formatos). La tabla nace
   vacía y sin ella la suplencia no se puede enseñar.

### Tanda 21 (23-ago-2026): el cliente recorta la tanda anterior

Cuatro correcciones sobre lo que se acababa de entregar. El detalle está en
**`docs/3-planes/plan-peticiones-22-ago-2026.md` §10**; lo que hay que saber sin abrirlo:

1. **El estado de cobro se cambia SOLO desde el icono de facturación de la
   fila**, en `/ordenes`, y solo en las FINALIZADAS. Se retiraron la casilla por
   fila, la barra de marcado en lote y el botón del detalle. El bloque
   "Facturación a la ARL" del detalle se queda como **consulta**: pastilla,
   factura e historial. `PATCH /orders/cobro` conserva la forma de lote (una
   lista de ids) aunque la vista mande siempre uno.
2. **El eje son DOS estados: NO FACTURADA y FACTURADA.** Con esto se cierra la
   decisión D-7. Quitar valores de un enum obliga a recrear el tipo: se tumbó
   `vw_ordenes_expandidas`, se convirtieron las tres columnas
   (`RADICADA`/`APROBADA` → `NO FACTURADA`, `PAGADA` → `FACTURADA`), se hizo
   `DROP TYPE` + `RENAME` y se recreó la vista. En Informes desaparece el KPI
   "pendiente de cobro" —era "todo lo que no está PAGADA"— y quedan **sin
   facturar / facturado / total finalizado**.
3. **`.modal--slim`** para el diálogo de facturación: `min(460px, 100vw - 2rem)`.
   El ancho de `.modal` es fluido y crece con la pantalla, que está bien para una
   tabla y muy mal para tres campos.
4. **Los viáticos se ELIGEN, no se escriben.** Catálogo `sst.tipos_viatico`
   (nombre + valor) administrado en Configuración → Preferencias del sistema, y
   un desplegable con **"No aplica"** en Importar y en el detalle de la orden.
   `viaticos_valor` **salió de los campos editables** en los dos lados: dejarlo
   habría vuelto a permitir dos cifras para el mismo desplazamiento. El importe
   se congela en la orden al elegir la categoría, como el valor hora con el tipo
   de orden.

De paso: el bloque `DO $ BEGIN … END $;` que creaba `sst.estado_cobro` en
`schema.sql` tenía **un solo `$`** (se lo comió un heredoc del shell el día
anterior) y habría matado un `npm run migrate` sobre base nueva. Corregido.

Migración: `db/migraciones/2026-08-23-tipos-viatico-y-cobro-binario.sql`,
**aplicada** a la Neon compartida.

### Tanda 20 (23-ago-2026): fases 4 y 5 — el suplente y el eje de facturación

Cierra la tanda de peticiones del 22-ago-2026. El tablero completo, con lo que
se construyó archivo por archivo y lo que se verificó, está en
**`docs/3-planes/plan-peticiones-22-ago-2026.md` §6.3 y §7.1**. Aquí va lo que hay que
saber sin abrirlo.

#### F4 · Los formatos pueden salir a nombre de otro profesional

Bolívar solo acepta radicados a nombre de profesionales que ella tiene
registrados y aprobados, y no todo el equipo de JD&D lo está. El puente: **la
visita la ejecuta quien puede ejecutarla y el formato sale a nombre de un
registrado.**

- **`sst.profesionales_arl`** (PK profesional+ARL) guarda el registro con su
  `codigo_registro`, su `vigente_hasta` y una observación. Es tabla y no un
  booleano en la ficha porque el registro **es por ARL, caduca y tiene un código
  que asigna la propia ARL**.
- **`ordenes_servicio.profesional_formatos_id`** dice a nombre de quién se
  imprime. NULL = el caso normal.

⚠️ **`profesional_asignado_id` NO cambió de significado.** Sigue siendo QUIEN
EJECUTA. Era la tentación obvia —convertirlo en "el registrado" y añadir un
ejecutor al lado— y habría obligado a repasar la agenda, las ocupaciones,
`vw_horas_ejecutadas`, `vw_profesionales_desempeno`, la cuenta de cobro, la
encuesta, `/orders/mias`, el panel del profesional y la campanita. **El único
sitio donde los dos papeles se separan es `generateOrderDocuments`**, que
resuelve el firmante como `profesional_formatos_id || profesional_asignado_id`.

El servidor **exige que el suplente esté registrado ante la ARL DE ESA ORDEN**:
poner a un registrado de Colmena en un AT-031 de Bolívar deja el mismo formato
que la ARL va a devolver, y encima con apariencia de estar bien. Una **vigencia
vencida avisa pero no bloquea**: la fecha la teclea un administrador y puede
estar sin actualizar, mientras que la orden hay que asignarla hoy.

El correo del profesional **lo dice** (fila «Formatos a nombre de» + bloque de
aviso). Sin eso abre el AT-031, ve un nombre que no es el suyo y llama por
teléfono creyendo que la plataforma se equivocó.

En pantalla: **`/profesionales`** gana la columna "Registro ARL" con pastillas y
un modal propio de registro; **`/ordenes`**, bajo la lista de asesores, avisa si
el ejecutor ya está registrado o abre un segundo selector que **solo lista
registrados ante esa ARL**.

🔴 **La tabla nace VACÍA.** Hasta que alguien marque quién está registrado ante
quién, el interruptor de suplencia no ofrece a nadie. Es dato del cliente.

#### F5 · La orden tiene un eje de facturación, aparte de su ciclo de vida

`sst.estado_cobro`: **NO FACTURADA → RADICADA → APROBADA → FACTURADA → PAGADA**,
más `cobro_numero_factura`, `cobro_observacion` y quién/cuándo, con historial
propio en **`sst.historial_cobro_orden`**.

**No toca `sst.estado_orden`** y eso es lo importante: una OS FINALIZADA puede
estar en cualquier punto del eje de cobro. Meterlo en el mismo enum obligaría a
un producto cartesiano de estados y a rehacer la matriz de transiciones y el
trigger de EST-06. Por lo mismo, en `/ordenes` es un **filtro** y no una pestaña
más.

- **`PATCH /orders/cobro`** marca **en lote** (admin y **contador**). En lote
  porque así se factura: se radica un paquete y se marcan todas. Un endpoint de
  a una acabaría sin usarse, que es exactamente lo que le pasó a la Cartera.
- **Solo se mueve sobre FINALIZADAS.** Un lote mixto no se rechaza entero: se
  mueve lo que se puede y se devuelven **enumeradas** las que quedaron fuera.
- **`FACTURADA` exige número de factura**: es el dato por el que se busca una
  orden cuando la ARL pregunta.
- **Nada mueve el eje solo.** Ni generar la cuenta de cobro ni cerrar la orden.
  Radicar ante la ARL es un acto de la contadora, no un efecto de la plataforma.

Informes gana la pestaña **Cobro** (`GET /reports/cobro`) con el pendiente por
ARL y su exportación. ⚠️ **Su cifra es `valor_total`** —el valor de la orden
según el documento de la ARL, que es lo que se le cobra a ella— y **no**
`valor_cobro_total`, que es lo que JD&D le paga al profesional y vive en Cuentas
de cobro. Son dos números distintos.

#### Deuda de pruebas de esta tanda

No hay credenciales de administrador para el asistente, así que **nada de esto
se ha visto funcionar dentro de la aplicación**. Lo verificado lo está:

- contra la Neon **con `ROLLBACK`** (el AT-031 sale con el nombre del registrado
  y no con el del ejecutor; los tres saltos del eje de cobro y su historial), y
- llamando a los endpoints con un **JWT firmado a mano** contra una instancia
  temporal en `:4010` (registro ante las ARL, validaciones, lote mixto,
  permisos por rol, el informe).

Las pruebas que tocaron datos reales **se revirtieron**: las 13 órdenes volvieron
a `NO FACTURADA`, el historial de cobro quedó vacío y el registro de prueba se
borró.

### Tanda 18 (21-ago-2026): la plataforma se llama ORBITA

**Lo pedido:** el cliente mandó un logo nuevo —**ORBITA · Gestión Inteligente**—
y pidió que fuera el de la aplicación, sin tirar el de JD&D.

#### De dónde salen los archivos

El original es un render PNG de 1408×768 **con fondo blanco**: no servía tal cual
(se vería un rectángulo blanco sobre el azul del panel de login). Se recortó y se
le quitó el fondo por programa. Dos detalles que costarían tiempo si hay que
rehacerlo:

1. **No vale "quita todo lo claro".** El centro de la esfera tiene un destello
   **blanco** (rgb 251,253,250 — más claro que el propio fondo). Con un umbral de
   luminosidad la esfera queda con un agujero. Se resolvió con dos reglas: el
   alpha sale de la distancia al blanco **o de la saturación** (el cian del anillo
   es clarísimo pero muy saturado, así que sobrevive), y el **disco central**
   (centro 703,301 · radio 61 en el original) se fuerza opaco porque en el arte es
   sólido.
2. **PNG es mal formato para este logo.** La marca es un degradado suave: en PNG
   pesa 238 KB y no baja. En **WebP con alpha a calidad 92 son 65 KB** y la
   diferencia no se ve ni a 2×. Por eso las piezas de la app son `.webp`. Se deja
   además `logo-orbita.png` como **master sin pérdida**, que hará falta el día que
   haya que meter la marca en un PDF (`pdf-lib` solo acepta PNG y JPG, no WebP).

El guion que genera todo se conservó en el scratchpad de la sesión; si hay que
repetirlo, lo anterior es lo único que no se deduce mirando la imagen.

#### Qué hay en `public/`

| Archivo | Medidas | Dónde se usa |
|---|---|---|
| `logo-orbita.webp` | 465×459 · 65 KB | Lockup vertical: login, recuperar y restablecer contraseña, y las tres públicas (`/soporte`, `/encuesta`, `/precuenta`) |
| `logo-orbita-horizontal.webp` | 711×182 · 60 KB | Sidebar en pantalla ancha (168×43 dentro de la banda de 72 px) |
| `logo-orbita-isotipo.webp` | 354×354 · 52 KB | Sidebar colapsado (≤820 px, 40×40) y cualquier hueco estrecho |
| `logo-orbita.png` | 465×459 · 238 KB | Master sin pérdida. **No lo pide ninguna pantalla**; está para PDF/impresión |
| `favicon.ico` | 16/32/48 | Pestaña del navegador (payload PNG dentro del ICO) |
| `logoJDD-Consultores.png` | — | **Se queda.** Marca de la empresa; ver abajo |

El lockup horizontal **no venía en el original**, se compuso a partir de las dos
piezas (marca a la izquierda, texto a la derecha) porque el vertical es casi
cuadrado: dentro del `max-height: 46px` del sidebar habría salido en 46 px de
ancho y el descriptor sería ilegible.

#### Qué se tocó

- `layout/shell` · la banda de marca lleva ahora **dos imágenes**,
  `.sidebar__logo--completo` y `.sidebar__logo--isotipo`, y las alterna la misma
  media query de 820 px que ya ocultaba el texto de los enlaces. Es el mismo
  criterio que el resto del sidebar colapsado: solo iconos.
- `pages/login`, `pages/forgot-password`, `pages/reset-password`,
  `pages/portal`, `pages/survey`, `pages/precuenta` · cambia el `src` y el `alt`
  (que ahora dice ORBITA: un `alt` que anuncia "JD&D Consultores" sobre una
  imagen que pone ORBITA es un fallo de accesibilidad, no un detalle).
- `public/favicon.ico` · era el genérico de Angular.

#### Lo que NO se tocó, y es decisión pendiente del cliente

**Solo cambió el logo.** Los textos siguen diciendo JD&D: el `<title>` de la
pestaña, `app.ts`, el subtítulo del navbar y los pies "© 2026 JD&D Consultores"
de las seis pantallas con pie. Hay que preguntar si **ORBITA sustituye al nombre
del producto** en esos textos o si solo es la imagen de marca.

#### Dónde debería vivir el logo de JD&D

ORBITA es el **producto**; JD&D Consultores es la **empresa**. El logo de JD&D
tiene sitio propio en todo lo que sale de la plataforma y representa a la empresa
ante un tercero, que hoy no lleva ninguna marca gráfica:

1. **Los PDF y Excel de Informes (RPT-07).** Hoy la cabecera es texto plano
   (`pages/reports/reports.ts`, "JD&D Consultores · Generado {fecha}"). Es el
   candidato más claro: son documentos que el cliente imprime y reenvía.
2. **La cuenta de cobro generada (PRE-04).** Documento contable a nombre de JD&D.
3. **El correo (`sst_ws/src/services/email-layout.service.js`).** Ojo: hoy el
   logotipo se dibuja **con texto sobre fondo de color a propósito**, porque
   muchos clientes bloquean las imágenes remotas. Meter el logo ahí obliga a
   adjuntarlo como `cid:` y a dejar un `alt` que aguante solo.
4. **Un "by JD&D Consultores" discreto** bajo el logo de ORBITA en el panel de
   login y en los pies de las tres pantallas públicas, que es donde hablan
   profesionales y empresas cliente.
5. **Los formatos de la ARL (FOR)**: **no**. Son formularios oficiales de
   Bolívar, Colmena y AXA; meterles marca propia los invalida.

Ninguno está implementado: son propuestas para consultar con el cliente.

### Tanda 17 (20-ago-2026): media tanda que no se guardaba, y por qué NO era el NIT

**Lo reportado:** cinco órdenes en una tanda (un archivo con dos y otro con
tres). Al guardar, tres entraron y dos se quedaron con un error *"duplicated
key"*. Editando el NIT de una de ellas —añadiéndole una letra— el segundo
intento guardó las dos, de donde salía la conclusión razonable de que el sistema
no dejaba repetir NIT.

**No era el NIT.** Se comprobó contra la base real con órdenes desechables: dos
órdenes con el mismo NIT, y una tercera para una empresa que ya estaba en el
maestro, entran sin problema; el maestro reutiliza la ficha (`resolverEmpresaId`,
CFG-02). De hecho la base ya tenía diez empresas con dos y tres órdenes cada una.
Editar el NIT no arregló nada: lo que arregló fue **reintentar**, porque para
entonces solo quedaba un archivo con órdenes pendientes y la carrera ya no
ocurría.

**Lo que fallaba de verdad:** el código legible de la OS.

```js
const cnt = await client.query(`SELECT count(*) … WHERE codigo LIKE 'OS-2026-%'`);
const codigo = `OS-${year}-${String(cnt.rows[0].c + 1).padStart(4, '0')}`;
```

Dos fallos en tres líneas, los dos con el mismo síntoma (*duplicate key value
violates unique constraint "ordenes_servicio_codigo_key"*, media tanda dentro y
media fuera):

1. **Sin cerrojo.** La vista de Importar manda una petición **por archivo**, así
   que una tanda de dos archivos confirma en paralelo. Ninguna transacción ve las
   filas sin confirmar de la otra, las dos cuentan lo mismo y las dos piden el
   mismo número; la segunda choca contra el índice único de `codigo`.
2. **Contar no es numerar.** `count(*)` da cuántas filas hay, no cuál fue el
   último número. Basta con borrar una orden —o con que convivan las 26
   sembradas de demostración— para que el conteo apunte a un código que ya
   existe, y entonces el choque deja de ser intermitente y pasa a ser permanente.

Reproducido y corregido (`siguienteCodigoOS` en `imports/drafts.routes.js`): el
reparto va bajo `pg_advisory_xact_lock(8471, año)` —se libera solo al cerrar la
transacción— y parte del **MÁXIMO** ya usado. Comprobación contra la Neon real
con cinco órdenes desechables de la MISMA empresa confirmadas en paralelo: antes
una fallaba, ahora entran las cinco con cinco códigos distintos. Todo lo creado
se borró al terminar.

> ⚠️ **La numeración salta a OS-2026-1027.** Las órdenes reales iban por
> OS-2026-0047, pero la serie de 2026 llega hasta **OS-2026-1026** por las 26
> órdenes de demostración sembradas (empresas inventadas: "Inversiones Andinas
> S.A.S", "Construcciones del Valle Ltda."…). Partir del máximo es lo único que
> garantiza que un código no se repita ni se reutilice, así que el salto es el
> precio de tener datos de demostración en la base compartida. Si el cliente
> quiere que la serie siga en 0048, hay que **dar de baja esas 26 órdenes** — es
> una decisión suya, no del código.

**Y el mensaje que se leía era el del driver.** El bucle que confirma el lote se
traga los errores para que una orden mala no tumbe a las demás, y con eso se
salta el manejador de errores de Express: en pantalla salía *duplicate key value
violates unique constraint "ordenes_servicio_codigo_key"* tal cual. Eso es lo
que mandó a buscar la causa al sitio equivocado. Ahora `motivoLegible()` traduce
lo que ve la persona y manda el error completo al log, que es donde sirve.

### Tanda 16 (20-ago-2026): cinco correcciones del cliente sobre Inicio, Importar y el modal de revisión

**1. El Inicio abría un panel lateral; ahora lleva a la orden.** Pulsar una fila
de "Órdenes recientes" abría un `.drawer` con una copia reducida del detalle y su
propio formulario de asignación. Eran dos sitios enseñando la misma orden con
distinta información y había que mantenerlos a la par. Ahora la fila navega a
**`/ordenes?os=<id de la OS>`**, que es la ruta que ya usaba la campanita: el
detalle completo, con edición, asignación y soportes. Se retiró el drawer entero
(template, estado, `assign()`, el catálogo de profesionales que solo alimentaba
su desplegable y sus ~140 líneas de SCSS). **Con esto ya no queda ningún `.drawer`
en la aplicación**; conviene actualizar `CLAUDE.md`, que lo daba por vivo.

> Si la OS no nació de un borrador (siembra directa), `/ordenes` avisa de que no
> está en la bandeja en vez de no hacer nada: ese camino ya existía para la
> campanita y se reutiliza tal cual.

**2. La "Hora Programada" del SIPAB se leía como una fecha imposible.** En
`1-cliente-jdd/ordenes-reales/bolivar/orden1.xlsx` —el formato con el que trabaja el
cliente— las columnas de hora salían en el modal de revisión como
**`1899-12-30`**. No era un dato corrupto: Excel no tiene tipo "hora" y guarda las
horas sueltas como una fecha en su día cero (30-dic-1899); la vista previa las
pintaba con `toISOString().slice(0, 10)`, que se queda justo con la parte que no
importa. Ahora `esHoraSuelta()` las reconoce y se pintan **`08:00`**.

Y lo de fondo: **esa hora es la de INICIO de la visita, no su duración.** Las
horas de la orden salen de "Act Programadas", que solo son horas cuando
`Unidad Medida` dice HORAS. En UNIDADES (una investigación de accidente) ese "1"
es una cantidad de actividades, y hasta ahora entraba como si fuera una hora,
marcado al 60 % de confianza. Ahora **el campo llega vacío** y `Horas Asignadas`
es **obligatorio** en el modal: sin él la orden no se guarda, ni suelta ni en
lote. Bajo el campo se enseña lo que sí dice el documento ("el documento mide
esta actividad en unidades, no en horas y empieza a las 08:00"), que sale de
`metadatos_extraccion.sipab`, para no tener que abrir el Excel a buscarlo.
Son **6 de las 99** órdenes del SIPAB real.

**3. Importar acumula archivos entre selecciones.** El selector del navegador
solo deja marcar varios archivos **dentro de una misma carpeta**, y cada
selección reemplazaba a la anterior: una tanda repartida en dos carpetas obligaba
a procesar, guardar y empezar de cero. Ahora cada selección **se suma** a la
tanda ("Añadir más"), lo repetido no entra dos veces —se compara nombre, tamaño y
fecha, y también lo ya apartado por duplicado—, y cada archivo tiene su aspa para
quitarlo suelto sin deshacer la selección entera. La comprobación previa (IMP-09)
corre **solo sobre los recién añadidos**: los anteriores ya se comprobaron.

**4. El aviso de baja confianza no se iba al corregir el campo.** El subrayado y
el "⚠ Baja confianza" se pintaban contra la confianza que trajo la IA, que no
cambia hasta guardar: se corregía el dato y el campo seguía marcado, así que no
había forma de saber qué faltaba por revisar. Ahora se pinta la **confianza
mostrada** (`shared/campos-orden.ts`): un campo diligenciado a mano vale **100 %**
en el acto —el porcentaje del pill también cambia— y si se vuelve a vaciar, o se
deja tal como venía, regresa la confianza original y con ella el aviso. En
Órdenes vale además para lo ya corregido: si el valor de la OS ya no coincide con
lo que leyó la IA, el campo deja de estar marcado.

**5. El formulario de revisión distingue el tipo de cada campo.** El "Contacto ·
Teléfono" admitía letras. Las reglas viven ahora en **`shared/campos-orden.ts`**,
que usan los DOS modales (Importar y Órdenes) para no volver a divergir: teléfonos
y cronograma solo dígitos; nombres de persona y ciudad solo letras (y en
MAYÚSCULAS, como el resto del sistema); horas y valores solo número con un
separador decimal; el correo sin espacios y en minúsculas; el NIT admite sus
puntos y su dígito de verificación; las fechas legibles se editan con selector de
fecha en vez de a mano. Se filtra **al teclear** —igual que en los formularios de
personas— y se valida antes de mandar nada al servidor (un correo sin arroba, un
teléfono de tres dígitos).

Verificación: `scripts/verificar-sipab.mjs` (actualizado: comprueba que la hora
se lea como `HH:mm` y que las órdenes que no se miden en horas lleguen sin horas)
pasa en verde sobre el SIPAB real de 99 órdenes, `orden1.xlsx`,
`base_datos_bolivar.xlsx` y los dos Excel de ejemplo. `npm run typecheck` limpio
en los dos repos y `ng build` sin errores. **Deuda de pruebas: nada de esto se ha
visto dentro de la app** —sigue sin haber credenciales de administrador para el
asistente—, así que lo primero que debería mirarse es el modal de revisión con un
SIPAB de verdad.
### Tanda 16 (20-ago-2026): la campanita que no llevaba a ninguna parte, y el rechazo sin salida

**El aviso no hacía nada si ya estabas en Cuentas de cobro.** El profesional
aceptaba o rechazaba desde su enlace, llegaba el aviso a la campanita, el
administrador lo pulsaba… y no pasaba nada: la tabla seguía enseñando el estado
anterior, que es justo lo que se venía a comprobar. No era un fallo de la
notificación sino de la navegación: `PRECUENTA_ACEPTADA` y `PRECUENTA_RECHAZADA`
apuntaban a `/precuentas` **sin parámetros**, y navegar a la URL en la que ya
estás no es una navegación para el router de Angular — el componente no se
reconstruye y nadie recarga nada.

Ahora el aviso lleva la cuenta consigo (`/precuentas?cuenta=<id>`) y la vista
escucha el query param, igual que `/ordenes` con `?os=`:

- recarga el resumen del servidor —la respuesta del profesional es el dato nuevo—;
- se coloca en el año, el mes y la **pestaña** donde quedó esa cuenta (al
  aceptarse se mueve a "Aceptadas", así que sin esto la fila desaparecía de la
  vista); y
- **resalta la fila** unos segundos, para no tener que buscarla entre las demás.

El parámetro se limpia nada más leerlo: si se queda puesto, pulsar dos veces el
mismo aviso es navegar a la misma URL otra vez y el router se calla. El aviso del
**día de corte** (CFG-05) tenía el mismo problema y va por el mismo camino con
`?periodo=AAAA-MM`: recorta la vista a ese mes.

**Una cuenta rechazada era un callejón sin salida.** Sobre ella el administrador
solo podía hacer dos cosas, y las dos estaban mal:

- **"Marcar como aceptada"** — se retiró. La aceptación es la respuesta del
  profesional al documento y es lo que autoriza el pago; que un administrador la
  ponga por él convierte un acuerdo en un trámite interno. La regla se cierra
  también en el servidor: `PATCH /precuentas/:id/estado` rechaza `aceptada` y
  `rechazada` con un 400 que explica qué hacer. Ese endpoint queda solo para
  reabrir a 'generada' o 'enviada'.
- **"Generar cuenta de cobro"** — no hacía nada. Las órdenes de una cuenta
  cerrada (aceptada **o** rechazada) estaban excluidas de cualquier generación
  nueva, así que la consulta no encontraba trabajo, no se creaba nada y la vista
  anunciaba "Cuenta de cobro generada" con el mensaje "no hay órdenes sin cobrar"
  dentro. Un éxito falso sobre un documento que no existe.

La distinción que faltaba: **aceptada y rechazada no son lo mismo**. Una aceptada
es un acuerdo cerrado y no se toca nunca —lo nuevo va a una cuenta
complementaria, tanda 13—. Una rechazada es un documento **devuelto para
corregir**. Ahora el botón de esa fila la **rehace**: `POST /precuentas/generate`
acepta `precuenta_id`, las órdenes de esa cuenta vuelven a entrar, se revalorizan
con las tarifas de hoy sobre el mismo registro, y la cuenta vuelve a quedar
'generada' y lista para reenviar. Se limpian `enviado_en` y `respondido_en`
—eran de la versión devuelta— y se **conservan las observaciones**: son el motivo
que había que corregir, y el profesional no las ve hasta volver a responder.

El token no cambia, así que el enlace del correo nuevo sirve y `responderPrecuenta`
vuelve a admitir respuesta (solo bloquea las que están en aceptada/rechazada).

Comprobado contra la base real con la cuenta rechazada de agosto (`0abbf7a6`,
Nicolas Prieto): se rehizo sobre el mismo id sin crear una segunda cuenta ni
duplicar la orden, `enviado_en`/`respondido_en` quedaron en nulo, las
observaciones ("ME DEBEN HORAS") sobrevivieron, y la generación normal del mes
—sin `precuenta_id`— sigue sin tocar esa cuenta. La fila se dejó como estaba.

### Tanda 15 (19-ago-2026): rol Administrativo, perfil que guarda y formularios con reglas

**El rol 'profesional' se llama ahora 'administrativo'.** Se confundía con los
PROFESIONALES que hacen las visitas —que no tienen cuenta: son fichas de
`sst.profesionales` y trabajan por enlaces públicos—. Es personal interno de
JD&D y su acceso lo define la matriz de permisos, nada más. Se **renombró el
valor del enum** (`ALTER TYPE … RENAME VALUE`) en vez de crear otro: la cuenta
que ya existía y sus 8 filas de `permisos_rol` siguieron valiendo sin tocar nada.

Con eso se arregla lo que se veía: al entrar, esa cuenta aterrizaba en un panel
que le pedía "una ficha de profesional enlazada". **El panel de inicio se bifurca
ahora por la FICHA, no por el rol**: quien tenga `profesionales.usuario_id`
apuntando a su cuenta ve su agenda (ASG-08 sigue vivo), y el resto ve el panel de
administración. El login y `/auth/me` devuelven `profesional_id` para poder
decidirlo sin un viaje extra.

**"Guardar cambios" del perfil no guardaba nada.** El formulario de *Mi perfil
corporativo* hacía `preventDefault()` y ahí terminaba: no existía ni el endpoint.
Ahora hay `PUT /auth/me` (nombre, teléfono y especialidad; el correo y el
documento los cambia el Maestro porque identifican la cuenta) y la sesión se
refresca para que el nombre del navbar cambie sin volver a entrar.

**Los formularios de personas validan de verdad.** Entraban nombres de una letra,
correos sin arroba y teléfonos con letras. La regla vive una sola vez —
`sst_ws/src/utils/personas.js`, con espejo en `sst_app/src/app/core/personas.ts`—
y la aplican los dos formularios (usuarios y fichas de profesional):

- **nombre**: 3-120 caracteres, solo letras y espacios;
- **correo**: formato real, en minúsculas;
- **teléfono**: 7-15 **dígitos**, y se guarda solo con dígitos (así '+57 300 111
  2233' y '3001112233' dejan de ser dos números distintos);
- **documento**: 5-20 alfanuméricos sin puntos ni espacios;
- **valor hora**: número en formato colombiano — "70.000" son setenta mil, no
  setenta. Ese sí era un error que costaba dinero.

Los textos se guardan **en MAYÚSCULAS**, como pidió el cliente, y además se
filtran al teclear: en el nombre no entran dígitos y en el teléfono no entran
letras. El correo es la excepción y va en minúsculas: es la credencial con la que
se recupera la contraseña y con la que se comparan duplicados.

**El día de corte (CFG-05) ya hace algo.** Guardaba un número y nada más. Ahora,
pasado ese día del mes, si el **mes anterior** todavía tiene trabajo sin cobrar,
deja un aviso en la campanita de administradores y contadores con cuántas órdenes
y por cuánto dinero, y ese aviso lleva a Cuentas de cobro. Nada más: no genera
cuentas ni escribe al profesional.

⚠️ Sin tareas programadas en el despliegue, el aviso se materializa al **abrir
una pantalla** (el panel de inicio o Cuentas de cobro), que es lo más parecido a
un cron que hay aquí. Es idempotente por periodo y usuario: la condición se
cumple todos los días hasta que alguien cobre, y sin la deduplicación la
campanita se llenaría del mismo aviso.

**Plantillas de PDF a medida (CFG-03): ocultas.** Servían para dibujar formatos
propios cuando una ARL no traía los suyos; desde que las tres tienen sus formatos
oficiales, esa pantalla no hace nada visible. Se oculta con un interruptor
(`plantillasVisibles` en `settings.ts`) en vez de borrarse: el generador sigue en
el backend y hará falta el día que entre una ARL sin formato propio.

### Tanda 14 (19-ago-2026): fuera la pestaña Cartera

El cliente la descartó: no la usan. Se quitó **entera**, no solo de la pantalla —
una pestaña oculta con su endpoint vivo y su columna en la tabla es deuda que
alguien vuelve a encontrar dentro de seis meses sin saber si sirve:

- **UI:** la pestaña, su filtro, su tabla, sus dos exportaciones (Excel y PDF),
  los estilos de su columna y el permiso `puedeMarcarCartera`. Con él se fue la
  única razón por la que `reports.ts` inyectaba `AuthService`.
- **API:** `GET /reports/cartera` y `PATCH /orders/:id/cartera` (ambos responden
  ya 404), y sus métodos en `api.service.ts`.
- **Tipos:** `OrdenCartera` y `ReporteCartera`.
- **BD:** la vista `vw_cartera` y las columnas `facturado_en`,
  `validado_arl_en` y `cartera_marcada_por` de `ordenes_servicio`. Se comprobó
  antes: las tres estaban **vacías en las 40 órdenes**, así que no se perdió
  nada. Las bajadas quedan escritas en `schema.sql` para que `npm run migrate`
  limpie también cualquier otra base.

⚠️ Ojo con el orden en el esquema: `vw_ordenes_expandidas` es `SELECT o.*`, así
que dependía de esas columnas. Hay que soltarla **antes** del `DROP COLUMN`; se
vuelve a crear más abajo en el mismo archivo, ya sin ellas.

Quedan cinco pestañas en Informes: Órdenes, Profesionales, Satisfacción,
Vencidas y Horas. El FRS pedía RPT-06; esta es una divergencia deliberada, a
petición del cliente.

### Tanda 13 (19-ago-2026): el trabajo finalizado tarde ya no se pierde

**El síntoma:** se finalizaban órdenes y no aparecía nada en *Cuentas de cobro →
Por cobrar*. El flujo estaba bien —la fila nace al **aceptar los soportes**, no
hay ningún botón de "cargar"— pero dos cosas lo tapaban.

**1. Dos cuentas de agosto aceptadas en $0.** Se generaron el 16 y el 17 de
agosto, antes de que el tipo de orden diera el valor hora: nacieron sin tarifa
aplicable y se aceptaron en cero. Como la fila del mes existía y estaba
*aceptada*, se iba a la pestaña "Aceptadas" con sus cifras congeladas y las ocho
órdenes que se finalizaron después quedaban invisibles. **Se anularon** (decisión
del cliente): agosto volvió a "Por cobrar" con Ricardo Rios 8 órdenes / 67 h /
$5.695.000 y Nicolas Prieto 50 h / $2.000.000, ya con las tarifas correctas.

**2. El agujero de fondo: una cuenta por profesional y mes, y punto.** Había un
índice único `(profesional_id, periodo)`, así que una orden finalizada después de
cerrarse la cuenta de ese mes **no tenía dónde ir**: la fila mostraba las cifras
congeladas de la cuenta y el trabajo nuevo se sumaba a un grupo que ya nadie
volvía a mirar. Ahora:

- `vw_horas_por_cobrar` excluye las órdenes que ya están dentro de una cuenta.
  "Por cobrar" significa por fin lo que dice.
- Las **cuentas** y el **trabajo pendiente** son filas distintas aunque caigan en
  el mismo profesional y mes: la cuenta se lee como lo que es (un acuerdo
  cerrado) y lo nuevo como lo que es (dinero por cobrar).
- Se eliminó el índice único: un mes puede tener varias cuentas. La aceptada no
  se toca —igual que una factura— y lo nuevo se emite como **complementaria**. La
  vista las numera (`numero`, `del_mes`), la tabla la marca con una pastilla, y
  el asunto del correo y el PDF lo dicen: el profesional recibe dos documentos
  del mismo mes y sin eso parecerían el mismo.
- Regenerar una cuenta **abierta** sigue recalculándola (incluye sus propios
  ítems); las cerradas no se tocan nunca.

**El flujo completo, para tenerlo escrito:** Importar (la OS nace con su tipo) →
Órdenes → *Asignar profesional* (se congela el valor hora) → el profesional sube
los soportes por su enlace (EJECUTADA) → Órdenes → *Verificar soportes → Aceptar
soportes* (**FINALIZADA**; aquí es donde la orden entra a la cuenta de cobro) →
Cuentas de cobro → año y mes → *Generar* congela la cifra y emite el documento →
*Enviar* se lo manda al profesional.
### Tanda 13 (19-ago-2026): el SIPAB de Bolívar se leía mal (y no se veía)

Llegó a `1-cliente-jdd/ordenes-reales/bolivar/ordenes Arl Bolivar desde sipab.xlsx` el
**export real de SIPAB**: 99 órdenes, 41 columnas. Es el archivo con el que va a
trabajar el cliente, así que se pasó por el mismo parser del pipeline campo por
campo. Cuatro cosas salían mal, y ninguna daba error:

- **La descripción de las 99 órdenes era "Activa".** El mapeo buscaba
  encabezados por parecido y `Descripcion Estado Empresa` —el estado de la
  empresa— le ganaba el campo `descripcion` a `Descripcion` (el título de la
  actividad) y a `Observaciones` (el detalle: tema, contacto y requisitos).
  El daño no se quedaba en la bandeja: el formato oficial **AT-028 imprimía
  "Activa" como Tema de la sesión** en el correo al profesional.
- **76 de las 99 fechas se perdían.** "Fecha Programada" trae 23 fechas de Excel
  y 76 textos `01/aug/2026`; `parseFechaCO` no entendía el mes en inglés y
  guardaba NULL sin quejarse.
- **La ciudad era un párrafo.** `Ubicacion Actividad` —`Departamento: … -
  Ciudad: … - Dirección: … - Teléfono: … - Contacto: …`— entraba entera en
  `ciudad_ejecucion`, y con ella en la casilla "Ciudad" del formato AT-031,
  mientras dirección y contacto de la empresa quedaban vacíos.
- **`Nombre Profesional` no es el contacto SST**: es el profesional que sugiere
  la ARL (vacío en 97 de 99 filas). Iba a `contacto_sst_nombre` y de ahí al
  maestro de empresas.

Qué cambió (`sst_ws/src/services/extraction.service.js`):

- El SIPAB se lee por **nombre EXACTO de encabezado** (`SIPAB_HEADERS`, las 41
  columnas declaradas, incluidas las que NO se extraen). El reconocimiento
  aproximado queda solo para hojas con columnas añadidas a mano, y ya no puede
  robarle una columna a la lectura oficial.
- `tipo_actividad` ← `Descripcion` · `descripcion` ← `Observaciones`.
- Fechas normalizadas a ISO en la extracción **y** en la vista de la hoja
  (`readSheetPreview`), para que las dos se lean igual. `parseFechaCO` acepta
  además `DD/mmm/YYYY` como red de seguridad.
- `Ubicacion Actividad` se parte en `ciudad_ejecucion`, `direccion`,
  `contacto_empresa_nombre` y `contacto_empresa_telefono` (confianza 95).
- Correo y celular del responsable de SST se rescatan del texto de
  `Observaciones` con **confianza 60** —bajo el umbral de 70— para que salgan
  marcados: 23 correos y 42 celulares de 99 que antes había que copiar a mano.
- `Act Programadas` baja a confianza 60 cuando `Unidad Medida` **no** son HORAS
  (6 de 99: son cantidades de actividad, no horas).
- Lo que no es campo canónico pero explica la orden (unidad de medida, tipo de
  servicio, n.º de trabajadores, hora programada, póliza, departamento,
  profesional sugerido por la ARL) se guarda en `metadatos_extraccion.sipab`.
- **Tipo de orden preseleccionado: de 5 a 61 de 99.** `tipoOrdenPorTexto` mira
  primero el título y, si no concluye, las observaciones — que es donde el SIPAB
  escribe "CAPACITACIÓN EN …".

Verificación (el archivo real no viaja por git, ver §2):
`node --import tsx scripts/verificar-sipab.mjs "<ruta al .xlsx>"` — 16
comprobaciones sobre las 99 órdenes, en verde, más las 31 de
`base_datos_bolivar.xlsx` y los dos Excel de ejemplo. `npm run typecheck`
limpio. **Nada de esto se ha visto todavía dentro de la app** (sigue sin haber
credenciales de administrador): se comprobó con el parser real del pipeline,
sin tocar la BD.

`scripts/generar-ordenes-ejemplo.mjs` se actualizó para que los Excel inventados
tengan la forma del SIPAB de verdad (bloque de ubicación, observaciones con
contacto, título en su columna, fechas en los dos formatos y una fila en
UNIDADES); si no, las pruebas sin datos reales pasaban por casos que el archivo
del cliente no tiene.

**Decisión del cliente (19-ago-2026):** la fecha de vencimiento **se sigue
escribiendo a mano**, orden por orden. Se evaluó rellenarla por lote o derivarla
de la Fecha Programada y se descartó.

#### Y al subirlo de verdad: "1 archivo(s) no se pudieron procesar"

Con la extracción ya corregida, el archivo se subió desde la app y salió
*"El procesamiento está tardando más de lo esperado"*. **No falló nada**: en la
base estaban el lote `PROCESADO` y sus **99 borradores** en PENDIENTE_REVISION.
El lote tardaba **25 s** y la vista se rendía a los **21 s** (30 intentos × 700 ms).

Dos causas, las dos arregladas:

- **El worker preguntaba de a una.** Por cada orden: una consulta de dedup, otra
  para el id del tipo de orden y un INSERT — ~260 idas y vueltas a Neon para un
  archivo. Ahora el dedup del lote entero es **una** consulta (`unnest` de las
  identidades), el catálogo CFG-04 se carga **una vez** en memoria y las 99 filas
  entran en **un** INSERT. Lo mismo en `dedup.service.js`: la comprobación previa
  del Excel era una consulta por fila y corre **dos veces** por archivo (al
  elegirlo y al subirlo). Medido con el SIPAB real: **precheck 276 ms** (antes
  ~10 s) y **lote completo 1,6 s** (antes 25 s).
- **La espera del cliente era un número de intentos, no tiempo.** `pollBatch`
  ahora gasta hasta **3 minutos** con intervalo creciente (700 ms → 1,5 s → 3 s):
  un PDF sigue apareciendo igual de rápido y un Excel grande ya no se declara
  fallido por reloj. El mensaje del tope dejó de decir "no se pudo procesar",
  que era falso.

Comprobado contra la Neon real con un lote **desechable** (creado, medido y
borrado): 99 borradores, 61 con tipo preseleccionado, confianza media 96, fechas
en ISO, ciudad limpia y `sipab.unidad_medida` en su sitio.

### Tanda 23 (16-sep-2026): el SIPAB de Bolívar volvió a fallar — ahora en `.xls`, no en `.xlsx`

Un cliente real subió `ordenes bolivar desde junio.xls` en producción y la app
respondió *"Se procesó pero no se extrajo ninguna orden"*. No era el problema de
columnas de la tanda 13 (ver arriba): el archivo es un `.xls` **binario de
verdad** (BIFF/OLE2, exportado por el Excel del cliente), y `exceljs`
—`workbook.xlsx.load()`— **solo entiende OOXML (.xlsx)**. Ante el binario viejo
no lanza error: arma en silencio un workbook de **0 hojas**, así que el lote
quedaba `PROCESADO` con 0 órdenes en vez de fallar con un mensaje claro. Ver
trampa 88.

Verificado en local contra el archivo real (331 filas, 41 columnas) con
`node --import tsx scripts/verificar-sipab.mjs "<ruta al .xls>"`: pasó de 0 a
**331/331 órdenes extraídas**, y los dos Excel sintéticos de
`1-cliente-jdd/ordenes-reales/` siguen en 100 % (cero regresión en el camino
`.xlsx`, que no se tocó). `npm run typecheck` limpio.

Qué cambió (`sst_ws`): nueva dependencia `xlsx` (SheetJS, la única de las dos
que lee BIFF/OLE2) + `src/utils/excel-grid.js`, que detecta el formato por la
**firma de bytes** del archivo (no por extensión ni `mimetype`, que no dicen
nada del contenedor real) y da una rejilla uniforme para que
`parseExcelSipab`/`readSheetPreview` no sepan qué librería leyó el archivo.

**Desplegado el mismo día:** commit `e79eded` empujado a `origin/master` y
llevado al VPS (`git pull` en `/opt/orbita/sst_ws`, `npm install`, `systemctl
restart orbita-api`; `orbita-web` no se tocó porque el frontend no cambió).
De paso se reconcilió el parche local de `db/schema.sql` que el servidor tenía
aplicado a mano desde el despliegue del 2-sep (era **idéntico, byte a byte**,
al commit `fix(schema)` que ya estaba en `origin/master` — se comprobó antes de
descartarlo). El servidor quedó al día con `origin/master` en `sst_ws`; el
`fix(ssr)` del **frontend** sigue pendiente de empujar (ver §0, punto 2).

Dos cosas que salieron al probar con el archivo real, **ninguna es un bug**:
4 de las 331 filas traen el contacto de la empresa vacío en el propio Excel de
Bolívar (`"...Contacto:"` sin nada detrás — dato incompleto de la ARL), y el
panel de vista previa de la hoja (`readSheetPreview`) trunca en 300 filas / 40
columnas por defecto — un límite preexistente, no relacionado con `.xls` vs
`.xlsx`, que este archivo es el primero en tocar (331 filas, 41 columnas: el
SIPAB completo). Pendiente si el cliente lo pide.

### Tanda 12 (18-ago-2026): el tipo de orden manda, y el valor hora se congela

**"Valores por hora según actividad" no guardaba nada.** Eran tres filas escritas
en el HTML de Configuración, sin tabla detrás y sin forma de que una orden
apuntara a ellas. Ahora es `sst.tipos_orden` —nombre, valor hora, activo— con su
CRUD (`/tipos-orden`), y es **el catálogo con el que se categoriza cada OS**.

**El tipo es obligatorio al cargar la orden.** Se elige en la vista previa de
Importar —hay un desplegable **en cada fila de la tabla**, porque un SIPAB trae
31 órdenes y abrirlas una a una solo para eso sería media hora de clics— y el
servidor no deja confirmar sin él, igual que con la fecha de vencimiento. El
pipeline lo **preselecciona** cuando el título de la actividad lo dice ("CAP
SEGURIDAD VIAL" → Capacitación); si no lo dice, llega vacío y hay que elegirlo:
adivinar aquí sale caro. También se puede corregir después desde Órdenes.

**Al asignar el profesional, la orden se queda con SU valor hora.** Es el punto
del cambio y viene pedido: si la orden leyera el precio por la clave foránea,
subir mañana la hora de "Capacitación" reescribiría el historial entero —
incluidas las cuentas de cobro ya enviadas—. Así que `ordenes_servicio` guarda
una **copia**: `valor_hora_cobro`, `valor_hora_origen` (de dónde salió) y
`valor_cobro_total`, esta última como **columna generada** (horas × valor), que
se recalcula sola si cambian las horas y no puede quedar desincronizada.

La resolución, de lo más específico a lo más general, es la misma al asignar y al
cobrar: **tarifa del profesional** para ese tipo → **valor del tipo** → valor
hora base del profesional. Las cuentas de cobro leen lo congelado y solo
resuelven al vuelo las órdenes anteriores a la columna.

**Migración aplicada a la Neon:** el catálogo con los tres tipos que estaban en
pantalla, `tipo_orden_id` en órdenes y borradores, y el relleno: **las 38 órdenes
existentes quedaron categorizadas** (por el título de la actividad, y las que no
decían nada —la mayoría— como Capacitación, que es lo que hace esta empresa casi
siempre; es una suposición, corregible orden por orden). Las 29 que ya tenían
profesional se quedaron además con su valor hora congelado, o habrían entrado a
la cuenta de cobro en cero.

⚠️ Con esto, **la cuenta en $0 de Ricardo Rios deja de poder repetirse**: sus
órdenes ahora valen 85.000/hora por ser Capacitación. La cuenta ya aceptada en
cero sigue como estaba — una cuenta cerrada no se recalcula sola.

**Lo demás de la pantalla de Configuración:** se quitó "Notificaciones
automáticas por WhatsApp" (era un interruptor sin efecto, ASG-06 es de Fase 3), y
"Umbral mínimo de confianza" y "Día de corte del cobro" —un campo y un botón cada
uno— pasaron a **dos columnas** en pantallas anchas; por debajo de 900 px se
apilan solos.

### Tanda 11 (18-ago-2026): papelera en la campanita y un enlace de soportes que se cierra

**La bandeja de avisos solo sabía marcar leído.** Crecía sin fin y lo ya resuelto
seguía estorbando. Ahora cada fila tiene su **papelera** y el panel abre con tres
recortes que se **alternan** —*No leídas*, *Leídas*, *Eliminadas*—, cada uno con
su contador: pulsar el que ya está activo lo apaga y la bandeja vuelve a verse
entera. No hay chip de "Todas": sin ningún filtro marcado la bandeja ya sale
completa, y un botón para "no filtrar" al lado de los filtros es un estado de
más que hay que explicar. El borrado es **en blando** (`notificaciones.eliminado_en`)
y la papelera puede devolverlo: una notificación es el rastro de un hecho de
negocio, y ese rastro no se tira por limpiar la vista.

⚠️ Sin filtro se ve lo leído y lo no leído, **no** las eliminadas. Se pidió que
"inicialmente se muestren todos", pero si lo borrado siguiera en la lista el
botón de eliminar no haría nada visible, que es lo único que se le pide; las
eliminadas tienen su propio recorte, como la papelera de un correo.

También desapareció el enlace "Ver orden →": la fila **entera** ya lleva al
registro. La papelera va fuera de esa fila-enlace —un `<button>` no puede
anidarse en otro— y su clic corta la propagación, o borrar te llevaría además a
la orden que acabas de quitar de la vista.

**El aviso de encuesta ya abre las calificaciones del profesional.** Se implementó
en la tanda 9… y seguía llevando a Órdenes, porque los avisos **ya existentes** no
traían `profesional_id` en `datos` y la campanita caía al comportamiento
anterior. El código nuevo estaba bien; lo que faltaba era rellenar los seis
avisos viejos desde la OS. Hay backfill en `schema.sql`.

**El enlace de soportes se cierra al entregar.** Admitía carga mientras la orden
estuviera PROGRAMADA **o EJECUTADA** —"por si el profesional olvidó uno"—, y eso
lo dejaba abierto para siempre: se podía volver a entrar y seguir añadiendo
documentos sobre una visita que el administrador ya estaba revisando. Ahora hay
dos ventanas y solo dos: la **entrega inicial** y la **corrección de lo
devuelto**. Entre medias, abrir el enlace enseña lo que se mandó, en solo
lectura, con el estado ("en revisión" o "visita cerrada") — reabrir el correo
para comprobar qué se envió es un gesto normal y merece una respuesta útil, no un
error.

**Y cada casilla guarda un documento, no un historial.** El reemplazo del
anterior existía solo al subsanar; ahora es siempre. En la bandeja actual quedan
los duplicados de antes: **OS-2026-0036** (3 actas, 2 asistencias, 2 evidencias)
y **OS-2026-0031** (2 actas). No se tocaron —son archivos reales de un cliente—;
limpiarlos es una decisión del equipo.

### Tanda 10 (18-ago-2026): la orden por fin se cierra — nace FINALIZADA

**El ciclo se quedaba a medias.** El profesional subía los soportes y la OS
pasaba a EJECUTADA… y ahí se quedaba para siempre. Mirando la bandeja no había
forma de saber si alguien había revisado esos documentos: lo aceptado y lo que
nadie había abierto se veían igual. Ahora son cuatro estados:

    SIN PROGRAMAR → PROGRAMADA → EJECUTADA → FINALIZADA
                                      ↘ PROGRAMADA (rechazo de soportes)

**EJECUTADA la pone el profesional; FINALIZADA, el administrador.** Aceptar los
soportes ya no era un hecho invisible que solo dejaba una fila de historial: es
la transición que cierra la orden. De FINALIZADA no se sale —lo impiden la
matriz y el trigger—, porque de ese estado cuelgan la encuesta al cliente y la
cuenta de cobro del profesional; reabrir una orden cerrada es una decisión de
negocio, no un clic.

En la bandeja de Órdenes hay **dos pestañas** donde había una: *Ejecutadas* (el
trabajo entregado que espera revisión: es una bandeja de tareas) y *Finalizadas*
(el archivo). Los colores acompañan: EJECUTADA pasó a **ámbar** —pide una acción—
y el verde se reservó para FINALIZADA. El visor de soportes se sigue abriendo en
una orden finalizada, en solo lectura: el expediente es justo lo que hay que
poder enseñar cuando la ARL pregunta.

**Lo que cambió alrededor**, para que el estado nuevo no rompiera lo que ya
medía cada módulo:

- La **encuesta** (ENC-01) se dispara al FINALIZAR, no al ejecutar: antes se le
  preguntaba al cliente por una visita cuyos documentos no había mirado nadie.
- **Horas ejecutadas** (RPT-05), **cuentas de cobro**, **órdenes por ARL**,
  **empresas** y el **desempeño del profesional** cuentan
  los dos estados: el trabajo hecho no deja de estarlo porque lo revisen.
- **Vencidas** (RPT-03) excluye los dos: una orden cerrada no está vencida.
- Los **KPIs del dashboard** llevan un contador por estado —cada uno puro— y la
  tarjeta de "Ejecutadas" suma los dos, que es una decisión de presentación.
- El **portal del profesional** rechaza subidas a una orden ya cerrada con un
  mensaje que dice qué pasó y a quién acudir.

**Migración aplicada a la Neon**: el valor `FINALIZADA` en `sst.estado_orden` y
un backfill que pasó a FINALIZADA las **5 órdenes cuyos soportes ya se habían
aceptado** —se revisaron cuando el final era EJECUTADA, y sin el backfill
habrían quedado mezcladas con las que nadie ha mirado—. El movimiento queda en
el historial. Las cuentas de cobro no se movieron: siguen siendo 5.

**La campanita recarga antes de abrir.** Estando en Órdenes y pulsando un aviso
de "soportes recibidos", el visor se abría con la orden todavía en PROGRAMADA y
los botones de aceptar/rechazar apagados sobre unos archivos que sí estaban ahí:
la lista en memoria era de antes de que el profesional subiera nada. El aviso
llega justo *porque* algo cambió, así que ahora la llegada por query param
recarga la bandeja y abre sobre datos frescos.

**Y el aviso de encuesta respondida lleva al profesional.** Antes abría el
detalle de la orden; lo que se quiere ver al pulsarlo es cómo va calificado quien
dictó la actividad, así que ahora va a `/profesionales?profesional=<id>&vista=calificaciones`
y abre su panel de encuestas. Para eso el aviso viaja con `profesional_id`; los
avisos anteriores, que no lo traen, siguen abriendo la orden.

### Tanda 9 (18-ago-2026): la encuesta ya califica al profesional, y esa nota se ve

**La encuesta medía una sola cosa.** Preguntaba por la actividad y por si
recomendaría a JD&D, así que una nota baja no se podía accionar: no se sabía si
era de quien fue a dictarla o de la empresa que lo mandó. Ahora son tres escalas:
la actividad **que dictó el profesional**, el profesional mismo (puntualidad,
dominio del tema, claridad) y la recomendación de JD&D. La segunda es la que
alimenta el promedio del asesor; se guarda aparte, en
`respuestas_encuesta.calificacion_profesional`.

Los enunciados siguen siendo configurables (ENC-03, Configuración → Formatos y
encuesta), y el nuevo se sembró junto a los otros. La redacción guardada en
`sst.configuracion` **se actualizó** en la Neon porque seguía siendo la del seed
—nadie la había tocado—; si alguien la hubiera personalizado, se habría
respetado y solo se habría añadido la pregunta que faltaba.

**Las observaciones tienen tope: 500 caracteres.** Es texto libre que se pinta en
la tabla de Informes y en la ficha del profesional, y un correo entero pegado en
la caja rompe las dos vistas. El formulario lo impide y lo cuenta mientras se
escribe, el servidor lo valida, y la BD lo repite como CHECK — que es la única
barrera que no se puede saltar.

**El correo del cliente iba en texto plano.** Era el único que sale de la
plataforma hacia fuera y era el único sin maqueta, mientras los internos
—asignación, rechazo, cuenta de cobro— llegaban con la marca puesta. Ahora usa
`correoHtml` como los demás, con la ficha de la visita y el botón de responder.

**Dónde se ve todo esto**, que era la pregunta del cliente:

- **Profesionales** · columna nueva: las órdenes ejecutadas y, debajo, las
  estrellas del promedio con el número de encuestas entre paréntesis. Las dos
  cifras van juntas a propósito: un 5,0 de una encuesta no dice lo mismo que un
  4,6 de cuarenta, y la encuesta es **opcional** —un asesor puede tener 100
  órdenes y 10 respuestas—. Pulsando las estrellas se abre el detalle: cada
  encuesta con su nota, la de la actividad y **la observación del cliente**, que
  es lo único accionable de todo el módulo.
- **Informes → Satisfacción** · ya existía y sigue siendo el sitio del panorama:
  KPIs (ahora también el promedio del profesional), gráfico por asesor, tablas
  por ARL y por mes, y el listado completo de respuestas con sus observaciones.

Las encuestas anteriores a la pregunta nueva no se pierden: aportan su
satisfacción general al promedio (`nota_profesional = COALESCE(calificacion_profesional, satisfaccion)`
en `vw_encuestas`) y se marcan como **"aprox."** donde se listan, para que nadie
las lea como una calificación directa. Descartarlas habría dejado a media
plantilla sin historial de un día para otro.

**Base de datos** (aplicada a la Neon): `respuestas_encuesta.calificacion_profesional`
+ sus dos CHECK (nota 1-5, comentario ≤ 500), `vw_encuestas` con
`nota_profesional`, y la vista nueva `vw_profesionales_desempeno` (órdenes
ejecutadas, encuestas enviadas/respondidas y promedio por asesor), que es lo que
consume `GET /professionals`.

**El historial de estados es un acordeón.** Es auditoría: se consulta cuando algo
no cuadra, no cada vez que se abre una orden, y desplegado empujaba hacia abajo
los datos que sí se miran siempre. Cerrado además **no se pide al servidor** — la
petición se hace al abrirlo.

**El sidebar cambió de orden** a petición del cliente: Inicio · Importar ·
Órdenes · Profesionales · Cuentas de cobro · Empresas · Informes · Configuración.

### Tanda 8 (18-ago-2026): el rechazo dejó de ser "todo o nada", e importar dejó de pagar IA por lo que ya está

**Rechazar soportes ahora se hace por documento.** Era una decisión de una sola
pieza: se devolvía la visita entera y el profesional volvía a subir los tres
archivos aunque solo fallara el registro fotográfico — y el administrador tenía
que revisar otra vez lo que ya había dado por bueno. En el modal de "Verificar
soportes" hay ahora una casilla por documento (con cuántos archivos tiene cada
una, y las que no subió también, porque *"falta la lista de asistencia"* es un
motivo de rechazo tan válido como *"el acta viene sin firmar"*). Lo marcado viaja
en `POST /orders/:id/reject` y se guarda en
`ordenes_servicio.soportes_rechazados`; el correo dice exactamente qué repetir.

**El portal del profesional obedece esa lista.** Al abrir el enlace del correo de
rechazo ve el motivo arriba, **sus archivos anteriores** —abribles, sin login, por
`GET /public/support/:token/files/:id`— y solo puede reemplazar lo devuelto: el
resto de casillas salen bloqueadas y marcadas como "Aceptado". El servidor no se
fía de la pantalla y rechaza con un 400 explicado cualquier casilla que no esté
en la lista.

Que pudiera ver lo ya subido era la mitad que faltaba: el correo le pedía
corregir *el acta* y al llegar encontraba tres casillas vacías, sin forma de
comparar lo que mandó con lo que le piden.

**El archivo anterior se borra al llegar el nuevo.** Antes se acumulaban
`evidencias.jpg` y `evidencias-2.jpg` y el administrador elegía a ojo cuál era la
buena. Ahora, al subsanar, las filas de esa categoría se borran dentro de la
transacción y los binarios **después** de confirmarla — al revés, un rollback
dejaría al profesional sin el soporte viejo y sin el nuevo. Un fallo borrando el
binario no tumba la carga: deja un huérfano, que es mucho menos grave.

**El envío va completo o no va** — la entrega inicial y la corrección, las dos.
Los documentos viajan en un solo envío: el botón del portal no se habilita
mientras falte alguno —y dice cuál— y el servidor responde 400 si llegan a
medias. Se probó primero dejándolo subir de a poco y no sirve: la orden queda en
tierra de nadie (el administrador la ve EJECUTADA, la abre para revisar y faltan
dos documentos, sin nadie a quien reclamárselos porque el enlace ya se cerró).
Con el envío completo, la OS pasa a EJECUTADA y el rechazo —si lo había— se
cierra; aceptar los soportes también lo limpia.

*(Al principio la regla solo cubría la corrección y la entrega inicial seguía
admitiendo 1 de 3; se corrigió el 19-ago-2026. La validación es ahora una sola:
`requeridas = hayRechazo ? rechazados : las tres casillas`.)*

**Importar ya no gasta una petición de IA en una orden que ya está.** El dedup
existía, pero corría DESPUÉS de la extracción: el archivo repetido pagaba una
extracción completa para acabar en "esta orden ya existe" (en la bandeja hay un
PDF cargado cuatro veces). Ahora, al ELEGIR los archivos, cada uno pasa por
`POST /imports/precheck`, que no guarda nada y responde por dos caminos sin IA:

- **la huella del archivo** (`sha256` en `lotes_importacion.hash_archivo`, con
  backfill de los lotes que aún conservan su binario: `db/backfill-hash-lotes.js`,
  10 de 46 — el resto son lotes sembrados sin archivo);
- **el texto del PDF**, preguntando a la BD si alguna orden registrada tiene su
  número dentro. La dirección importa: no se adivina el número con una expresión
  regular para buscarlo luego, se parte de los números que ya existen.

Lo que sale positivo se **quita del selector** y baja al panel de "ya existen"
que ya estaba, con un "Procesar de todos modos" por si acaso: la detección
acierta, pero un documento que mencione otra orden podría apartarse sin serlo, y
nadie puede quedarse sin poder importar. `POST /imports` repite la comprobación y
responde 409 sin crear lote ni encolar nada — el gasto se decide ahí, no en la
pantalla. El Excel SIPAB solo se aparta si **todas** sus filas ya están cargadas.

**Los errores de archivo dejaron de hablar en inglés.** En pantalla llegó a verse
"Error de archivo: File too large". Ahora `middleware/error.js` traduce cada
código de multer (con el límite escrito una sola vez, exportado desde
`upload.js`), y también el cuerpo demasiado grande, el JSON cortado, la BD caída
(503, no un 500 con referencia que manda a buscar un fallo que no existe), la
consulta cancelada y las fechas inválidas. En el frontend, `core/errores.ts`
centraliza la decisión en las 13 vistas: se respeta lo que escribe el backend,
se descarta la jerga que se le cuele, y **los fallos de transporte mandan sobre
el mensaje de la vista** — decir "el servidor rechazó la operación" con el
portátil sin red señala al sitio equivocado. Además el archivo se revisa **antes**
de subirlo (`revisarArchivo`), con su peso real en la frase: en campo, mandar 30
MB para que los rechacen es un minuto perdido. Los soportes avisan del caso más
común de todos, la foto **HEIC** de iPhone, que ni el servidor ni la pantalla
nombraban.

**La campanita entra al visor, no a la ficha.** Un aviso de "soportes recibidos"
se pulsa para ver lo que llegó, y uno de "soportes rechazados" para ver lo que
hay que corregir: en los dos casos, abrir el detalle de la orden dejaba a un
clic justo lo que se venía a mirar. Esos dos tipos navegan ahora a
`/ordenes?os=<id>&vista=soportes`, que abre el modal de archivos; los de
asignación siguen abriendo la ficha, porque cuando llegan todavía no hay ningún
archivo que enseñar.

⚠️ **El máximo por archivo bajó de 25 MB a 4 MB**, para las órdenes que se
importan y para los soportes del profesional (`LIMITE_ARCHIVO_MB` en
`middleware/upload.js`, con espejo en `core/errores.ts` para no hacer el viaje).
Tiene una consecuencia que conviene tener presente: **la compresión de imágenes
corre DESPUÉS del filtro**, así que una foto de móvil a resolución máxima (5-12
MB en cualquier teléfono reciente) se rechaza sin llegar a comprimirse, aunque
comprimida ocuparía 200 KB. Es una decisión del cliente, no un efecto colateral;
el mensaje de error explica cómo bajarla de peso (bajar la resolución de la
cámara, o pasarla por WhatsApp y subir la copia).

**Base de datos** (aplicada a la Neon, solo estas sentencias):
`ordenes_servicio.soportes_rechazados TEXT[]`, `soportes_rechazo_motivo`,
`soportes_rechazados_en` y `lotes_importacion.hash_archivo` + su índice.

### Tanda 7 (16-ago-2026): "Pre-cuentas" pasó a ser **Cuentas de cobro** y cambió de forma

La vista tenía muchas opciones y ninguna respondía la pregunta con la que se
entra: *de este año, ¿qué queda por pagarle a los profesionales?*

**Se entra por año y mes.** Arriba, selector de año (arranca en el actual) y una
tira de doce meses; cada mes muestra su total y cuántas cuentas siguen sin
cobrar, así que el año se recorre de un vistazo. Debajo, la tabla del recorte,
**con columna Mes**: un profesional que trabajó en julio y agosto sale en dos
filas y se le genera una cuenta por cada mes.

**Las filas ya no las crea un botón.** Antes había que pulsar "Generar
pre-cuentas del mes" para que apareciera algo. Ahora una orden entra en cuanto un
administrador **acepta sus soportes**, agrupada por su mes de EJECUCIÓN (no el de
la revisión: una visita de agosto revisada en septiembre se cobra en agosto).
"Generar" quedó como lo que de verdad es: congelar la cifra y emitir el documento
de esa fila.

Para sostenerlo hicieron falta dos cosas en la BD, **ya aplicadas** a la Neon:

- `ordenes_servicio.soportes_aceptados_en` / `_por`. La aceptación solo quedaba
  como una fila de historial con el motivo `'Soportes revisados y aceptados'`, y
  sobre un texto así no se construye una consulta de cobro. **Hay backfill** desde
  ese historial (4 órdenes recuperadas), o habrían desaparecido al desplegar.
- Vista `vw_horas_por_cobrar` = `vw_horas_ejecutadas` + soportes aceptados. Va
  aparte y no como filtro de la primera **a propósito**: los informes de horas
  (RPT-05) miden trabajo ejecutado y colarles la revisión les cambiaría la cifra
  sin que nadie lo pidiera.

**Cuentas en $0, prohibidas.** Un profesional con horas pero sin `valor_hora` ni
tarifa por actividad generaba igual: se le mandaba un documento pidiéndole que
aceptara cobrar $0. Ahora se omite con un motivo que dice qué arreglar, la fila
se marca con "sin tarifa" y su botón de generar queda deshabilitado con el
porqué en el `title`. Segunda barrera en el envío, por las cuentas en cero que ya
existan (hay una: Ricardo Rios, 2026-08, aceptada en $0).

**Lo demás de la vista:** las opciones de la tabla son iconos como en Órdenes;
las aceptadas salen del listado y viven en su pestaña; los estados se escriben
con inicial en mayúscula y una fila sin cuenta dice "Por generar"; y el documento
que se envía ya no imprime las observaciones — son notas internas del
seguimiento y se leen en el detalle.

⚠️ **El día de corte (CFG-05) se movió a Configuración → Sistema.** Estaba dentro
de Cuentas de cobro y es un ajuste que se toca una vez; se movió en vez de
borrarlo para no dejar el requisito sin interfaz. El aviso de "periodos vencidos"
que vivía en esa pantalla desapareció: la tira de meses ya dice cuáles tienen
cuentas por cobrar, que era la información que ese aviso daba.

**Sidebar:** los subtítulos decían en qué módulo del FRS caía cada opción
("Módulo 9 · Cobro"). Eso es vocabulario del documento de requisitos, no del
trabajo diario; ahora dicen qué se hace ahí ("Pago a profesionales").

### Historial de tandas anteriores

- **15-ago-2026** · el modal de asignación pasó de dos campos a una **agenda
  semanal** y la visita dejó de ser un instante para repartirse en **franjas**
  (`sst.franjas_visita`). Modales que escalan con la pantalla, soportes del
  profesional en el detalle, formato de horas del correo y aviso de ARL sin
  formatos.
- **13-ago-2026** · se cerraron **ASG-05, ASG-08 y SUP-07**; se reparó la matriz
  de permisos, que en BD tenía al admin sin acceso a Órdenes; `docs/` y las
  skills se movieron dentro del repo para que viajen por git.

### Pendiente

**Del FRS no falta nada**, salvo **ASG-06 (WhatsApp)**, que el propio FRS coloca
en Fase 3 y declara omisible si la API tiene costo. Lo que sigue está ordenado
por lo que de verdad conviene atacar primero.

#### 1. Antes de volver a enseñar el producto (operación, no código)

- ✅ ~~**Colmena no tiene formatos configurados**~~ — **RESUELTO** en la tanda
  del 22-ago-2026 (fase 2, §10.9-10.10 del plan). Las tres ARL tienen hoy sus
  formatos en `sst_ws/assets/formatos-arl/`: **Bolívar 3** (AT-031, AT-028,
  informe de gestión), **AXA Colpatria 3** (asistentes, ficha de gestión,
  informe técnico) y **Colmena 7** (PSP-F-007, PSP-F-006, evaluación, registro
  de ejecución, plantilla y los dos informes A/B), y cuál sale en cada caso lo
  decide la matriz de `entrega-arl.service.js`. Comprobado en disco el
  26-ago-2026. La trampa 17 se queda como historia, no como aviso.
- 🔴 **Correr `npm run migrate` — esta vez SÍ toca datos.** Además de la tabla
  `sst.franjas_visita` (ya aplicada), esta tanda trae la matriz de transiciones
  nueva, el trigger de EST-06 relajado y una **migración de filas**: las OS que
  estaban EN VERIFICACIÓN pasan a EJECUTADA. **No se ejecutó** contra la Neon
  compartida: es una mutación de datos reales y esa decisión es del equipo. Al 16-ago-2026
  había **5 OS en EN VERIFICACIÓN** (2 AXA, 1 Bolívar, 2 Colmena) y 2 CANCELADA
  históricas, que no se tocan. Mientras no se corra, esas 5 quedan en un estado
  sin transiciones válidas.
- **`db/seed-demo.js` quedó desactualizado**: siembra estados EN VERIFICACIÓN y
  CANCELADA que la matriz nueva ya no admite. No se arregló porque el propio
  HANDOFF prohíbe ejecutarlo (hace TRUNCATE), pero si alguien lo corre, fallará.
- ⚪ **El SIPAB de Bolívar no trae fecha de vencimiento y la app la exige.**
  Comprobado contra el export real (`ordenes Arl Bolivar desde sipab.xlsx`): se
  extraen **99 órdenes correctas y las 99 llegan sin fecha**, porque la hoja no
  tiene esa columna (tiene "Fecha Programada", que se mapea a `fecha_orden`).
  No es un fallo del código: la regla es deliberada (ver `POST /imports/:id/confirm`).
  **Decidido el 19-ago-2026: se escribe a mano, orden por orden.** Se ofrecieron
  y se descartaron las tres alternativas (rellenar todo el lote con una fecha,
  derivarla de `fecha_orden` + un plazo, o copiar la Fecha Programada). Si el
  volumen molesta más adelante, la primera es la que menos supone: un campo en la
  vista previa que rellena el archivo entero y se puede corregir orden por orden.

#### 2. Deuda de pruebas — lo que NO se ha visto funcionar en la app

El asistente **no tiene credenciales de administrador**, así que nada de las
últimas cuatro tandas se probó dentro de la aplicación. Lo que sí se verificó
—y cómo— va en la tabla de abajo; **lo marcado ❌ es lo primero que debería
mirar quien retome**.

**Ya verificado (con el método usado):**

| Qué | Cómo se comprobó |
|---|---|
| Matriz de estados nueva + trigger de EST-06 | Contra la Neon **real**, dentro de una transacción con **ROLLBACK**: 3 transiciones válidas, 4 inválidas, los 2 motivos obligatorios y que el trigger bloquee un `UPDATE` directo |
| La cadena de errores de Importar (editar tras guardar, reintentar, "Guardar todo" sin pendientes) | Reproducida con los datos reales del incidente, también bajo `ROLLBACK` |
| `.ics`: un archivo por franja, cancelación de sobrantes, hora de Colombia | Script sobre el servicio real |
| Correo HTML: sin `<style>`, sin clases, sin recursos externos, escapa el HTML | Script sobre la maqueta real |
| Camino Excel completo con el SIPAB real (**export de 99 órdenes**, 19-ago-2026) | `scripts/verificar-sipab.mjs`: 99 órdenes, ARL Bolívar 99 %, identidad cronograma+secuencia sin repetidas, las 99 fechas parseables, descripción real (no "Activa"), ciudad/dirección/contacto separados y `source_row` alineado con la hoja. También `base_datos_bolivar.xlsx` (31) y los dos Excel de ejemplo |
| Órdenes de ejemplo generadas | Leídas con el **mismo extractor del pipeline**: los 8 PDF con sus rótulos, los 2 Excel con sus 10 campos canónicos |
| Paginación (casos borde) | 20 comprobaciones: lista vacía, filtrar desde la última página, cambiar tamaño, navegar fuera de rango |
| Asignar con 2+ franjas · **persistencia** | En la Neon: 4 OS con 2 franjas y `fecha_programada` = inicio de la primera, en hora de Colombia |
| `ng build` y `tsc --noEmit` | Limpios en cada tanda (el build estuvo roto antes; ver trampa 20) |

**Sin probar en vivo (❌):**

| Qué | Por qué importa |
|---|---|
| **La migración de las 5 OS `EN VERIFICACIÓN`** | Es el punto 1 de §0: hasta correrla, esas órdenes no se pueden mover |
| **Cómo pinta Gmail los `.ics` separados** | Es el arreglo del problema que reportó el cliente (antes solo mostraba el primer evento) |
| **Cómo se ve el correo HTML** en Gmail y Outlook | La maqueta se validó por reglas, no por render |
| **El modal de asignación**: no marcar sobre ocupado, tope de horas, scroll único | Toda la tanda de correcciones del modal |
| **Importar** → subir 2+ archivos, guardar una fila suelta, ver la orden ya validada en la bandeja | El flujo central que cambió |
| **Scroll del PDF en responsive** | El arreglo se razonó y compiló, no se vio |
| Reprogramar bajando de 3 franjas a 2 (que la sobrante se tache en el calendario) | Viene pendiente de la tanda del 15-ago |

#### 3. Rematar lo que quedó a medias en la agenda

- **Franjas en la pre-asignación de un borrador.** Hoy, si la OS aún no está
  materializada, solo se guarda la fecha de inicio: las franjas se pierden. El
  pie del modal lo dice. Para arreglarlo de raíz hay que decidir antes otra cosa
  que ya venía torcida: al validar un borrador, la OS nace SIN PROGRAMAR y **no
  hereda ni el profesional ni la fecha** que se le habían anotado. O se hereda
  todo (profesional + franjas) o la pre-asignación sigue siendo un post-it.
- **El `.ics` con varios VEVENT es la apuesta menos verificada de la tanda.**
  Outlook y los calendarios de móvil los importan bien; Gmail, con
  `METHOD:REQUEST`, a veces solo muestra el primero. Si se confirma que Gmail se
  queda corto, la salida es mandar **un adjunto .ics por franja** en vez de uno
  con varios eventos. El cuerpo del correo ya lista todas las franjas, así que
  el profesional nunca se queda sin la información.
- **Las franjas no salen en el PDF del acta**, que sigue imprimiendo solo
  "Fecha programada" (el inicio de la primera). No se añadieron porque la fila
  del PDF se dibuja sin ajuste de línea y una lista larga se saldría de la caja;
  hay que darle salto de línea primero.
- **La rejilla de la app sigue en formato 24 h** (`14:00`) mientras el correo ya
  va en 12 h con AM/PM. Fue deliberado —en una columna de calendario el formato
  de 24 h ocupa menos y es lo habitual—, pero si se quiere unificar, el helper
  del frontend está en `validation.ts` (`aHoraTexto`).
- **La pre-cuenta (M9) no adoptó el formato nuevo de horas** (`4 y 30 min`): ahí
  las horas son una cantidad que se multiplica por una tarifa y viven en una
  columna numérica de una tabla. Decisión consciente; revisarla si el cliente
  pide coherencia total.

#### 4. Mejoras opcionales, ninguna comprometida

- Reasignar **una** OS suelta a otra empresa desde `/ordenes` (hoy solo se pueden
  fusionar fichas completas desde `/empresas`).
- Disparo automático del cierre mensual de M9 si el despliegue llega a tener cron.
  Con cron caerían también los recordatorios a los 3 y 7 días que el FRS propone
  como mitigación de riesgo (hoy el aviso de la víspera lo da el `VALARM` del .ics).
- Formatos a partir de un PDF base estampado, si el cliente lo pide.
- **Acotar la API por rol.** La matriz de permisos esconde las *vistas*, pero
  `GET /orders` y `GET /orders/:id` siguen abiertos a cualquier autenticado: un
  profesional que arme la petición a mano ve órdenes que no son suyas. `/mias` ya
  nace acotado; el resto no. No lo pide ningún requisito de forma explícita, pero
  el FRS describe al Profesional como "ver órdenes **asignadas**".
- Entregables del §6 del FRS que no son código: manual de usuario en PDF,
  despliegue en producción y capacitación. NF-07 (backups) sigue marcado
  "PENDIENTE VALIDAR" en el propio FRS.

---

## 4. Arquitectura

```
jdd_consultores_app/          ← raíz del monorepo (sin git)
├── jdd_consultores_app/      ← FRONTEND Angular 21   · repo git · :4001
│   ├── HANDOFF.md            ← este archivo
│   ├── CLAUDE.md
│   ├── .claude/skills/       ← jdd-context · jdd-backend-fase1 · jdd-ia-pipeline
│   └── docs/                 ← FRS y documentación (los ejemplos, en .gitignore)
└── sst_ws/                   ← BACKEND Node 20 + Express 5 · repo git · :4000
```

- **Frontend:** Angular 21 standalone, **Signals**, `OnPush` en todos los
  componentes, SSR activo → todo acceso a `localStorage`/`document`/timers va tras
  `isPlatformBrowser(inject(PLATFORM_ID))`.
- **Backend:** Express 5 (ESM), PostgreSQL en Neon (esquema `sst`), JWT + bcrypt,
  nodemailer, storage local/S3. Migración idempotente con `npm run migrate`.
- **IA del producto:** extracción con **OpenAI** (`gpt-4o-mini`, Structured
  Outputs). Gemini queda solo en auxiliares pendientes de migrar. Claude es la
  herramienta con la que desarrollamos, **no** va dentro del producto.

### Convenciones que hay que respetar

- **Antes de escribir un endpoint, revisar si ya existe** en
  `sst_ws/src/modules/*/*.routes.js` y `src/routes/index.js`.
- Todo HTTP del frontend pasa por `src/app/core/api.service.ts`; ninguna vista arma
  URLs a mano. Los métodos van comentados con su ID de requisito (ASG-01, VER-04…).
- Ninguna vista implementa su propio toast (`AlertService`) **ni su propio
  paginador** (`shared/paginacion.ts` + `shared/paginador/`).
- Reutilizar el design system de `src/styles.scss` (`.card`, `.btn`, `.pill`,
  `.form-field`, `.page-head`, `.alert`, `.spinner` y los tokens) en vez de estilos
  ad-hoc. Azul de marca `#000b50`.
- Comentarios en español explicando **por qué** (la regla de negocio o la trampa
  que se evita), no qué hace la línea.
- Vistas SQL que cambian de columnas: `DROP VIEW IF EXISTS` + `CREATE VIEW`.
  Columnas nuevas: `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`. `db/schema.sql`
  debe seguir siendo idempotente.

### Rutas del frontend

| Ruta | Carpeta | Qué es |
|---|---|---|
| `/dashboard` | `pages/dashboard` | KPIs y distribución por ARL |
| `/importar` | `pages/import` | Carga de Excel/PDF y extracción IA |
| `/ordenes` | `pages/validation` | **Vista central**: bandeja, validación, estados, asignación, verificación. Acepta `?os=<id>` |
| `/informes` | `pages/reports` | 5 pestañas: Órdenes, Profesionales, Satisfacción, Vencidas, Horas |
| `/precuentas` | `pages/billing` | M9: generar, enviar, seguir y exportar. 2.ª pestaña: tarifas |
| `/empresas` | `pages/companies` | CFG-02: maestro de clientes, ficha con sus OS y fusión de duplicados |
| `/profesionales` | `pages/professionals` | CRUD y agenda |
| `/configuracion` | `pages/settings` | Perfil · **Formatos y encuesta (CFG-03/ENC-03)** · umbral IA, usuarios, roles y permisos |
| `/soporte` | `pages/portal` | **Pública**: el profesional sube soportes (M6) |
| `/encuesta` | `pages/survey` | **Pública**: encuesta al cliente (M8) |
| `/precuenta` | `pages/precuenta` | **Pública**: el profesional acepta/rechaza su cobro (M9) |

> **Anatomía de `/ordenes`:** lista **borradores** (`sst.borradores_extraccion`), no
> `ordenes_servicio`. Una OS solo aparece ahí si nació de un borrador validado; las
> OS sembradas directamente en BD no se ven en esa pantalla.

---

## 5. Reglas de trabajo (entorno con datos reales)

- El `.env` apunta a una **BD Neon real** y a un **Gmail real**. Para probar
  cualquier flujo que envíe correo, levantar una instancia temporal:
  `PORT=4010 EMAIL_DRIVER=console SMTP_HOST="" npm run dev`.
- **Nunca correr `npm run seed:demo`**: hace TRUNCATE de órdenes, borradores y lotes.
- Probar sobre registros desechables propios y **borrarlos al terminar**. Si una
  prueba toca datos reales, dejarlos como estaban.

---

## 6. Trampas conocidas (registro; agregar las nuevas al final)

1. **Los servidores de dev se caen solos** y, peor, a veces siguen escuchando pero
   **sin `--watch`**, sirviendo código viejo sin avisar. Síntoma delator: una ruta
   pública nueva devuelve **401 en vez de 404** (cae al router de catálogos, que
   exige auth). Ante comportamiento raro, reiniciar antes de depurar.
2. Matar la instancia temporal de `:4010` con `Stop-Process -Force` en Windows se
   lleva por delante los procesos padre de `:4000` y `:4001`.
3. `node --watch` reinicia el backend de forma esporádica: un `ECONNRESET` suelto en
   mitad de una prueba no es un fallo del endpoint. Conviene que los scripts de
   prueba reintenten.
4. Las notificaciones referencian la OS/pre-cuenta por JSON (`datos->>'orden_id'`),
   **sin FK**: al borrar datos de prueba hay que limpiarlas a mano.
5. **Documentación fuera de git = documentación que miente.** Hasta el 13-ago-2026
   `docs/` y `.claude/skills/` vivían en la raíz del monorepo, que no es un repo:
   cada equipo tenía su copia, y las skills siguieron ordenando *"exclusivamente
   Fase 1, prohibido M8/M9/RPT-03..07"* mucho después de que esos módulos estuvieran
   construidos. Si vuelve a aparecer documentación nueva, **que nazca dentro de uno
   de los dos repos**.
5. Añadir una **vista nueva al sidebar** son cinco sitios, no uno: `VISTAS_SISTEMA`
   (`auth.service.js`, el backend valida contra esa lista), el seed de
   `permisos_rol`, el tipo `Vista` + `VISTAS` de `core/models.ts`, `NAV_ITEMS` de
   `shell.ts` (con su `@case` de icono en `shell.html`) y `vistasCatalogo` de
   `settings.ts`. Si falta el último, el permiso existe pero nadie puede editarlo
   desde Roles y permisos — así estuvo `precuentas` hasta ahora (ya corregido).
6. **Los NIT llegan con ruido de OCR** ('900.184.?52-1' contra '900.184.552-1' de
   la misma empresa). Agrupar empresas por NIT crea una ficha duplicada por cada
   error de lectura: la derivación de CFG-02 agrupa por **nombre normalizado** y
   se queda con el NIT que aparece en más órdenes. Contrapartida asumida: dos
   empresas reales homónimas quedarían fusionadas.
7. `node --watch` **no siempre recoge un archivo de módulo nuevo**. Síntoma: una
   ruta recién creada devuelve **404 con un token válido** (variante del punto 1,
   donde el 401 delata el router de catálogos). Reiniciar `:4000` antes de dudar
   del código.
8. `CREATE OR REPLACE VIEW` **solo admite columnas nuevas al final**. Al meter
   `ejecutadas_mes` en medio de `vw_kpis_dashboard` hubo que pasar a
   `DROP VIEW IF EXISTS` + `CREATE VIEW`, como ya hacen las otras vistas.
9. En un `UPDATE`, `COALESCE($n, campo)` **no distingue "no lo mandes" de
   "déjalo vacío"**: con textos que el formulario envía siempre (encabezado, nota
   al pie) hay que pasar un booleano aparte —`CASE WHEN $n::boolean THEN $m ELSE
   campo END`— o nunca se podrán borrar. Y ojo con `CASE` sobre un literal
   casteado (`'sin-cambio'::uuid`): Postgres puede plegarlo en tiempo de plan y
   reventar aunque esa rama no se tome.
10. **Trabajo terminado pero sin commitear es trabajo perdido para el otro equipo.**
    CFG-02, CFG-03/ENC-03 y CFG-05 estuvieron dos semanas completos, migrados en
    Neon y funcionando, pero solo en el árbol de trabajo de una máquina: el
    último commit de `jdd_consultores_app` era el de mover `docs/`. Como la BD
    Neon **sí** es compartida, el otro equipo veía las tablas nuevas sin el código
    que las usa, que es el peor de los dos estados. Al cerrar una tarea,
    commitear los **dos** repos.
11. **La tabla de estado de este archivo mentía por omisión.** Los módulos se
    rastreaban con rangos truncados del recorte de Fase 1 (`ASG-01..07` cuando el
    FRS llega a ASG-08, `SUP-01..05` cuando llega a SUP-07…), así que tres
    requisitos llevaban meses sin construir mientras el módulo figuraba en ✅.
    Al dar un módulo por cerrado, contar los requisitos **en
    `docs/1-requerimientos/requerimientos-completos.txt`**, no en esta tabla.
12. **La matriz de `permisos_rol` estaba corrupta en la BD compartida**: el rol
    admin tenía `importar`, `ordenes` e `informes` en FALSE y el profesional en
    TRUE — es decir, la asistente administrativa no veía el núcleo del producto.
    El código estaba bien; fue un guardado con el bug antiguo de los checkboxes
    (el que arregló la clave de `track` con el rol incluido, en `settings.html`).
    **El seed no lo repara**: usa `ON CONFLICT DO NOTHING` a propósito, para no
    pisar los ajustes que un administrador haya hecho. Si algún rol vuelve a
    perder vistas, hay que corregir las filas a mano contra los valores de
    `db/seed.sql`.
13. `profesionales.usuario_id` llevaba desde el primer esquema **NULL en todas
    las filas**: la costura existía y nadie la llenaba, porque la ficha y la
    cuenta se crean en pantallas distintas. Antes de construir sobre una columna
    de enlace, comprobar que tiene datos y no solo que existe.
14. Levantar el backend con `node src/server.js` **sin `--watch`** (por ejemplo
    para esquivar un `Start-Process` que falla en Windows) reproduce la trampa 1
    en su versión más engañosa: el servidor responde 200 y con datos, pero son
    los de antes del cambio. Aquí costó una ronda de depuración creer que una
    subconsulta nueva devolvía vacío cuando el problema era el proceso viejo.
15. Matar el backend temporal de `:4010` **no basta con parar el `npm run dev`**:
    npm deja vivo el proceso hijo de node, que sigue escuchando el puerto. Hay
    que matarlo por puerto
    (`Get-NetTCPConnection -LocalPort 4010 -State Listen` → `Stop-Process -Id`).
    Ojo con el punto 2: hacerlo con `:4000` y `:4001` levantados se los lleva por
    delante.
16. La rejilla de la agenda (modal de asignación) traduce minutos a píxeles en
    **dos sitios que hay que mantener a la par**: las constantes `AG_*` de
    `validation.ts` (posición de los bloques) y las variables `--ag-media` /
    `--ag-hora` de `.agenda__scroll` en `validation.scss` (las líneas de fondo,
    que son un `repeating-linear-gradient`, no elementos). Cambiar una sola
    descuadra los bloques respecto a las líneas sin que nada falle.
17. **Un correo de asignación puede salir sin un solo formato adjunto y nadie se
    entera.** `generateOrderDocuments` recorre `sst.plantillas` activas de la ARL
    (o sin ARL, que valen para todas); si no hay ninguna devuelve `[]`, el correo
    se manda igual y hasta prometía "adjuntamos los formatos". Estado al
    15-ago-2026: **Bolívar 2 plantillas, AXA Colpatria 1, Colmena 0** — por eso
    una OS de Colmena llega solo con el `.ics`. Ya avisa por los dos lados (el
    modal antes de asignar y el toast después, con `formatos_generados`), pero
    **el arreglo de fondo es cargar las plantillas de Colmena** en Configuración →
    Formatos y encuesta. Antes de dar por roto el envío de correo, mirar cuántas
    plantillas tiene la ARL de esa orden.
18. **`horas_asignadas` es NUMERIC y el driver lo entrega como texto: `"8.00"`.**
    Dos consecuencias que ya mordieron: (a) se imprimía tal cual en el correo y
    en los formatos ("Horas: 4.00"); (b) el parser del frontend quitaba los
    puntos por creerlos separador de miles y convertía **8 horas en 800**, con lo
    que el bloque de esa OS tapaba la columna entera de la agenda y se leía
    "06:00–806:00". Regla: el punto solo es separador de miles **cuando hay una
    coma** en el número. Formatear siempre con `utils/formato.js` (`horasTexto`,
    `horaAmPm`, `fechaHoraCO`), nunca interpolando el valor crudo.
19. En la rejilla, la celda bajo el puntero se calcula con
    `currentTarget.getBoundingClientRect()`, **nunca con `offsetY`**: si el
    puntero está encima de un bloque hijo, `offsetY` es relativo al bloque y la
    franja sale desplazada. Y el `preventDefault()` del arrastre se aplica solo
    cuando `pointerType !== 'touch'`; cancelarlo en táctil deja la agenda sin
    poder desplazarse en un móvil.

20. **`ng build` llevaba roto desde la tanda de la agenda y este archivo decía que
    estaba limpio.** `validation.scss` creció hasta 20.77 kB y se pasó del
    `maximumError: 20kB` del presupuesto `anyComponentStyle` de `angular.json`.
    El build **falla con código de error** pero imprime antes toda la tabla de
    chunks, así que mirando la cola de la salida parece que terminó bien. Al dar
    una compilación por buena, leer el renglón
    `Application bundle generation complete/failed`, no el listado. Presupuesto
    subido a 22/28 kB.
21. **El Excel SIPAB de Bolívar no trae fecha de vencimiento** y la app la exige
    para guardar: las 99 órdenes del SIPAB real salen sin ella y **se escriben a
    mano** (decidido con el cliente el 19-ago-2026). Antes de dar por rota la
    extracción, comprobar si el campo que falta **existe en la hoja**: los
    encabezados reales están en `SIPAB_HEADERS`
    (`services/extraction.service.js`) y el archivo tiene "Fecha Programada",
    que va a `fecha_orden`, pero ninguna columna de vencimiento.
22. **Cualquier Excel que no sea el SIPAB extrae CERO órdenes y se etiqueta
    "Bolívar 99%".** `runExtraction` manda al parser determinista todo lo que sea
    `.xlsx`, y `parseExcelSipab` solo cuenta una fila si trae cronograma o
    secuencia; además lee **únicamente `worksheets[0]`**. Probado con los Excel
    de programación de Colmena y AXA de `1-cliente-jdd/ordenes-reales/`: 0 órdenes las
    dos (en el de AXA la primera hoja se llama "LINK" y tiene 3 columnas). Ya se
    avisa con un mensaje que lo explica, pero la clasificación sigue mintiendo:
    el "Bolívar 99%" es por formato de archivo, no por contenido.
23. **Un borrador DUPLICADA no decía en qué estado estaba la OS con la que
    choca**, y eso llevaba a reimportar el archivo una y otra vez. Caso real en
    la BD: `OS-2026-0033` está SIN PROGRAMAR pero su borrador está
    `deshabilitado=true`, así que no aparece en la bandeja; el archivo se
    reimportó **4 veces**. Ojo con dónde vive cada dato: el estado es de
    `ordenes_servicio`, pero **`deshabilitado` es del borrador**, no de la OS.
24. En `borradores_extraccion` antiguos, **`duplicado_de` puede ser NULL aunque
    el estado sea DUPLICADA** (dos filas de julio-2026, de una versión anterior
    del código, y la FK es `ON DELETE SET NULL`). Todo lo que lea los datos del
    duplicado tiene que tolerar que no haya OS enlazada.

25. **Quitar un estado del ciclo no basta con tocar la matriz de
    `cambiar_estado_orden`: hay un TRIGGER aparte.**
    `fn_bloquear_regresion_ejecutada` bloqueaba TODA salida de EJECUTADA
    (EST-06), así que el rechazo de soportes seguía fallando aunque la función
    ya lo permitiera. Lo delató un script que probaba la matriz contra la Neon
    real dentro de una transacción con ROLLBACK; leyendo el SQL no se veía,
    porque el trigger está 20 líneas más arriba y el mensaje de error parecía de
    la función. Al cambiar reglas de dominio en BD, buscar **todos** los sitios
    que las imponen: función, trigger y CHECK.
26. **Probar contra la BD compartida sin ensuciarla: `BEGIN` … `ROLLBACK` con
    `SAVEPOINT` por caso.** Se pueden recompilar funciones, insertar una OS
    desechable y recorrer el ciclo entero; al final nada queda. Es la forma de
    verificar lógica de dominio real sin credenciales de la app y sin romper la
    regla de no tocar datos de clientes.
27. **Gmail solo pinta el PRIMER VEVENT de un .ics con `METHOD:REQUEST`.** Estaba
    anotado como sospecha desde el 15-ago y se confirmó con una captura del
    cliente: una visita de 2 franjas llegaba como "OS-… (1/2)" y la segunda mitad
    nunca entraba al calendario. La salida es **un adjunto .ics por franja**, no
    un archivo con varios eventos.
28. **En un correo HTML, Gmail descarta `<style>` y las clases CSS.** Todo va en
    `style=` por celda y sobre tablas; nada de flex, grid ni recursos externos
    (los clientes bloquean la carga). `services/email-layout.service.js` lo
    centraliza. Y mandar siempre `text` además del `html`: si falta, hay clientes
    que muestran el código.

29. **Un borrador YA VALIDADO se dejaba editar, y la edición no iba a ninguna
    parte.** `PUT /drafts/:id` escribía en `metadatos_extraccion` aunque la OS
    ya estuviera materializada; como la OS ya no lee ese JSON, el usuario
    "guardaba" una corrección que no tenía efecto y volvía a intentarlo. Caso
    real (16-ago): se corrigió el correo del contacto SST sobre un borrador ya
    validado y la OS conservó el anterior — se ve en la BD, el borrador quedó
    con `@udenar.com` y `OS-2026-0035` con `@gmail.com`. Ahora el PUT responde
    409 diciendo en qué OS seguir editando.
30. **Reintentar una operación que YA se completó no puede parecer un fallo.**
    Guardar una fila de la vista previa dos veces devolvía 400 "el borrador ya
    no está pendiente de revisión", y "Guardar todo" con el lote ya guardado
    devolvía 400 y hacía fracasar el envío completo. Los dos casos son
    *idempotencia*, no error: ahora responden 200 diciendo que ya estaba hecho y
    la vista quita la fila igual. Regla: si el efecto deseado ya se cumplió,
    responder éxito y decir que no se duplicó.
31. **"Referencia inválida" y "Error interno del servidor" son mensajes
    inservibles.** Postgres SÍ dice qué restricción y qué valor fallaron
    (`err.detail`, `err.constraint`), y no se estaba usando: el usuario veía un
    error de llave foránea sin saber de qué campo. `middleware/error.js` ahora
    traduce 23503/23502/23514 con el nombre del campo en castellano, registra la
    restricción exacta en el log y, en los 500, devuelve una **referencia corta**
    (`ref A3F9K2`) que aparece también en el log del servidor para poder
    encontrarlo después.
32. **`new URLSearchParams({ x: undefined })` NO omite la clave: la escribe como
    `x=undefined`.** Ese texto viaja como un filtro real y, contra una columna
    uuid o un enum, Postgres responde `22P02` → 400 y la pantalla se queda vacía
    (así murió `/precuentas`). En el frontend las cadenas de consulta se arman
    **solo** con `queryString()` de `core/api.service.ts`, que descarta vacíos;
    en el backend, un filtro de query vale únicamente si trae valor real.
33. **En un `<select>` con las `<option>` generadas por `@for`, `[value]` en el
    `select` no funciona.** El binding se aplica antes de que existan las
    opciones, el navegador descarta el valor y se queda con la primera: el
    selector de "Filas" enseñaba 10 mientras la tabla paginaba de 25 en 25, y
    solo se sincronizaba si el usuario lo tocaba. La opción vigente se marca con
    `[selected]` en la `<option>`, no con `[value]` en el `<select>`.
34. **Un control que muestra un valor distinto del que el sistema usa es peor que
    uno roto**: el usuario no tiene motivo para desconfiar de él. Las dos
    trampas anteriores son el mismo error visto desde dos sitios. Cuando un
    componente pinte un estado, el valor pintado y el aplicado tienen que salir
    de la misma señal.
35. **Un `@else` no es "el caso de error": es TODO lo demás.** El portal de
    soportes pintaba el formulario con `@if (!sent() && !error())` y el banner de
    éxito en el `@else`, así que un fallo del servidor mostraba a la vez el error
    y "Soportes enviados con éxito · Estado: EJECUTADA". El profesional se iba
    convencido de haber entregado. **El estado de éxito se pinta con su propia
    condición afirmativa** (`@if (sent())`), nunca por descarte.
36. **Cuando el código y la BD discrepan, mirar la BD ANTES de tocar el código.**
    El error de soportes parecía del backend y el backend estaba bien: lo que
    fallaba era `sst.cambiar_estado_orden`, que en Neon seguía teniendo la matriz
    de cinco estados porque la migración nunca se había corrido. Un
    `pg_get_functiondef` contra la base viva lo resolvió en un minuto. Las
    funciones y los triggers **no viajan con el `git pull`**.
37. **"Comprimir al máximo" no es una sola operación: depende del contenido.**
    Rasterizar páginas encoge un 86 % un PDF escaneado y **engorda un 19 %** uno
    vectorial, además de quitarle el texto seleccionable. La regla que funciona
    es medir cada estrategia y quedarse con la más pequeña, **nunca por encima
    del original**, y exigir un ahorro grande antes de aceptar una que degrada
    la calidad.
38. **El nombre de archivo que manda el navegador viene en latin1.** busboy no
    lo decodifica: `simbolos ¿?¡!.pdf` se guarda como `simbolos Â¿?Â¡!.pdf` y
    cualquier tilde de un nombre en español queda rota. Se arregla
    reinterpretando (`Buffer.from(n,'latin1').toString('utf8')`), comprobando
    antes que el resultado no traiga el carácter de reemplazo — si lo trae, el
    nombre ya venía bien y tocarlo lo estropea.
39. **Un servidor de pruebas que "ya está levantado" puede ser el viejo.** Al
    relanzar en el mismo puerto, el proceso anterior seguía escuchando, el nuevo
    moría con EADDRINUSE en segundo plano y las pruebas iban contra el código
    antiguo: un arreglo correcto parecía no funcionar. Comprobar el PID del
    puerto (`netstat -ano | grep :4010`) antes de dar por buena una prueba.
40. **Un archivo más pequeño no es un archivo bueno.** Las dos veces que la
    compresión se rompió, el síntoma fue un ahorro *estupendo* (99 %) sobre un
    contenido borrado. Cuando se mida compresión hay que medir también la
    **tinta** del resultado (porcentaje de píxeles no blancos), no solo los
    bytes. Vale igual para cualquier conversión: PDF→imagen, redimensionados,
    miniaturas.
41. **`new Image(); img.src = buffer` de `@napi-rs/canvas` miente.** Deja el alto
    y el ancho listos enseguida, así que el código parece correcto y hasta
    escala bien, pero los píxeles no están decodificados cuando llega el
    `drawImage`. Usar siempre `await loadImage(buffer)`.
42. **pdf.js fuera del navegador no dibuja las fuentes estándar.** Sin
    `standardFontDataUrl` apuntando a `pdfjs-dist/standard_fonts/`, cualquier
    PDF que use Helvetica o Times sin incrustarlas se **renderiza sin su texto**,
    en silencio. Afecta al rasterizado de soportes y a cualquier verificación
    visual: un formato relleno que "sale en blanco" al renderizarlo con pdf.js
    puede estar perfectamente bien — comprobarlo aplanando el PDF y extrayendo el
    texto antes de tocar nada.
43. **Los formatos "en blanco" que entrega una ARL no lo están.** Los PDF de
    Bolívar traían valores de la última vez que alguien los usó (`PECAT`, el
    nombre del aliado) y el `.docx` de Colmena venía con los datos completos de
    una sesión anterior. Antes de usar una plantilla nueva, volcar sus campos y
    limpiarlos.
44. **Un endpoint con dos ramas debe devolver la MISMA forma.** `POST
    /orders/:id/assign` ponía `correo_enviado` en la raíz al asignar completo y
    dentro de `data` al guardar un avance. El frontend leía la raíz, encontraba
    `undefined`, lo tomaba por `true` y habría anunciado un correo que nunca
    salió. Si una rama devuelve menos, que devuelva menos **en el mismo sitio**.
45. **Una validación de más en la UI puede tapar una función entera del
    backend.** El botón de asignar exigía la visita completa, así que el guardado
    parcial que el backend implementa —y que es la única forma de cambiar de
    profesional en una orden de muchas horas— era inalcanzable desde la app.
    Cuando el servidor tiene una rama que el cliente nunca puede provocar,
    sobra la rama o sobra la validación; aquí sobraba la validación.
46. **Word recoloca el texto y no avisa.** Rellenar un `.docx` por sustitución de
    texto funciona hasta que el dato hace que la línea no quepa: entonces la
    casilla salta de renglón y el formato se descuadra. Para un formato que se
    imprime tal cual, convertirlo una vez a PDF y dibujar el valor sobre la raya
    es más fiable que pelearse con el flujo de Word.
47. **`npm start` no recarga; `npm run dev` sí.** `start` es `node --import tsx src/server.js` y `dev` añade `--watch`. Un servidor de desarrollo levantado con `npm start` se queda con el código del momento en que arrancó, así que un arreglo correcto "no funciona" y se busca el fallo donde no está. Comparar `CreationDate` del proceso con el `LastWriteTime` del archivo lo resuelve en un minuto (hermana de la trampa 39).
48. **La campanita NO es avisar.** `notificaciones` cuelga de
    `profesionales.usuario_id`, y muchas fichas no tienen cuenta enlazada: una
    notificación interna para alguien que trabaja en campo y no entra a la
    plataforma no llega a nadie. Cualquier aviso que le cambie el trabajo al
    profesional —rechazo de soportes, reprogramación— tiene que salir **por
    correo**, y la campanita queda como refuerzo. Así estaba el rechazo de
    soportes desde que se construyó.
49. **Un tope que sirve para dibujar no sirve para calcular.** `duracionDeOrden()`
    acotaba las horas a un día porque el bloque de la agenda no puede desbordar
    la columna, y ese mismo tope se aplicaba al total de la orden: una OS de 50 h
    se creía de 24 y no había forma de programarla. Si un valor se usa para
    pintar Y para decidir, o son dos funciones o el tope acaba en la decisión.
50. **"No confirmado" no es "sí".** Un `if (respuesta.correo_enviado === false)`
    trata la ausencia del campo como éxito, y la ausencia es justo lo que
    devuelve un backend que falló o que corre una versión anterior. Para algo que
    hay que dar por hecho —un aviso, un cobro, un envío— la condición se escribe
    en positivo: `!== true`.

51. **El dedup que llega tarde es un dedup que cuesta dinero.** Detectar el
    duplicado DESPUÉS de la extracción da el resultado correcto y la factura
    equivocada. Si la comprobación se puede hacer sin el modelo —una huella, un
    número que ya está en la BD— hay que hacerla antes de llamarlo, y repetirla
    en el endpoint: el gasto se decide en el servidor, no en la pantalla.

52. **Borrar el binario dentro de la transacción es perder el archivo.** Al
    reemplazar un soporte, la fila se borra dentro y el objeto **después** de
    confirmar: si se hace al revés y algo falla, el rollback devuelve la fila a
    una BD que apunta a un archivo que ya no existe. Y al contrario, un fallo
    borrando el objeto no puede tumbar la carga: un huérfano en el
    almacenamiento se limpia; un soporte perdido, no.

53. **Un parámetro que solo se compara con `IS NULL` no tiene tipo.** Postgres
    responde `42P08 could not determine data type of parameter $2` a un
    `CASE WHEN $2 IS NULL` cuando el valor llega en null: no hay nada de donde
    deducir el tipo. Se arregla con el cast explícito (`$2::text[]`), y solo
    aparece en la rama en la que el parámetro va vacío — que es justo la que
    cierra el flujo.

54. **El mensaje de relleno del cliente miente cuando el fallo es de red.** Un
    `err?.error?.error || 'El servidor rechazó la operación'` enseña esa frase
    cuando no hubo servidor que rechazara nada: el portátil está sin red. La
    causa (status 0, 401, 413, 5xx) tiene que ganarle al respaldo de la vista; el
    respaldo solo vale cuando el fallo sí es de la operación.

55. **Una pregunta nueva no llega sola a los formularios ya enviados.** Cada
    encuesta guarda SUS enunciados (para poder leerse como se envió), así que
    añadir una pregunta deja fuera a todas las que están en la bandeja del
    cliente sin responder. Se arregla completando los enunciados **al leer**
    (`conDefectos`), no al guardar: la redacción vieja se respeta y la pregunta
    nueva aparece igual. Y ojo con `sst.configuracion`: si hay una redacción
    guardada, gana sobre el valor por defecto del código — cambiar el default no
    cambia nada en un sistema que ya arrancó.

56. **`$$` en la cadena de reemplazo de `String.replace()` se convierte en `$`.**
    Editar SQL con `s.replace(viejo, nuevo)` destrozó en silencio cada bloque
    `DO $$ … END $$;` insertado —quedaron como `DO $ … END $;`— y el fallo solo
    apareció al enviarlo a Postgres ("syntax error at or near \"$\""). Con
    función de reemplazo (`s.replace(viejo, () => nuevo)`) no hay interpretación
    de patrones. Es el mismo motivo por el que `$&` o `$1` desaparecen.

57. **Un valor de enum nuevo no se puede USAR en la misma transacción en que se
    agrega.** `ALTER TYPE … ADD VALUE` sí corre dentro de una transacción
    (PG ≥ 12), pero cualquier vista o consulta que nombre el valor nuevo falla
    con "unsafe use of new value". Y `schema.sql` se aplica en UNA sentencia
    múltiple, es decir, una sola transacción. Por eso el ALTER vive en
    `db/migrate.js` (`asegurarEstados`), antes del esquema, y el `CREATE TYPE`
    del esquema ya trae el valor para las bases nuevas.

58. **Cambiar el código no cambia lo que ya está guardado.** El aviso de
    encuesta se arregló para llevar al profesional y siguió llevando a la orden:
    las filas anteriores no tenían el dato nuevo en su `datos` JSONB y el
    fallback hacía su trabajo. Cuando una función depende de un campo que se
    acaba de añadir a datos históricos, el cambio no está terminado hasta que se
    rellenan — y hay que probarlo con una fila VIEJA, no solo con una recién
    creada.

59. **Un precio leído por clave foránea reescribe el pasado.** Si la orden
    consulta el valor hora del catálogo cada vez que se muestra, subir una
    tarifa cambia de golpe todo el historial — incluidas las cuentas ya
    enviadas y aceptadas. Los datos que sostienen un acuerdo (precios, tarifas,
    porcentajes) se COPIAN en el momento del acuerdo; la clave foránea se queda
    para la categoría, que sí es estable. Aquí el acuerdo es la asignación del
    profesional.

60. **Una fila que agrupa dos cosas distintas termina escondiendo una.** La
    cuenta de cobro y el trabajo pendiente se pintaban en la MISMA fila
    (profesional + mes): si había cuenta, mandaban sus cifras congeladas, y todo
    lo que se finalizara después quedaba tapado sin ningún aviso. Cuando dos
    conceptos tienen ciclos de vida distintos —uno se congela, el otro sigue
    creciendo— son dos filas, aunque compartan la clave por la que se agrupan.

61. **Un rol no es una capacidad.** El panel de inicio se bifurcaba por
    `rol === 'profesional'` para enseñar la agenda de campo, y el día que ese rol
    pasó a ser personal administrativo, gente que no sale a visitas aterrizó en
    una pantalla pidiéndoles una ficha que no necesitan. Lo que decidía no era el
    rol sino tener FICHA enlazada; cuando una pantalla depende de "tener algo",
    la condición se escribe sobre ese algo y no sobre la etiqueta que suele
    acompañarlo.
60. **Leer una columna "por parecido" mapea la columna equivocada, y no se nota
    porque el campo NO queda vacío: queda con un valor plausible.** El SIPAB de
    Bolívar tiene `Descripcion Estado Empresa` (el estado de la EMPRESA:
    "Activa") y, catorce columnas después, `Descripcion` (el título de la
    actividad). El mapeo buscaba encabezados por subcadena y se quedaba con la
    primera coincidencia, así que **las 99 órdenes del SIPAB real entraban con
    descripción "Activa"** y el formato oficial AT-028 imprimía "Activa" como
    Tema de la sesión. Lo mismo pasaba con `Ubicacion Actividad`, un texto de
    cinco datos que entraba entero en la casilla "Ciudad". Sobrevivió meses
    porque las comprobaciones anteriores contaban órdenes extraídas, no
    contenido. Cuando el formato de origen es fijo, mapear por **nombre exacto**
    y declarar también las columnas que NO se extraen. Y al verificar una
    extracción, mirar el VALOR de cada campo, no solo que haya salido algo.

61. **La misma columna de Excel puede traer dos tipos.** En "Fecha Programada"
    del SIPAB real, 23 de 99 celdas son fechas de Excel y las otras 76 son el
    texto `01/aug/2026` (mes abreviado **en inglés**). `parseFechaCO` entendía
    `DD/MM/YYYY` e ISO, así que esas 76 órdenes se guardaban con la fecha en
    blanco sin un solo error en el log. Un archivo de ejemplo generado por
    nosotros no lo habría revelado: lo escribíamos siempre con el mismo tipo.
    Al mirar un Excel nuevo, contar los TIPOS de cada columna, no solo el
    primer valor.

62. **"Tarda más de lo esperado" no significa que algo fallara.** La vista de
    Importar daba un archivo por fallido cuando su lote no terminaba en 30
    intentos de 700 ms (21 s), y el SIPAB real de 99 órdenes tardaba 25 s: el
    servidor lo procesaba entero, sin un solo error, y el usuario leía "1
    archivo(s) no se pudieron procesar" mientras sus 99 borradores esperaban en
    la base. Ante un fallo de importación, **mirar primero `lotes_importacion` y
    `borradores_extraccion`**: si el lote está PROCESADO, el problema está en la
    espera del cliente, no en la extracción. Y un presupuesto de espera se mide
    en tiempo, no en intentos.

63. **Una consulta por fila se nota cuando el archivo crece.** El pipeline
    preguntaba a la base la identidad duplicada y el tipo de orden **por cada
    orden extraída**: con un PDF (1 orden) era invisible, con un SIPAB de 99 eran
    ~260 idas y vueltas a una base remota. Al escribir un bucle que toca la base,
    pensar en el archivo más grande que va a llegar, no en el que se tiene
    delante para probar.

64. **Excel no tiene tipo "hora".** Una hora suelta se guarda como una fecha en
    el día cero de Excel (30-dic-1899) con formato `h:mm`, así que llega al
    código como `1899-12-30T08:00Z`. Formatearla como fecha —lo que hacía la
    vista previa de la hoja— deja en pantalla `1899-12-30`, que parece un dato
    corrupto y no lo es. Antes de dar por buena una columna de fecha, mirar
    también `cell.numFmt`.

65. **Un número no es una hora porque esté en la fila de una orden.** "Act
    Programadas" del SIPAB solo son horas cuando `Unidad Medida` dice HORAS; en
    UNIDADES es una cantidad de actividades. Un "1" ahí convertía una
    investigación de accidente en una orden de una hora. Y "Hora Programada", que
    parecería la alternativa, es la hora de INICIO de la visita: no hay duración
    en el archivo. Cuando el dato no está, **no hay que deducirlo**: se deja
    vacío y se marca obligatorio para que lo escriba quien revisa.

66. **Un aviso que no se apaga deja de ser un aviso.** El "⚠ Baja confianza" se
    pintaba contra la confianza que trajo la IA, que no cambia hasta guardar: se
    corregía el campo y seguía marcado, así que en un formulario con cuatro
    campos rojos no se sabía cuáles quedaban por revisar. Un indicador de "esto
    hay que mirarlo" tiene que responder a lo que la persona acaba de hacer, no
    al estado con el que se cargó la pantalla.

67. **`count(*) + 1` no es un número de serie.** El código OS-YYYY-NNNN se
    repartía contando filas: dos confirmaciones en paralelo —la vista manda una
    petición por archivo— sacaban el mismo número, y borrar una orden bastaba
    para que el conteo apuntara a un código ya usado. El síntoma llegaba
    disfrazado: media tanda guardada, media no, y un "duplicate key" que el
    usuario atribuyó al NIT repetido de la empresa. Para numerar hay que partir
    del **máximo usado** y repartir bajo un cerrojo (`pg_advisory_xact_lock`).
    Y antes de creerse la causa que sugiere el síntoma, reproducirla: aquí la
    hipótesis del NIT se descartó en diez minutos con dos órdenes desechables.

68. **Un catch que se traga el error también se traga su traducción.** El bucle
    que confirma el lote captura cada fallo para que una orden no tumbe a las
    demás, y así se salta el manejador de errores de Express: lo que llegaba a
    pantalla era el mensaje crudo de Postgres. Donde se atrapa un error para
    seguir adelante hay que traducirlo a mano y mandar el original al log.
64. **Navegar a la pantalla en la que ya estás no es navegar.** El aviso de la
    campanita mandaba a `/precuentas` sin parámetros: desde cualquier otra
    pantalla funcionaba, y desde Cuentas de cobro el clic no hacía absolutamente
    nada —misma URL, sin cambios que el router pueda anunciar—. Es el caso que
    más se prueba mal, porque quien prueba viene de otra pantalla. Cuando un
    aviso apunta a una vista, lo que abre tiene que viajar en la URL (aquí,
    `?cuenta=<id>`) y la vista tiene que escuchar el parámetro, no leerlo una vez
    al construirse. Y conviene limpiarlo después: con el parámetro puesto, el
    segundo clic sobre el mismo aviso vuelve a ser la misma URL.

65. **"Cerrada" no es un solo estado.** Una cuenta de cobro aceptada y una
    rechazada se trataban igual —ninguna se regenera— y de ahí salían dos
    problemas a la vez: sobre la rechazada, "Generar" no encontraba trabajo (sus
    órdenes seguían atrapadas dentro) y anunciaba éxito sin crear nada; y para
    salir del atasco quedaba un botón que dejaba al administrador **aceptando la
    cuenta en nombre del profesional**, que es precisamente la firma que
    autoriza el pago. Un acuerdo cerrado (aceptada) y un documento devuelto
    (rechazada) parecen el mismo estado terminal y no lo son: uno es final, el
    otro es un paso atrás en el flujo. Y cuando la única salida de un estado es
    un botón que rompe una regla del negocio, el que sobra es el botón: falta el
    camino de vuelta.

69. **`SELECT *` en una vista se congela al CREARLA, no al consultarla.**
    `vw_ordenes_expandidas` es `SELECT o.*`, así que parece que hereda sola
    cualquier columna nueva de `ordenes_servicio`. No: Postgres expande esa lista
    en el momento de crear la vista. Se añadieron `tipo_servicio_arl` y
    `modalidad_ejecucion` a la tabla, se comprobó con
    `information_schema.columns`… y la vista seguía sin ellas.
    El fallo habría sido **silencioso y del peor tipo**: todo compila, la orden se
    guarda con sus datos, y el AT-031 sale con las casillas sin marcar porque
    `getOrderExpanded()` —que lee de la vista— entrega los dos campos en
    `undefined`. `db/schema.sql` ya hace `DROP VIEW` + `CREATE VIEW` por este
    motivo, pero **quien aplique solo un trozo del esquema tiene que arrastrar la
    vista también**. Y antes de soltarla, mirar quién depende de ella
    (`pg_depend` + `pg_rewrite`): un `DROP` sin `CASCADE` falla si hay
    dependientes, y con `CASCADE` se lleva por delante lo que no debía.
    Regla: **tras un `ALTER TABLE … ADD COLUMN`, comprobar que la columna
    aparece en la VISTA de la que lee el código, no solo en la tabla.**

70. **Los grupos de opción de un PDF pueden compartir valor de exportación.**
    Los seis botones de "Tipo de Actividad" del AT-031 de Bolívar —y los dos de
    "Tipo de Servicio"— exportan todos `"Opción1"`, así que
    `form.getRadioGroup('Group1').select('Opción1')` **enciende los seis**. Es la
    razón por la que la casilla se rellenaba a bolígrafo. La salida es no usar la
    API de formulario: dibujar la marca sobre el rectángulo del widget elegido,
    como ya se hacía con los PDF planos. Y **verificarlo mirando dónde cae el
    texto**, no dando por buena la llamada: `scripts/inspeccionar-formato.mjs`
    saca las coordenadas de cada widget y de cada rótulo impreso, que es lo que
    permite decir "la equis está en la casilla de la T" sin abrir el PDF.

71. **`useSystemFonts: true` hace que pdf.js NO DIBUJE el texto de las fuentes
    estándar, y sin dar un error.** Costó media hora de la fase 2. Al rellenar el
    PSP-F-007 de Colmena, el formato salía **en blanco** al renderizarlo a
    imagen… pero extrayendo el texto del mismo PDF los valores estaban ahí, en
    las coordenadas correctas. Se descartaron por el camino un recorte sin
    cerrar (se dibujó un rectángulo rojo: se veía) y la falta de
    `standardFontDataUrl`. El culpable era `useSystemFonts: true`, que trae medio
    ejemplo de internet: pdf.js prefiere una fuente del sistema, en Node no hay
    ninguna, y se salta el texto en silencio. Fuera del navegador van **los dos**:
    `standardFontDataUrl` con una RUTA DE FICHERO acabada en separador (no un
    `file://`) y `useSystemFonts: false`. `services/compress.service.js` ya lo
    tenía bien; el script de inspección no.
    Dos lecciones: **un renderizador puede mentir**, así que antes de creerse que
    un PDF salió mal hay que comprobar si el fallo es de quien lo mira; y la
    prueba decisiva es dibujar algo que no dependa de la parte sospechosa (un
    rectángulo, no más texto).

72. **Un valor está en el PDF y aun así está mal puesto.** En un formato sin
    formulario, las etiquetas del texto NO dicen dónde va cada dato: en una tabla
    el rótulo puede estar encima de su celda, a la izquierda o dentro. Deducir las
    coordenadas del texto produce un PDF impecable con los datos en la columna de
    al lado, que nadie detecta hasta que la ARL devuelve el soporte. Hay que
    **mirar la hoja** (`inspeccionar-formato.mjs --png … --zona x0 y0 x1 y1`)
    antes de medir, y **volver a mirarla ya rellenada** después.

73. **Invertir el significado de una columna cuesta mucho más que añadir otra.**
    La petición del suplente pedía, leída literalmente, que
    `profesional_asignado_id` pasara a ser "el registrado ante la ARL" y que el
    ejecutor fuera un campo nuevo. Sobre esa columna están construidas la agenda,
    las ocupaciones, `vw_horas_ejecutadas`, `vw_profesionales_desempeno`, la
    cuenta de cobro, la encuesta, `/orders/mias`, el panel del profesional y la
    campanita: darle otro sentido obliga a repasarlo todo y a equivocarse en
    algún sitio, y el fallo aparecería como "le pagamos a quien no fue" semanas
    después. Se añadió `profesional_formatos_id` y **el cambio se concentró en
    una línea de `generateOrderDocuments`**. Regla: cuando una petición parece
    redefinir un campo central, mirar primero cuántas cosas leen ese campo — casi
    siempre lo barato es un campo nuevo para el papel nuevo.

74. **Un eje de estado nuevo no va dentro del enum de estados que ya existe.**
    El estado de facturación (NO FACTURADA → … → PAGADA) es ortogonal al ciclo de
    la OS: una orden FINALIZADA puede estar en cualquiera de los cinco. Meterlo
    en `sst.estado_orden` habría dado un producto cartesiano (`FINALIZADA
    RADICADA`, `FINALIZADA PAGADA`…) y habría que rehacer la matriz de
    transiciones y el trigger de EST-06. La señal de que son dos ejes y no uno:
    **las transiciones de uno no dicen nada de las del otro**. Lo mismo en
    pantalla — el eje nuevo es un **filtro** junto a las pestañas, no una pestaña
    más, porque como pestañas serían el producto de los dos.

75. **En una operación por lotes, fallar entero es peor que fallar en parte.**
    `PATCH /orders/cobro` recibe cuarenta ids y algunos pueden no estar
    FINALIZADOS. Rechazar el lote completo obligaría a quien marca a encontrar
    cuál sobra sin que nadie se lo diga. Se mueve lo que se puede y se devuelven
    **enumeradas por código** las que quedaron fuera, con el motivo. Y repetir el
    mismo estado no es un error, pero **no se escribe historial**: una fila
    idéntica más tapa el cambio de verdad.

76. **Dos cifras que se parecen y no son la misma: lo que se le cobra a la ARL y
    lo que se le paga al profesional.** `valor_total` es el valor de la orden
    según el documento de la ARL; `valor_cobro_total` es horas × valor hora del
    profesional. El informe de facturación usa el PRIMERO —es lo que hay por
    cobrar— y Cuentas de cobro el segundo. Cambiarlos de sitio no rompe nada, no
    da ningún error, y produce un pendiente de cartera que no existe. Cuando dos
    columnas de dinero conviven en la misma tabla, la columna del informe hay que
    elegirla explícitamente y **decir en la pantalla cuál es** ("Valor ARL").

77. **Quitar un valor de un enum de Postgres obliga a recrear el tipo, y con él
    todas las vistas que lo tocan.** `ALTER TYPE … ADD VALUE` añade; para quitar
    hay que crear el tipo nuevo, convertir CADA columna con un `USING`, hacer
    `DROP TYPE` y renombrar. Y como `vw_ordenes_expandidas` es `SELECT o.*`,
    depende de la columna: hay que tumbarla ANTES (trampa 69 otra vez) y
    recrearla después. Se descubre porque el ALTER falla con «cannot alter type
    of a column used by a view». El `DEFAULT` de la columna también hay que
    soltarlo y reponerlo, o el ALTER se queja del literal.

78. **Un catálogo leído por JOIN no es lo mismo que un valor congelado.** Los
    viáticos guardan `viaticos_tipo_id` (la categoría) **y** `viaticos_valor` (el
    importe de ese momento), igual que `tipo_orden_id` y `valor_hora_cobro`.
    Tentador es leer el importe por el JOIN y ahorrarse la columna: entonces
    subir un viático en Configuración reescribe hacia atrás todas las órdenes ya
    cargadas, incluidas las de cuentas de cobro ya enviadas. Cuando un catálogo
    alimenta un importe, la fila que lo usa se queda con una copia.

79. **Un ancho de modal "fluido" no sirve para todos los modales.**
    `width: min(420px + 38vw, 1400px, …)` está pensado para los que llevan dos
    columnas o una tabla; aplicado a un formulario de tres campos deja un
    desplegable de 1400 px en un monitor de 27" —y de 940 px en un portátil, así
    que no es "cosa de pantallas grandes"—. Los diálogos cortos llevan
    `.modal--slim`, con ancho fijo.

80. **Un heredoc del shell sin comillas se come los `$` dobles.**
    `DO $$ BEGIN … END $$;` escrito con `cat > archivo <<EOF` llega al archivo
    como `DO $ BEGIN … END $;`, que **no** es una comilla de dólar válida. No se
    nota hasta que alguien corre el SQL entero sobre una base nueva, porque sobre
    la existente nadie vuelve a ejecutar `schema.sql`. Para SQL con `$$`:
    delimitador entre comillas (`<<'EOF'`) o escribir el archivo con la
    herramienta de edición, no por el shell. Lo mismo vale para los backticks y
    los `${…}` de un `node -e` multilínea.

81. **Dos listas paralelas que describen lo mismo SIEMPRE se separan.** En
    `entrega-arl.service.js` cada regla declaraba `formatos` (lo que se manda) y
    `soportes` (lo que se pide de vuelta), escritos a mano uno al lado del otro.
    Bastó tocar los formatos una vez para que el correo de una asistencia técnica
    de Bolívar mandara **un** documento y pidiera **dos**, y el desajuste no lo ve
    nadie: no revienta nada, solo le pide al profesional un papel que no existe.
    Hoy `soportes` se **deriva** de `formatos` (mapa `DEVUELVE`) y a mano solo se
    declara `extras` — lo que vuelve sin haber ido adjunto. La comprobación de
    coherencia va **al importar el módulo** y lanza: un formato sin casilla
    asignada solo se notaría revisando los soportes de una visita que ya ocurrió.

82. **Una variable calculada y nunca usada es media función a medio cablear.**
    `queDevolver` llevaba semanas calculándose en el correo de asignación y no se
    imprimía en ninguna parte: la versión HTML sí listaba los soportes, la de
    texto plano seguía diciendo «los soportes firmados» en abstracto, que es
    justo lo que ese bloque vino a quitar. El comentario de encima describía la
    versión terminada, así que leyéndolo parecía hecho.

---

83. **Un `schema.sql` que solo se ha aplicado sobre una base que ya existía no
    está probado.** Dos `ALTER TABLE sst.borradores_extraccion ADD COLUMN`
    (`tipo_orden_id`, `tipo_viatico_id`) vivían en la línea 498 y la tabla se
    crea en la 678. Contra la Neon compartida nunca dio la cara —la tabla ya
    estaba de antes—; al levantar la base del VPS desde cero, la migración murió
    en el primer intento con *relation "sst.borradores_extraccion" does not
    exist*. **El archivo llevaba meses siendo incorrecto y nadie podía saberlo.**
    Conviene levantar una base desechable de vez en cuando y correr `migrate`
    entero contra ella.

84. **`allowedHosts: []` no significa "sin restricción": significa "ningún host".**
    `angular.json` lo traía vacío, así que el motor SSR de Angular rechazaba
    TODAS las peticiones y caía a renderizado de cliente. Lo peligroso es cómo
    fallaba: **HTTP 200** con `<app-root></app-root>` vacío (1.568 bytes en vez
    de 14.824). Ni un error en pantalla, ni en la respuesta — solo en
    `journalctl -u orbita-web`, y con el aviso de que *"esto será un 400 Bad
    Request en una versión mayor futura"*. Es decir: hoy degrada callado y
    mañana la aplicación no carga. **Ante cualquier duda con el SSR, mirar el
    tamaño de lo que hay DENTRO de `<app-root>`, no el código HTTP.**

85. **La zona horaria del servidor cambia de MES, no solo de hora.** El VPS nació
    en UTC; Colombia es UTC-5 y la máquina de desarrollo también, así que esto
    era invisible en local. Una orden del **30 de septiembre a las 8 de la noche**
    en Bogotá es el **1 de octubre** en UTC: se habría cobrado en el periodo
    equivocado sin dar un solo error. `utils/formato.js` ya fijaba
    `America/Bogota` a propósito, y `pdf.service.js:56` guarda el comentario de
    cuando esto mordió la vez anterior, pero el PDF de la cuenta de cobro seguía
    dependiendo de la zona del proceso. Se arregló en la raíz
    (`timedatectl set-timezone America/Bogota` + `timezone` en Postgres).
    **En un despliegue nuevo, comprobarlo antes que nada.**

86. **`npm run migrate` siembra datos que en producción no se quieren, y los
    vuelve a sembrar cada vez.** Crea la cuenta CLIENTE aunque no se use, tres
    **profesionales inventados** (`cmendoza@jdd.com` y compañía) y —desde
    `schema.sql`— tres **tipos de orden con valor hora inventado** (120.000,
    85.000, 95.000), que es de donde sale lo que se le paga al profesional. En
    el VPS se borraron a mano tras migrar; **un `migrate` futuro los recrea**.

87. **Una deploy key de GitHub sirve a UN solo repositorio.** Al pegar la misma
    llave en el segundo repo, GitHub responde *"Key is already in use"*. Con dos
    repos hacen falta **dos llaves** y alias de host en el `~/.ssh/config` del
    servidor (`github-front`, `github-ws`), porque las dos apuntan a
    `github.com`. Comprobar con `git ls-remote` antes de clonar: falla mucho
    más barato.

88. **`exceljs` solo entiende `.xlsx` (OOXML/zip); ante un `.xls` binario
    (BIFF/OLE2, el formato viejo de verdad, no solo la extensión) no lanza
    error: `workbook.xlsx.load()` arma en silencio un workbook de **0 hojas**.**
    Así llegó un SIPAB real de Bolívar el 16-sep-2026 —exportado por el propio
    Excel del cliente, no un archivo raro— y el pipeline lo reportó como
    "procesado, 0 órdenes" en vez de fallar con un error legible. La extensión
    `.xls` no dice nada del contenedor real: hay que mirar los bytes (firma
    OLE2 `D0 CF 11 E0 A1 B1 1A E1`). `parseExcelSipab` y `readSheetPreview`
    (`sst_ws/src/services/extraction.service.js`) ahora pasan por
    `src/utils/excel-grid.js`, que detecta el formato por la firma y usa
    SheetJS (`xlsx`, dependencia nueva) para el binario viejo sin tocar el
    camino `exceljs` que ya funcionaba para `.xlsx`. Ojo aparte con las fechas
    "hora suelta" (Excel las guarda en su día cero, 30-dic-1899): SheetJS no
    resuelve ese día cero de forma estable entre zonas horarias, así que la
    hora se lee del **texto renderizado** ("8:00"), no del objeto `Date`.
89. **Añadir una hoja a `styleUrls` de un componente NO la carga en el `ng serve`
    que ya estaba corriendo** (30-sep-2026). `ng build` la incluía y la app en
    :4001 seguía pintando el modal sin esos estilos. Tras cambiar los metadatos
    de un componente (`styleUrls`, `templateUrl`), **reiniciar el frontend**.
    Además: `validation.scss` roza el presupuesto `anyComponentStyle` (trampa 20),
    por eso lo nuevo del modal de cobro va en `validation-cobro.scss`.
90. **Comillas invertidas dentro de un comentario SQL de un template string de JS
    rompen el módulo.** Un comentario como `` -- `numero` ya trae el prefijo `` dentro de
    `` `SELECT …` `` cierra el template: `SyntaxError` al cargar, y el backend
    `--watch` se cae entero (todas las rutas responden ECONNREFUSED). `node
    --check` sí lo detecta: correrlo SIEMPRE después de editar SQL embebido.
91. **Una lista que debe medir lo mismo que la columna vecina no lleva un
    `max-height` fijo.** El visor de soportes tenía `max-height: 460px` (el alto
    MÍNIMO del visor) y el visor crece a 60vh: hueco en blanco debajo. Solución:
    `align-self: stretch` + `contain: size` (el contenido no estira la fila; la
    lista ocupa lo que pone el visor y hace scroll dentro). En una sola columna
    hay que quitar el `contain` o la lista mide 0.
92. **Las filas de una prefactura sin orden en Orbita NO son facturables**
    (30-sep-2026). Antes salían "Lista" porque "Bolívar paga lo que dice su
    prefactura", pero eso cobraba trabajo que Orbita no ejecutó. Ahora se ocultan
    (`sin_orden`) y la orden se busca también por cronograma+secuencia: una
    importada DESPUÉS aparece con el motivo "vuelva a cargar la prefactura" —la
    aprobación ARL solo se aplica a órdenes FINALIZADAS en el momento de cargarla.
93. **`viaticos_valor` y `cobro_*` son dineros opuestos.** `viaticos_valor` (y
    `valor_cobro_total`, `valor_hora_cobro`) es lo que se le PAGA al profesional
    en su cuenta de cobro; `cobro_transporte/alojamiento/alimentacion/tiempo_muerto/material`
    y `valor_unitario/valor_total` son lo que se le COBRA a la ARL. Los nombres
    se parecen; no mezclarlos.
94. **Una orden se nombra distinto según quién la mire (26-oct-2026).** El cliente
    se guía por el cronograma y la secuencia de Bolívar («1390041_26»), no por el
    código OS-AAAA-NNNN que reparte la plataforma. Toda referencia a una orden en
    avisos y correos pasa por UNA función, `referenciaOrden(orden)` /
    `referenciaConEmpresa(orden)` (`sst_ws/src/utils/referencia-orden.js`): Bolívar
    → cronograma_secuencia, demás ARL → `numero_orden`, y código OS solo de
    respaldo. Decide por la PRESENCIA de cronograma+secuencia (solo Bolívar los
    tiene), no por el nombre de la ARL, para servir aunque solo lleguen las columnas
    de `ordenes_servicio` sin el `arl_nombre` de la vista. Si aparece un aviso nuevo
    de órdenes, usar esa función, no volver a escribir `${codigo} · ${empresa}`.
95. **El buscador de Órdenes filtra en el CLIENTE, no por el `q` del backend
    (26-oct-2026).** La bandeja (`validation.ts` `filtered`) filtra sobre las ~200
    filas ya cargadas; el `q` de `GET /orders` solo lo usa la API/el dashboard. Para
    que «1390041_26» y «1390041-26» encuentren lo mismo se unifican guion y guion
    bajo a un separador y se compara con `cronograma-secuencia`. Si se toca la
    búsqueda, hay que tocar LOS DOS sitios.
96. **El envío parcial levanta una regla del ciclo, no la borra (P3, 26-oct-2026).**
    `cuadranLasHoras` sigue decidiendo si una orden está «completa»; `enviar_parcial`
    + el ajuste `envio_parcial_permitido` solo permiten mandar formatos y dejarla
    PROGRAMADA con horas sin cubrir. En `aplicarAsignacion`, lo que decide generar
    formatos/congelar soportes/avisar es ahora `programar = completa || parcial`, no
    `completa`; el handler distingue por `result.enviado`, no por `completa`. Si se
    vuelve a cablear algo a `completa` creyendo que significa «se envió», el envío
    parcial deja de funcionar. OJO: una orden parcial sigue valorando
    `horas_asignadas` enteras en la cuenta de cobro; aún NO se impide FINALIZARLA a
    medias (pendiente de P3, ver bloque 🧭).

97. **El texto plano de la prefactura de Bolívar NO conserva el orden de las columnas (3-nov-2026).**
    pdf.js entrega `$0 $0 $197,695 <NIT> <actividad> <razón> $142,914 $0 $54,781 $0`, y la IA, con temperatura 0, confundía
    actividad y total en las filas con gastos. Los importes salen ahora de `prefacturas.tabla.js` (por coordenadas: la página viene
    GIRADA, así que la «línea» de la fila es la x y la columna la y; se prueban los dos ejes). Y el «valor de la orden» que se compara
    o se factura es SIEMPRE el del modal de Cobro (`sqlTotalCobro` / `honorariosDe`), nunca `valor_total` a secas: ese campo se edita
    a mano desde la orden y puede no coincidir con horas × valor hora.

## 7. Cómo mantener este archivo

**Al cerrar cualquier tarea o módulo, actualizar este HANDOFF antes de dar el
trabajo por terminado.** Concretamente:

1. Cambiar la fecha de **"Última actualización"** del encabezado y qué se cerró.
2. Mover el módulo a ✅ en la tabla de la sección 3 y quitarlo de "Pendiente",
   anotando lo que quedó fuera (como se hizo con "falta UI para ENC-03").
3. Si la tarea agregó una ruta, una vista o una convención nueva, reflejarlo en la
   sección 4.
4. Si costó tiempo entender algo que no era obvio, agregarlo a la sección 6:
   ese registro es la parte más valiosa del archivo.
5. Mantener sincronizado `CLAUDE.md` (tabla de estado y mapa de pantallas) y las
   skills de `.claude/skills/`, que ahora viajan por git: si una contradice a este
   archivo, la skill está mal. Las tres declaran su fecha de última revisión.

Y **commitear**: si no se commitea, no llega al otro equipo.
