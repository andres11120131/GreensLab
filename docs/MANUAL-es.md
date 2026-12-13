# Manual de usuario de Green's Lab

Green's Lab dimensiona y revisa recipientes a presión para refrigeración industrial con amoníaco (NH₃, R-717) y CO₂ (R-744). Calcula el proceso, las dimensiones, el espesor según ASME, las boquillas, los soportes, las cargas locales, el costo y la propuesta, y genera los planos, el reporte de cálculo y los modelos 3D.

> **Importante.** Es una herramienta de dimensionamiento y revisión preliminar. Ningún recipiente debe fabricarse con estos resultados sin la revisión de un ingeniero calificado y la aceptación del fabricante con estampa ASME y del Inspector Autorizado.

## 1. Instalación

- **Windows:** descargue de GitHub (Releases) `Greens Lab_x.y.z_x64-setup.exe` o el `.msi` e instálelo. Si Windows muestra SmartScreen, elija *Más información → Ejecutar de todas formas* (el instalador aún no está firmado).
- **Android:** instale `greens-lab-release.apk` (firmado con su llave). La versión `debug` es solo para diagnóstico y no se actualiza sobre la `release`.
- Todo funciona sin internet y los diseños se guardan en el dispositivo.

## 2. Pantalla principal

- **Barra superior:** tipo de recipiente, nombre del diseño, unidades (US / SI), tema (claro / oscuro / automático), idioma (EN / ES), espacio de trabajo (Recipientes / Tuberías), guardar y abrir diseños.
- **Ejemplos:** el botón *Ejemplos* abre una galería con todos los diseños de ejemplo: imagen 3D, tipo, refrigerante, tamaño, MAWP, peso y presupuesto. Se pueden filtrar por tipo de recipiente; *Usar este ejemplo* lo carga como punto de partida y conserva los datos de su empresa, cliente y proyecto. Todos los ejemplos cumplen todas las revisiones.
- **Optimizar:** el botón *Optimizar* prueba todas las combinaciones de diámetro, orientación, relación L/D, material (los que marque) y tipo de soporte para el servicio actual, calcula el diseño completo de cada una y descarta las que no cumplen alguna revisión o los límites que usted fije (altura total, largo en planta, diámetro máximo). Minimiza el precio, la carga de refrigerante, el peso vacío, el peso en operación, la altura o el largo; muestra una gráfica con todas las pruebas y el frente de Pareto, la tabla de los 12 mejores con el botón *Aplicar* y un CSV de todas las pruebas. *Aplicar* cambia solo esas cinco elecciones; los datos de proceso, boquillas y proyecto se conservan.
- **Optimizar, versión 2:** además de los límites puede fijar hasta tres **metas** sobre cualquier resultado (≤, ≥ o = con tolerancia, por ejemplo "carga de NH₃ ≤ 1 200 lb"). La **matriz** muestra el mejor valor factible para cada diámetro y L/D; toque una celda para aplicarla. El **refinamiento continuo** busca, alrededor del mejor diseño, el L/D, la banda de bombeo y el LALL dentro de los rangos que usted dé (0 a 0 conserva su valor). Cada corrida se puede guardar como **estudio** con nombre y comparar con otras.
- **Variantes:** el botón *Variantes* captura el diseño abierto (hasta 12 veces) mientras prueba cambios y compara las variantes en columnas: resultados, transitorios, costo, verificaciones y cada dato que cambia, con el mejor valor marcado y exportación a CSV. Las variantes se guardan con el diseño.
- **Archivo del diseño (JSON):** en *Diseños*, *Exportar JSON* guarda el diseño abierto con sus variantes en un archivo; *Importar JSON* lo vuelve a abrir en este u otro equipo.
- **Recorrido guiado:** la primera vez que abre el programa aparece un recorrido de un minuto por la pantalla; puede repetirlo con el botón *Recorrido guiado* del manual (?).
- **Pasos (barra izquierda):** Proceso → Recipiente y niveles → Boquillas → Bomba → Mecánico → Soportes → Cargas locales → Costo → Propuesta → Reporte. Cada paso muestra sus datos a la izquierda y los resultados a la derecha.
- **Vistas del dibujo:** elevación, diagrama de proceso y modelo 3D (girar, restablecer vista). En 3D, *Corte* abre un plano de corte que se mueve (de frente a fondo, de lado a lado o de arriba abajo, con su posición), y el modo de vista cambia entre *Sólido*, *Rayos X* (casco transparente: internos y niveles a la vista) y *Niveles* (bandas LALL–NLL, NLL–LAH y LAH–LAHH).
- **Lista de revisión:** los avisos en ámbar piden revisar algo; los rojos indican que un requisito no se cumple. Cada aviso dice en qué paso se corrige.

