# Peticiones de JD&D del 30-nov-2026 — plan

Fuentes: `Desktop/BUGSJDD/SOLICITUDES PARA ORBITA.docx`, dos audios de WhatsApp (30-nov, 18:00 y 18:01) y una foto
de la pantalla de Lorena (30-nov, 18:03, modal «Formatos» de la secuencia 129 de Supertaxis).

## Lo que piden

| # | Pedido | Origen | Prioridad |
|---|---|---|---|
| 1 | La agenda no deja quitar ni reprogramar franjas ya enviadas cuyo día pasó | docx + 2 audios + foto | **URGENTE** |
| 2 | Lupa en Cuentas de cobro para buscar a un asesor | docx | Normal |
| 3 | ARL SURA: subir órdenes en PDF («solo deja Excel») | docx | Normal (falta el PDF de muestra) |

Transcripción de los audios (resumen fiel): «Antes, si una orden no se hacía en esa fecha, le daba X, se cerraba
esa fecha y me dejaba crearla en otra. Ahora no deja… dice que no se puede reprogramar porque la orden ya está
enviada.» · «Es de Supertaxis, secuencia 129: solo se hizo el martes, 4 horas de las 21; el resto lo programaron a
partir de mañana y no se puede.»

---

## 1. Agenda: reprogramar franjas enviadas que no se realizaron (URGENTE)

**Causa.** Es una decisión nuestra del rediseño del 26/27-nov: una franja ENVIADA cuya hora ya pasó queda en estado
`pasada` («Enviada el … · Ya ocurrió · no se puede cambiar») y sin botones
(`pages/validation/agenda-visita/agenda-visita.ts:266`, `agenda-visita.html:241-248`, `yaPaso` en `franjas.ts:550`).
El servidor no lo bloquea (tablero 26-nov, §3: «solo la UI la protege»). Antes del rediseño había una X en cada franja.
Supuesto que falló: que lo que ya pasó se hizo. En la práctica las visitas se caen y hay que moverlas.

En la foto: 8 franjas · 16 h enviadas el 20-nov (mar 24 a vie 27). Se hicieron solo las 2 del martes 24 (4 h); las
otras 6 (12 h) no se hicieron y hay que volver a programarlas después de hoy.

**Cambio (solo frontend, sin migración):**
1. En la fila `pasada`, poner el botón **«No se realizó…»**. Abre la misma confirmación en línea que `confirmar`, con
   este texto: «¿Esta sesión no se hizo? Se quita de la agenda y sus horas vuelven a quedar por programar». Botones:
   **«Quitarla»** / **«Moverla a otra fecha»** (quita la franja y deja su duración precargada en el formulario) /
   «Dejarla así».
2. Se mantiene el candado como aviso visual («Enviada el 20 nov · ya pasó»), pero sin «no se puede cambiar».
3. Al enviar, por cada sesión pasada que se quitó: **no** se manda el correo de cancelación al asesor (ya no está en
   su futuro). La sesión sí sale de los formatos por sesión. A confirmar con el dueño; la alternativa es mandar la
   cancelación igual que con una sesión futura (es lo que hace hoy el backend si la franja tiene `ics_uid`).
4. Pruebas `ng test`: la fila pasada enviada muestra «No se realizó…», quitarla libera sus minutos en el resumen
   («Faltan …») y moverla precarga el formulario.

**Riesgo.** Si se quita por error una sesión que sí se hizo, sale de los formatos por sesión (AT-031) y del conteo
programado. Por eso la confirmación lo dice. El botón «Dejarla así» es el que tiene el foco por defecto.

**Mientras tanto (Supertaxis, secuencia 129):** cuando el dueño lo autorice, se pueden borrar las 6 franjas que no
se hicieron (mié 25, jue 26 y vie 27) directamente en producción, con un respaldo antes. Así Lorena puede programarlas
hoy mismo sin esperar el despliegue.

## 2. Cuentas de cobro: buscador de asesores

**Situación.** `/precuentas` (`pages/billing/billing.html`) solo filtra por año y mes; la tabla lista a todos los
profesionales del período, de diez en diez.

**Cambio (solo frontend):**
1. En la barra de la tabla, un campo con lupa: «Buscar asesor (nombre o documento)». Se reutiliza el patrón de
   buscador que ya tienen `professionals.html` / `terceros.html` (mismo estilo del rediseño).
2. Filtra en el cliente sobre `filas()` sin tildes ni mayúsculas, se combina con año/mes, y la paginación vuelve a la
   página 1 al escribir. Las tarjetas (Cuentas · Horas · Total) muestran lo filtrado.
3. Una «x» para limpiar. Si no hay resultados: «Ningún asesor coincide con “…” en este período».
4. Si el buscador también tiene que usarse en la pestaña Tarifas (el `<select>` de profesional de la línea 246), se
   hace igual. **Confirmar con Lorena**; por ahora no se toca.

## 3. ARL SURA: órdenes en PDF

**Situación.** El PDF de Sura ya se lee desde el 13-nov (`sst_ws/src/services/sura-orden-pdf.js`, desplegado y
verificado). La zona de carga acepta `.pdf`. Hay dos causas probables de que crean que «solo deja Excel»:
- **a. El texto lo dice.** El subtítulo de Importar dice «Excel (ARL Bolívar y reporte de tareas de ARL SURA) y PDFs
  (AXA / Colmena)» (`pages/import/import.html:3`). Leído así, Sura solo entra en Excel.
- **b. Su PDF es otro modelo.** La detección exige en la página 1 «SURAMERICANA S.A.» + «ORDEN DE COMPRA No.» +
  «PRESTADOR:» y solo se probó con la `CartaOrdenCompra_FactoresRiesgo_10758170`. Si «el modelo en PDF» que subieron a
  la carpeta de Sura es otro (otra carta, un escaneado, otra actividad), cae al camino de AXA/Colmena y se lee mal.