## 3. Pasos

### 3.1 Proceso
Carga de refrigeración, temperatura de succión, tasa de recirculación y temperatura del líquido de reposición (según el tipo). El balance de masa usa propiedades saturadas de CoolProp para NH₃ y CO₂.

### 3.2 Recipiente y niveles
- El diámetro sale de la velocidad de vapor (Souders-Brown) o, en recibidores, del volumen de vaciado (pump-down).
- Se calculan los niveles LALL, LAL, NLL, LAH y LAHH y el NPSH disponible.
- Puede fijar el diámetro y la longitud T/T.

### 3.3 Boquillas
- Tamaño por límites de velocidad y cédula del cuello según UG-45.
- Refuerzo por UG-37, con placas de refuerzo cuando hacen falta.
- **Cédula del cuello por boquilla:** en la tarjeta de orientación cada boquilla tiene "Cédula del cuello": Auto (la más ligera de Sch 40/80/160 que cumple UG-45 y placa si UG-37 la pide) o Sch 80, 160 o XXS. Con otra cédula se recalculan UG-45, UG-37 (o la exención de UG-36(c)(3)), la velocidad, el barreno de la brida WN, el peso, la lista de materiales, el precio y el plano; el tamaño NPS no cambia. Si la velocidad pasa del límite queda un aviso. Cuando una boquilla en Auto necesita placa, el aviso dice qué cédula la evitaría y con qué velocidad. XXS solo existe hasta NPS 12 y en NPS 8 a 12 es más delgada que Sch 160.
- **Orientación y ubicación:** la tabla de orientación permite fijar el ángulo, la distancia al eje, la elevación o el paso al casco de cada boquilla. El programa acomoda las demás a 45° para que las bridas no choquen (holgura del dato "Holgura entre bridas, placas y orejas").
- **Aberturas cercanas (UG-42 / UG-36(c)(3)):** se revisa cada par de boquillas en el mismo casco o cabezal. Si los límites de refuerzo se traslapan, se verifica la separación de 1⅓ × el diámetro promedio y el área combinada; las aberturas sin refuerzo deben estar más separadas que la suma de sus diámetros.
- Cargas de tubería por boquilla (P, Mc, ML, cortantes, torsión) para el paso de Cargas locales.

### 3.4 Bomba
Punto de operación, carga dinámica total, potencia y NPSH con la fricción de la línea de succión.

### 3.5 Mecánico
- Presión y temperatura de diseño, MDMT, material (SA-516-70, SA-333 Gr 6, SA-240 304 y 316L) con esfuerzo admisible, fluencia, módulo y dilatación de **ASME II-D 2025** a la temperatura de diseño.
- Espesores del casco (UG-27) y de los cabezales 2:1 (UG-32), MAWP y prueba hidrostática (UG-99).
- Cabezal cónico: la unión cono-casco en el extremo mayor se verifica con el Apéndice 1-5(d) (Δ = 326,6·√(P/(S·E)) por la ec. (1) de la edición 2025, A_rL contra A_eL), con la carga axial f₁ por el peso del cabezal y su líquido y el momento de viento o sismo. Donde hay una boquilla en el eje del cabezal, su unión se verifica como extremo menor con el Apéndice 1-5(e) (Δ = 89·√(P/(S·E)) por la ec. (6), A_rS contra A_eS con la ec. (8)), con f₂ por las cargas de la boquilla. Se toma la tensión; si la compresión supera P·R/2 el programa lo marca como fuera de alcance (U-2(g)).
- Cabezal toricónico (UG-32(g)): cono con rodilla en el extremo mayor, r = máx(6 % del OD, 3·t), cualquier α (obligatorio sobre 30°). El cono se calcula con UG-32(f) y la rodilla con el Apéndice 1-4(d). La rodilla reemplaza la verificación del extremo mayor; el extremo menor se verifica igual que en el cónico. Cabezal plano: las aberturas se verifican con UG-39 (área (b)(1) o espesor (c)(2)); una sola abertura central mayor que D/2 se verifica con el Apéndice Obligatorio 14, que remite a la División 2, 4.6.4: momento Mo, giro (Eθ)*, momento en la unión MH y factor X1, y los diez esfuerzos de la Tabla 4.6.2 contra los límites de la Tabla 4.6.3 (1,5·S para los esfuerzos del cubo, S para los demás). La boquilla se toma unida integralmente, sin cubo, con su pared corroída (0,875 × nominal − CA). Si la abertura grande no está en el eje o comparte el cabezal con otra boquilla, el Apéndice 14 no aplica y queda marcada como no calculada.
- Presión externa / vacío total (UG-28, UG-29, UG-33) con las tablas de las curvas CS-2, HA-1 y HA-4, y anillos atiesadores si hacen falta.
- **Especificación del proyecto:** ancho y largo de placa, separación mínima de boquillas a costuras, proyección de boquillas (cara de brida) y holgura entre bridas.
- **Costuras de soldadura:** virolas del ancho de placa, costuras circunferenciales y longitudinales alternadas 180°, giradas lejos de las boquillas, con la holgura de cada boquilla a cada costura.

### 3.5.1 Transitorios
- **Aumento de presión en paro:** balance de energía del recipiente cerrado (refrigerante y acero) hasta el ajuste de alivio, el llenado de líquido o el equilibrio con el ambiente. Suma la tubería y los serpentines conectados (superficie, volumen y carga), el sol (temperatura sol-aire) y la unidad de respaldo; calcula los kW que necesita una unidad de respaldo para mantener la presión al porcentaje del ajuste que usted elija.
- **Oleaje de nivel (recirculadores):** arranque con serpentines vacíos, deshielo (con el condensado del gas caliente), paro de bombas y cambios de carga entre la carga parcial y la plena, contra LALL, LAH y LAHH.
- **Pump-down (recibidores):** tiempo y llenado del recibidor.
- **Fatiga (deshielo con gas caliente y ciclos de presión):** VIII-1 no tiene reglas de fatiga, así que se usa la evaluación de VIII-2 2025, 5.5.3. Datos (todos editables): vida de diseño (20 años por defecto), arranques y paros por año (12), ciclos de gas caliente por día (4; en el interenfriador, arranques del compresor, 1), temperatura del gas caliente o del condensado (70 °F; el interenfriador usa su temperatura de descarga), variación de presión por ciclo (0 si un regulador la mantiene) y si hay MT/PT en las soldaduras de boquillas. Se revisan el casco y los cabezales (costuras) y cada boquilla: la de retorno de succión húmeda, gas caliente o entrada de descarga recibe el ΔT completo entre el gas caliente y el metal frío en cada ciclo (cota superior). Una boquilla con placa de refuerzo es no integral (K_fb = 3); una boquilla en la rodilla de un cabezal formado lleva H_c = 1.35. Método A: ciclos contra la Tabla 5.9 con los factores de la Tabla 5.8. Método B: suma de daño (ecs. 5.20 a 5.26) con las curvas del Anexo 3-F.1 (acero al carbono o inoxidable 3XX). Basta con que cumpla un método; si ninguno cumple, el programa avisa y sugiere un análisis de fatiga (5.5.4), una manga térmica o que el condensado entre bajo el líquido, boquillas integrales sin placa, MT/PT o alejar la boquilla de la rodilla. Con más de 10⁶ ciclos la evaluación no aplica.

### 3.6 Soportes
- Patas de tubo (AISC ASD), faldón o dos silletas a 120° (Zick), con placas base y pernos de anclaje.
- **Viento (ASCE 7-22, cap. 26–29)** y **sismo (§15.4):** velocidad, exposición, Kzt, SDS, SD1, TL, S1 e Ie. El programa calcula el período propio (patas, faldón por Rayleigh, horizontales como viga entre silletas), el coeficiente Cs con sus mínimos y el caso rígido.
- **Anclajes (§15.7.11.7(b)):** los pernos se dimensionan con el sismo normal y su empotramiento debe desarrollar la resistencia del acero; Ω0 = 2 se aplica a la conexión de los pernos con el recipiente.
- Revisiones adicionales:
  - silletas bajo sismo sin ayuda de la presión;
  - pandeo del faldón en categoría de riesgo IV;
  - oleaje (período, altura de ola contra el espacio libre);
  - vibración por vórtices en recipientes altos y esbeltos.
- **Orejas de izaje:** en el cabezal, en el casco superior o en ambos (cabezal para izar, casco para voltear), con revisión de placa, soldadura, grillete y esfuerzo local.
- **Oreja de cola:** para voltear desde la posición horizontal de transporte.
- Para otras normas, el método "coeficiente manual" permite dar un coeficiente lateral.

### 3.7 Cargas locales
Esfuerzos en boquillas, placas de refuerzo, patas y orejas por WRC 107 (Bijlaard en el casco, Reissner en cabezales), comparados con 1.5 S y 3 S.

### 3.8 Costo y propuesta
- Presupuesto por materiales, mano de obra, aislamiento y flete.
- Propuesta en PDF con los datos de su empresa y logotipo, alcance, bases de diseño, precio, programa y condiciones.
- Proyectos: agrupe diseños por cliente y emita una sola propuesta.