**Pasos:**
1. **Pedir a JD&D el PDF exacto** que intentaron subir («se sube en la carpeta de Sura, modelo en PDF»: no está en
   `BUGSJDD`), o buscarlo en los lotes de importación de producción de estos días.
2. Corregir los textos: el subtítulo pasa a «ARL Bolívar y ARL SURA en Excel; ARL SURA, AXA y Colmena en PDF» y se
   ajusta el tema de ayuda de Importar.
3. Si es otro modelo: ampliar `esOrdenCompraSura` / `leerOrdenCompraSura` a ese formato (o, si es escaneado, que el
   clasificador lo marque como ARL SURA y lo lea la IA). Se prueba con su PDF y se repite el control de que los 27
   PDF de AXA, Colmena y prefacturas no se confundan.

---

## Orden de trabajo y despliegue

1. Agenda (1): construir, `ng test`, verlo por pantalla en local contra `jdd_dev` con una franja enviada y pasada
   (hoy no hay en los datos de prueba: hay que crearla).
2. Buscador (2).
3. Textos de Sura (3.2) y, cuando llegue el PDF, el lector (3.3).
4. Desplegar 1 y 2 en una sola tanda: solo frontend, sin migración, con respaldo previo. Si el punto 3 trae cambios de
   backend, va aparte.
5. Guía corta para Lorena en `3-entregables-y-respaldos/entregas-cliente/2026-12-…`.

## Preguntas para el dueño / JD&D

- ¿Autoriza arreglar ya en producción la secuencia 129 de Supertaxis (borrar las 6 franjas que no se hicieron)?
- Al quitar una sesión pasada que no se hizo, ¿se le avisa al asesor por correo o no?
- ¿Qué PDF de Sura intentaron subir? ¿Qué pasó: lo rechazó o lo leyó mal?
- ¿El buscador va también en Tarifas?

---

## Estado al 3-dic-2026 (decisiones del dueño y lo construido)

Decisiones: (1) sí arreglar la secuencia 129 en producción · (2) **no** mandar correo al quitar una sesión pasada
(interpretado de «la dos 2»; confirmar) · (3) el PDF de Sura ya se pidió a JD&D · (4) sí, buscador también en Tarifas.

**Construido, SIN commitear, SIN desplegar, sin ver por pantalla** (rama `peticiones-26-nov` en los dos repos):
- Agenda: estado `noRealizada`; la fila pasada dice «Enviada el … · Ya pasó» con «No se realizó…» → Moverla a otra
  fecha / Quitarla / Dejarla así (foco por defecto). Tocar el bloque en «Ver agenda» abre lo mismo. `ng test` 36/36.
- Backend (`orders.routes.js`): una franja enviada que se quita y cuyo fin ya pasó (hora de Colombia, `ahoraColombia()`)
  no entra en `retiradas` → sin cancelación ni correo. Solo `node --check`; falta probarlo en `:4010`.
- Cuentas de cobro: lupa (nombre o documento, sin tildes) en la tabla y en Tarifas (filtra el desplegable y abre al
  asesor si queda uno solo). Ayuda actualizada.
- Importar: subtítulo y mensaje de error ya dicen que ARL SURA también entra en PDF.

**Pendiente:** secuencia 129 en producción (sin permiso de BD en esta sesión) · ver por pantalla · commit y despliegue
(frontend + backend sin migración) · PDF de Sura cuando llegue · nombre de Mireya (abajo).

## 4. Mireya (contadora): que aparezca «Mireya»

El Inicio saluda con la PRIMERA palabra del nombre del usuario (`primerNombre`, `dashboard.ts:1264`). El perfil del
menú y la pantalla de sistemas muestran el nombre completo, y los historiales y comprobantes lo usan como «creado por».
Opciones: **a)** editar su usuario (Configuración → Usuarios) para que empiece por MIREYA: sin código, pero cambia el
nombre en todas partes; **b)** un campo «Cómo quiere que la llamen» solo para el saludo. Falta ver cómo está
registrada en producción y saber en qué pantalla lo vio.

## Verificación en producción (3-dic-2026, solo lectura)

- **Sura PDF:** el lector actual lee bien `CartaOrdenCompra_FactoresRiesgo_10946158_03122026.pdf` (1 página; ARL SURA
  99 %, sin IA, todos los campos; la dirección viene recortada en el propio PDF). En producción la 10946158 no existe,
  la deduplicación por texto (misma consulta que `porTextoDelDocumento`) no da ninguna coincidencia y **nunca se ha
  subido una Carta orden de compra**. Causa: el texto de Importar decía «Excel … ARL SURA / PDF AXA·Colmena»
  (corregido). Ojo: el 26-nov se subió `FormatoEntregaServicios_Asistencia_26112026.pdf` (el registro de asistencia de
  Sura, no una orden) y la IA creó **OS-2026-0437** (orden 10934468, ESE, Carlosama, 4 h, sin valor total, SIN
  PROGRAMAR): revisar con Lorena que sus datos estén bien.
- **Supertaxis 129 = OS-2026-0301** (cronograma 1375383, 21 h, PROGRAMADA): siguen las 8 franjas del 24 al 27-nov
  (enviadas el 20-nov) y el 30-nov Lorena agregó y envió el 1-dic de 7:00 a 12:00 (5 h). Si solo se hizo el martes
  24, las 6 franjas del 25 al 27 (12 h) siguen sin hacer y sin reprogramar.
- **Mireya:** usuario `NUBIA MIREYA CANTUCA MUÑOZ` (contador) → el Inicio la saluda «Nubia».