### 3.9 Reporte
- **Reporte de cálculo (PDF):** portada con estado, firmas (elaboró, revisó, aprobó), contenido, capítulos con ecuaciones numeradas, tablas y referencias.
- **Plano de arreglo general (PDF y DXF):** hoja ANSI D con elevación, planta, lista de boquillas, datos de diseño, notas, cuadro de título y bloque de revisiones. Sale en el idioma elegido.
- **Datos para el formulario U-1A:** todos los datos que pide el reporte de datos del fabricante, para transcribirlos al formulario oficial.
- **CAD y simulación:**
  - STEP sólido fusionado, STL y modelo de **superficie media** para FEA con elementos tipo cáscara (cada superficie lleva su espesor en el nombre);
  - hoja de cargas FEA (JSON / CSV);
  - dominio de fluido para CFD (STEP / STL) con entradas y salidas;
  - modelos para impresión 3D (STL / 3MF, a escala, huecos o sólidos, en dos mitades).
- Lista de materiales en CSV, hoja de datos de dos páginas y placa de datos. La placa puede llevar un **código QR** (opcional, campo *Código QR en la placa*) con etiqueta, serie, número del National Board, MAWP, MDMT, tamaño y año.

## 3.10 Historial de cambios
Los botones ↶ y ↷ de la barra superior deshacen y rehacen (también Ctrl+Z, y Ctrl+Y o Ctrl+Shift+Z, con el cursor fuera de un campo de texto). **Historial** muestra la lista de cambios con el dato, el valor anterior y el nuevo y la hora; tocar ↶ en una fila vuelve a antes de ese cambio. Las ediciones rápidas del mismo campo cuentan como un solo cambio; cargar un ejemplo o un diseño también se puede deshacer. Se guardan los últimos 100 cambios mientras la app está abierta.

## 4. Datos del plano y firmas
En el paso **Propuesta** capture el número de plano, la revisión, la descripción de la revisión, las revisiones anteriores (separadas por punto y coma, como `A, 2026-12-01, Emitido para revisión, CO`) y los nombres de quien elaboró, revisó y aprobó. Aparecen en el cuadro de título del plano y en la portada del reporte.

## 5. Firma digital de los PDF
En el paso **Reporte**, tarjeta *Firma digital*:

1. Elija su certificado (`.p12` o `.pfx`), escriba la contraseña y, si quiere, el motivo de la firma.
2. Pulse *Usar este certificado*.

Desde ese momento cada PDF que exporte (reporte, plano, U-1A, hoja de datos, propuesta) se firma con su certificado: firma CMS con SHA-256, verificable en Adobe Acrobat. El certificado solo se guarda en memoria y se olvida al cerrar la aplicación. Un certificado de una autoridad reconocida (o de su empresa) aparece como confiable; uno hecho por usted aparece como válido pero no confiable.

## 6. Unidades, idioma y tema
- Los cálculos se hacen en unidades US según el código; en SI se convierten las entradas, resultados, dibujos, PDF, DXF (mm) y STEP (mm).
- El idioma cambia toda la interfaz, los PDF y el plano.
- El tema claro u oscuro se guarda en el dispositivo.

## 7. Tuberías
El espacio *Tuberías* dimensiona líneas de amoníaco y CO₂ según ASME B31.5 (succión seca y húmeda, líquido bombeado, gas caliente, líquido de alta y drenajes) por pérdida de temperatura de saturación, caída de presión o velocidad, con lista de líneas guardada por proyecto.

## 8. Códigos y ediciones
- ASME BPVC Sección VIII División 1 y Sección II Parte D, edición 2025.
- ASCE/SEI 7-22.
- ASME B16.5 y B31.5.
- WRC 107, método de Zick (constantes de Megyesy) y AISC ASD.
- ASHRAE 15 e IIAR 2 para el alivio.

## 9. Pruebas del programa
Cada versión pasa pruebas automáticas antes de publicarse:

- cálculos a mano escritos a partir del texto de los códigos (UG-27, UG-32, UG-37, UG-28, Zick, orejas, sismo, período y viento);
- comparación de los resultados de todos los ejemplos contra valores de referencia.

Si un cambio altera un resultado, la versión no se publica hasta revisarlo.

Todos los PDF (memoria de cálculo, hoja de datos, placa, datos U-1A, plano y propuesta) se generan como **PDF/A-2b**, el formato de archivo a largo plazo: fuentes incrustadas (Liberation Sans), perfil de color sRGB y metadatos. Cada versión se publica solo si veraPDF los valida, firmados o sin firmar.

## 10. Límites conocidos
- Cabezales 2:1 semielípticos solamente; boquillas insertadas con soldadura de filete exterior.
- Silletas consideradas rígidas para el período; el oleaje se reporta pero el líquido se toma como masa rígida (conservador).
- La firma digital es válida, pero sin sello de tiempo de una autoridad.
- Otras normas sísmicas o de viento: use el coeficiente manual.
