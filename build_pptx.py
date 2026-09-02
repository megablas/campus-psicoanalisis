# -*- coding: utf-8 -*-
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]
SW, SH = prs.slide_width, prs.slide_height

WHITE=RGBColor(0xFF,0xFF,0xFF); DARK=RGBColor(0x22,0x22,0x22)
NAVY=RGBColor(0x1F,0x3A,0x5F); GREY=RGBColor(0x55,0x55,0x55)
ACC={
 'title':RGBColor(0x1F,0x3A,0x5F),
 'A':RGBColor(0x1E,0x6F,0x5C),      # verde
 'Abis':RGBColor(0xB7,0x79,0x1F),      # ambar
 'B1':RGBColor(0xB0,0x3A,0x2E),     # rojo
 'B2':RGBColor(0x2E,0x57,0x86),     # azul
 'B3':RGBColor(0x6A,0x3D,0x9A),     # violeta
 'close':RGBColor(0x1F,0x3A,0x5F),
}

def add_parsed(p, text, size, color=DARK, bold_all=False):
    # split on ** for bold
    parts=text.split("**"); b=False
    for seg in parts:
        if seg:
            r=p.add_run(); r.text=seg
            r.font.size=Pt(size); r.font.bold=(b or bold_all)
            r.font.color.rgb=color; r.font.name="Calibri"
        b=not b

def bar(slide, accent, h=1.0):
    from pptx.enum.shapes import MSO_SHAPE
    rect=slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,0,0,SW,Inches(h))
    rect.fill.solid(); rect.fill.fore_color.rgb=accent
    rect.line.fill.background()
    return rect

def footer(slide, idx):
    tb=slide.shapes.add_textbox(Inches(0.3), SH-Inches(0.42), SW-Inches(1.2), Inches(0.35))
    tf=tb.text_frame; tf.word_wrap=True
    p=tf.paragraphs[0]; r=p.add_run()
    r.text="Clase 13 · Psicoanálisis UFLO · Más allá del principio del placer / El yo y el ello"
    r.font.size=Pt(9); r.font.color.rgb=GREY; r.font.italic=True
    nb=slide.shapes.add_textbox(SW-Inches(0.9), SH-Inches(0.42), Inches(0.7), Inches(0.35))
    pr=nb.text_frame.paragraphs[0]; pr.alignment=PP_ALIGN.RIGHT
    rr=pr.add_run(); rr.text=str(idx); rr.font.size=Pt(10); rr.font.color.rgb=GREY

def notes(slide, text):
    slide.notes_slide.notes_text_frame.text=text

SLIDE_N=0
def content(title, bullets, note, accent='A', title_size=26, body_size=16):
    global SLIDE_N; SLIDE_N+=1
    s=prs.slides.add_slide(BLANK)
    bar(s, ACC[accent], h=1.0)
    tb=s.shapes.add_textbox(Inches(0.45), Inches(0.12), SW-Inches(0.9), Inches(0.8))
    tf=tb.text_frame; tf.word_wrap=True; tf.vertical_anchor=MSO_ANCHOR.MIDDLE
    p=tf.paragraphs[0]; add_parsed(p, title, title_size, WHITE, bold_all=True)
    body=s.shapes.add_textbox(Inches(0.55), Inches(1.2), SW-Inches(1.1), SH-Inches(1.8))
    btf=body.text_frame; btf.word_wrap=True
    first=True
    for lvl,txt in bullets:
        p=btf.paragraphs[0] if first else btf.add_paragraph()
        first=False
        p.level=lvl
        p.space_after=Pt(6); p.space_before=Pt(2)
        bullet="●  " if lvl==0 else "–  "
        rb=p.add_run(); rb.text=bullet
        rb.font.size=Pt(body_size if lvl==0 else body_size-2)
        rb.font.color.rgb=ACC[accent]; rb.font.bold=True
        add_parsed(p, txt, body_size if lvl==0 else body_size-2, DARK)
    footer(s, SLIDE_N)
    notes(s, note)
    return s

def title_slide(title, subtitle, info, note):
    global SLIDE_N; SLIDE_N+=1
    s=prs.slides.add_slide(BLANK)
    from pptx.enum.shapes import MSO_SHAPE
    rect=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,0,0,SW,SH)
    rect.fill.solid(); rect.fill.fore_color.rgb=ACC['title']; rect.line.fill.background()
    tb=s.shapes.add_textbox(Inches(0.8), Inches(2.2), SW-Inches(1.6), Inches(2.6))
    tf=tb.text_frame; tf.word_wrap=True
    p=tf.paragraphs[0]; r=p.add_run(); r.text=title
    r.font.size=Pt(40); r.font.bold=True; r.font.color.rgb=WHITE; r.font.name="Calibri"
    p2=tf.add_paragraph(); p2.space_before=Pt(14); r2=p2.add_run(); r2.text=subtitle
    r2.font.size=Pt(20); r2.font.color.rgb=RGBColor(0xCF,0xDD,0xEC); r2.font.italic=True
    p3=tf.add_paragraph(); p3.space_before=Pt(26); r3=p3.add_run(); r3.text=info
    r3.font.size=Pt(14); r3.font.color.rgb=RGBColor(0xAD,0xC2,0xD6)
    notes(s, note)
    return s

def section_slide(num, title, sub, accent, note):
    global SLIDE_N; SLIDE_N+=1
    s=prs.slides.add_slide(BLANK)
    from pptx.enum.shapes import MSO_SHAPE
    rect=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,0,0,SW,SH)
    rect.fill.solid(); rect.fill.fore_color.rgb=ACC[accent]; rect.line.fill.background()
    tb=s.shapes.add_textbox(Inches(0.9), Inches(2.6), SW-Inches(1.8), Inches(2.2))
    tf=tb.text_frame; tf.word_wrap=True
    p=tf.paragraphs[0]; r=p.add_run(); r.text=num
    r.font.size=Pt(22); r.font.color.rgb=RGBColor(0xFF,0xFF,0xFF); r.font.bold=True
    p1=tf.add_paragraph(); r1=p1.add_run(); r1.text=title
    r1.font.size=Pt(36); r1.font.bold=True; r1.font.color.rgb=WHITE
    p2=tf.add_paragraph(); p2.space_before=Pt(10); r2=p2.add_run(); r2.text=sub
    r2.font.size=Pt(16); r2.font.color.rgb=RGBColor(0xE6,0xEE,0xF5); r2.font.italic=True
    footer(s, SLIDE_N)
    notes(s, note)
    return s

def table_slide(title, header, rows, note, accent='close', body_size=12):
    global SLIDE_N; SLIDE_N+=1
    s=prs.slides.add_slide(BLANK)
    bar(s, ACC[accent], h=1.0)
    tb=s.shapes.add_textbox(Inches(0.45), Inches(0.12), SW-Inches(0.9), Inches(0.8))
    tf=tb.text_frame; tf.vertical_anchor=MSO_ANCHOR.MIDDLE
    p=tf.paragraphs[0]; add_parsed(p, title, 24, WHITE, bold_all=True)
    nrows=len(rows)+1; ncols=len(header)
    gt=s.shapes.add_table(nrows, ncols, Inches(0.5), Inches(1.25), SW-Inches(1.0), Inches(5.6)).table
    for j,h in enumerate(header):
        c=gt.cell(0,j); c.text=""
        pp=c.text_frame.paragraphs[0]; add_parsed(pp,h if h else " ",body_size+1,WHITE,bold_all=True)
        c.fill.solid(); c.fill.fore_color.rgb=ACC[accent]
    for i,row in enumerate(rows):
        for j,val in enumerate(row):
            c=gt.cell(i+1,j); c.text=""
            pp=c.text_frame.paragraphs[0]; c.text_frame.word_wrap=True
            add_parsed(pp,val,body_size,DARK)
            c.fill.solid(); c.fill.fore_color.rgb=RGBColor(0xEF,0xF3,0xF8) if i%2==0 else WHITE
    footer(s, SLIDE_N)
    notes(s, note)
    return s

# ============ SLIDES ============
title_slide(
 "Clase 13 — El giro de los años 20",
 "Más allá del principio del placer (1920) · El yo y el ello (1923)",
 "Unidad 4 · Las paradojas del orden · Prof. Blas Rivera — Prof. Marina Homse",
 "AYUDA DOCENTE: Slide de apertura. Recordá al curso que la clase anterior fue el Segundo Parcial (Unidades 3 y 4). "
 "Anunciá el plan: primero un repaso integrador de todo lo recorrido y una devolución del parcial, y luego entramos al "
 "verdadero giro de la obra de Freud: el de los años 20. Frase de entrada sugerida: 'Hasta ahora todo el aparato funcionaba "
 "buscando placer; hoy vamos a ver qué pasa cuando aparece algo que NO se explica por el placer'.")

content("Hoja de ruta de hoy",
 [(0,"**Parte A** — El camino recorrido (repaso para marcar el viraje)"),
  (0,"**Parte A-bis** — Devolución del Segundo Parcial (qué había que responder)"),
  (0,"**Parte B.1** — *Más allá del principio del placer* (1920)"),
  (0,"**Parte B.2** — *El yo y el ello* (1923): la 2ª tópica"),
  (0,"**Parte B.3** — Las cinco resistencias (articulación clínica)"),
  (0,"**Síntesis del viraje** + preguntas para debatir + puente a la Clase 15")],
 "AYUDA DOCENTE: Mostrá el mapa de la clase para que ubiquen dónde estamos. Aclarará la lógica: la teoría no cambia por "
 "capricho, cambia porque la clínica le pone a Freud un obstáculo que el modelo viejo no puede explicar. Avisá que las "
 "Partes A y A-bis son repaso (rápido) y que el peso nuevo está en B.1 y B.2. Tiempo sugerido: 15' repaso, 10' parcial, "
 "40' textos nuevos, 10' síntesis y debate.", accent='A')

content("El recorrido del curso → Clase 13",
 [(0,"**U1** Histeria y defensa → nace el inconsciente"),
  (0,"**U2** El sueño y la 1ª tópica → imperio del deseo y del placer"),
  (0,"**U3** Sexualidad infantil y pulsión → anarquía de pulsiones parciales"),
  (0,"**U3** Edipo y castración → ordenamiento bajo la lógica fálica… **con un resto**"),
  (0,"**U4** Clínica: transferencia y repetición → el paciente **repite lo peor**"),
  (0,"**CLASE 13** → trauma, pulsión de muerte y la segunda tópica")],
 "AYUDA DOCENTE: Leé la cadena de izquierda a derecha como una historia. El punto que tenés que dejar clavado es el penúltimo: "
 "el Edipo ordena la sexualidad PERO siempre queda un resto que no se integra, y la clínica muestra que el paciente repite lo "
 "peor. Esos dos hechos son los que obligan a Freud a escribir Más allá. Cada ladrillo de este repaso es algo que después se "
 "va a mover.", accent='A')

section_slide("PARTE A","El camino recorrido","Repaso integrador (Unidades 1 a 4) — reconstruido desde los teóricos de UNLP",'A',
 "AYUDA DOCENTE: Avisá que este repaso está armado con las mismas explicaciones y metáforas que vieron en su momento. "
 "Pedíles que vayan reconociendo conceptos: es también repaso para el cierre de la cursada.")

content("A.1 · Histeria, defensa y el nacimiento del inconsciente",
 [(0,"**Charcot**: se toma en serio la histeria ('si le duele, le duele')"),
  (0,"**La palabra = el trauma**: en la hipnosis, una palabra produce la parálisis → **eficacia simbólica**"),
  (0,"**Trauma** = algo que irrumpe y supera la capacidad de tramitar *(¡guardar esta definición!)*"),
  (0,"**Anna O.** y el **método catártico** (*talking cure*): descargar el afecto retenido"),
  (0,"**La defensa** = acto del sujeto: divorcia representación y monto de afecto → el síntoma es **sustituto**"),
  (0,"Mismo mecanismo en histeria, obsesión y fobia → *Las neuropsicosis de defensa*")],
 "AYUDA DOCENTE (U1 — Charcot, Estudios sobre la histeria, Neuropsicosis de defensa): Contá la escena de Charcot hipnotizando: "
 "no hubo golpe, hubo una PALABRA, y produjo el mismo efecto que un trauma físico. De ahí la idea de que la palabra puede valer "
 "como un golpe ('lo que me dijiste fue una cachetada'). Anna O. bautizó la cura por la palabra. Lo decisivo: la defensa es un "
 "ACTO del sujeto (no algo azaroso): separa la representación insoportable de su carga; esa carga reaparece como síntoma. "
 "GANCHO a la Clase 13: esta definición de trauma (algo que desborda la capacidad de tramitar) es EXACTAMENTE la que Freud "
 "reusa en 1920, ahora aplicada a la pulsión.", accent='A', body_size=15)

content("A.2 · El sueño, el deseo y la Primera Tópica",
 [(0,"**Esquema del peine**: polo perceptivo → motor, sistemas Icc–Prc–Cc y la **censura**"),
  (0,"El sueño es una **alucinación**: por **regresión**, el deseo inviste huellas (restos diurnos)"),
  (0,"**El motor del aparato es el deseo** (no la percepción): el deseo **circula**, no se fija"),
  (0,"**Vivencia de satisfacción**: el deseo busca reencontrar una satisfacción mítica perdida → **insatisfecho** por estructura"),
  (0,"**Deseo ≠ necesidad** (la vaca): el humano siempre quiere otra cosa"),
  (0,"Tesis estrella: **el sueño es un cumplimiento de deseo**")],
 "AYUDA DOCENTE (U2 — La interpretación de los sueños II y VII, Sobre el sueño): Subrayá dos pilares que la Clase 13 va a atacar: "
 "(1) el imperio del PRINCIPIO DEL PLACER, y (2) la tesis EL SUEÑO ES UN CUMPLIMIENTO DE DESEO. Usá el relato del bebé: hambre → "
 "auxilio de la madre → vivencia de satisfacción → queda la huella; cuando vuelve el hambre, alucina la huella. Pero alucinar no "
 "es percibir ni satisfacer: por eso el deseo es estructuralmente insatisfecho (asintótico). Cerrá: todo esto vale 'bajo el "
 "imperio irrestricto del placer'… y hoy vamos a ver que ese imperio tiene un límite.", accent='A', body_size=15)

content("A.3 · Sexualidad infantil y pulsión (la anarquía)",
 [(0,"Freud **descompone** la sexualidad: no es una, son **pulsiones parciales** (anarquía / autoerotismo)"),
  (0,"**Instinto ≠ pulsión**: el instinto es fijo (la vaca); la pulsión es **fuerza constante de la que NO se puede huir**"),
  (0,"4 elementos: **fuente · meta · objeto · esfuerzo** (verbos: chupetear, mirar…)"),
  (0,"El **objeto** es lo más variable y **parcial** (no la mamá: el pezón)"),
  (0,"**1er dualismo**: pulsiones sexuales vs. pulsiones del yo (ceguera histérica)")],
 "AYUDA DOCENTE (U3 — Tres ensayos I y II, Pulsiones y destinos de pulsión): Lo que tenés que dejar marcado para hoy son DOS "
 "cosas. PRIMERA: la pulsión es un estímulo INTERNO del que no se puede huir — guardá esta idea, porque en Más allá será la razón "
 "de que la pulsión sea, en sí misma, traumática. SEGUNDA: este es el PRIMER dualismo pulsional (sexuales vs. yo), el que Freud "
 "va a REEMPLAZAR hoy por el segundo (vida vs. muerte). Si hay tiempo, repasá los 4 componentes con verbos.", accent='A', body_size=15)

content("A.4 · Edipo, falo y el resto que no se ordena",
 [(0,"Perdido el instinto, ¿qué **ordena** la anarquía? Organizaciones pregenitales (oral, anal)…"),
  (0,"**Organización genital infantil = primado del FALO** (no el pene): se juega el **tener / no tener**"),
  (0,"**Edipo + castración**: el varón teme perderlo; posiciones frente a la falta"),
  (0,"Las pulsiones se **subordinan** al falo… pero **no del todo**"),
  (0,"**EL RESTO que NO se integra** (el cigarrillo después del encuentro) = antecedente directo de la **pulsión de muerte**")],
 "AYUDA DOCENTE (U3 — Organización genital infantil, Sepultamiento del Edipo): Este es el slide BISAGRA de todo el repaso. El "
 "Edipo y la lógica fálica ordenan la sexualidad, PERO el ordenamiento nunca es total: siempre queda un resto autoerótico que no "
 "se subordina. Usá la imagen del desgrabado: terminás un encuentro 'perfecto' y enseguida prendés un cigarrillo o vas a la "
 "heladera — esa es la pulsión parcial que quedó suelta. Ese 'resto que no se integra' es el hilo que tira de TODO el giro de los "
 "20. La 3ª parte del programa se llama, justamente, 'Las paradojas del orden'.", accent='A', body_size=15)

content("A.5 · La clínica: transferencia, repetición y 'lo peor'",
 [(0,"De 'hacer consciente lo inconsciente' a sus **límites**: hay cosas que no se recuerdan"),
  (0,"Lo no recordado se **repite en acto** (*Agieren*) en la transferencia"),
  (0,"**Recordar / Repetir / Reelaborar** (*Durcharbeitung*)"),
  (0,"**LA PARADOJA**: el paciente no repite lo feliz, **insiste en repetir lo peor** (rechazos, humillaciones)"),
  (0,"→ Cortocircuito de la soberanía del principio del placer")],
 "AYUDA DOCENTE (U4 — Recordar, repetir y reelaborar; Dinámica de la transferencia): Este slide es la rampa de lanzamiento. "
 "Si el aparato sólo buscara placer, el paciente repetiría sus experiencias MÁS FELICES. Pero en la transferencia insiste en "
 "repetir LO PEOR: lo que dolió y lo que tampoco fue placentero cuando se vivió. Dejá la pregunta en el aire: '¿por qué alguien "
 "repite, una y otra vez, aquello que más le duele?'. Esa es exactamente la pregunta que va a obligar a Freud a escribir "
 "Más allá del principio del placer.", accent='A', body_size=15)

content("Cierre del repaso: llegamos al borde",
 [(0,"Tenemos un aparato gobernado por el **principio del placer**…"),
  (0,"…una sexualidad **ordenada por el Edipo y la ley del padre**, pero **con un resto que no se ordena**…"),
  (0,"…y una clínica donde el paciente **repite lo peor** contra su propio bienestar."),
  (0,"**Freud ya no puede 'hacerse el tonto'.** Tiene que escribir *Más allá del principio del placer*.")],
 "AYUDA DOCENTE: Slide de transición. Recapitulá las tres tensiones (placer soberano / resto que no se ordena / repetición de lo "
 "peor) y rematá con la frase del desgrabado: Freud, en lugar de hacerse el tonto o emparchar con hipótesis ad hoc, se anima a "
 "poner a prueba el pilar de su propia teoría. Hacé una pausa acá antes de pasar a la devolución del parcial.", accent='A')

section_slide("PARTE A-bis","Devolución del Segundo Parcial","Unidades 3 y 4 · qué era importante responder en cada pregunta a desarrollar",'Abis',
 "AYUDA DOCENTE: La clase anterior fue el parcial. Aprovechá la devolución como repaso: las 6 preguntas a desarrollar son los "
 "mismos temas de la Parte A. Marcá el error más típico de cada una. No leas las opciones del multiple choice una por una: usá "
 "el slide-resumen.")

content("Parcial 2 · Preguntas Q1–Q2 (pulsión y sexualidad infantil)",
 [(0,"**Q1 — Ampliación de lo sexual + pulsión y sus 4 componentes (vs. instinto)**"),
  (1,"Ampliar por **3 frentes**: sexualidad infantil + perversiones + neurosis"),
  (1,"⚠️ Error típico: **confundir pulsión con instinto**; faltar componentes"),
  (0,"**Q2 — Sexualidad infantil (Ensayo II) + objeto/meta (Ensayo I)**"),
  (1,"**Autoerotismo + apuntalamiento + zonas erógenas**; objeto ≠ meta"),
  (1,"⚠️ Las desviaciones prueban que **la pulsión no está prefijada** (no es 'patología')")],
 "AYUDA DOCENTE: Q1 — la ampliación de lo sexual debe fundarse en LOS TRES frentes (infantil, perversiones, neurosis), no en uno "
 "solo; y hay que nombrar y definir los CUATRO componentes (esfuerzo, meta, objeto, fuente), marcando que el objeto es lo "
 "variable y la fuente lo somático. El error más castigado fue confundir pulsión con instinto. Q2 — definir bien autoerotismo "
 "(satisfacción en el propio cuerpo + apuntalamiento en funciones vitales) y diferenciar objeto (la persona) de meta (la acción). "
 "Lo decisivo es la conclusión teórica: las desviaciones muestran que la unión pulsión-objeto es contingente.", accent='Abis', body_size=15)

content("Parcial 2 · Preguntas Q3–Q4 (castración y falo)",
 [(0,"**Q3 — Angustia de castración → sepultamiento del Edipo**"),
  (1,"La amenaza cobra realidad al **percibir la falta de pene** en la niña/mujer"),
  (1,"**Sepultamiento ≠ represión**: demolición + identificaciones → **Superyó** y **latencia**"),
  (0,"**Q4 — Premisa universal del falo**"),
  (1,"Oposición **fálico/castrado** (infantil) ≠ masculino/femenino (adulto)"),
  (1,"Pasaje **desmentida → reconocimiento** de la diferencia anatómica")],
 "AYUDA DOCENTE: Q3 — el punto que separa el 2 del aprobado raspando es la distinción SEPULTAMIENTO (las investiduras de objeto "
 "se resignan y se sustituyen por identificaciones; el complejo se demuele) frente a SIMPLE REPRESIÓN (quedaría inconsciente y "
 "sería patógeno). Señalar el papel de la percepción de la falta en la mujer y el narcisismo del órgano. Q4 — que distingan con "
 "claridad fálico/castrado (infantil) de masculino/femenino (adulto), y el carácter UNIVERSAL de la premisa (se la atribuye a "
 "todos).", accent='Abis', body_size=15)

content("Parcial 2 · Preguntas Q5–Q6 (transferencia y repetición)  🔗",
 [(0,"**Q5 — Clisé amoroso y la paradoja de la transferencia**"),
  (1,"Clisé = **disposición innata + influjos infantiles**, que se repite"),
  (1,"**Motor** (positiva tierna) **y resistencia** (erótica intensa / negativa) a la vez"),
  (0,"**Q6 — 'No recuerda… lo actúa' (repetición)**"),
  (1,"Repetir **sustituye al recordar en la medida de la resistencia**; neurosis de transferencia"),
  (0,"🔗 **Q5 y Q6 terminan justo donde arranca la Clase 13**")],
 "AYUDA DOCENTE: Estas dos son la rampa directa al tema nuevo. Q5 — distinguir la transferencia positiva tierna (motor del "
 "trabajo) de la erótica intensa y la negativa (resistencia), y explicar el mecanismo por el que se vuelve resistencia (cuando "
 "el trabajo se aproxima a un complejo, este 'se refugia' en la transferencia). Q6 — repetir es un modo de recordar sustituido "
 "por la acción; a mayor resistencia, más actuación. CIERRE: 'Recordar, repetir y reelaborar' deja servida la pregunta de Más "
 "allá: si el paciente repite en acto, ¿por qué repite lo displacentero? Con esa frase, pasá a la Parte B.", accent='Abis', body_size=15)

content("Parcial 2 · Multiple choice: los conceptos que cayeron",
 [(0,"**Objeto** sexual = la persona; **meta** = la acción; **fuente** = el proceso somático"),
  (0,"**Drang (esfuerzo)** = fuerza motriz **constante** = esencia de la pulsión"),
  (0,"Fase **sádico-anal** = polaridad **actividad/pasividad**"),
  (0,"Organización genital infantil = **un solo genital (el falo)**"),
  (0,"Lo no recordado se **actúa**; la **reelaboración** distingue al análisis de la sugestión"),
  (0,"Transferencia **útil** = mociones **tiernas**, susceptibles de conciencia")],
 "AYUDA DOCENTE: No leas las 20 opciones. Repasá de un saque los conceptos-clave que evaluaba el multiple choice (este slide). "
 "Si alguien pregunta por un ítem puntual, lo ves en la guía con clave. Recordales el criterio: marcar UNA sola opción. "
 "Errores frecuentes: confundir objeto con meta, y creer que el Drang es intermitente.", accent='Abis', body_size=15)

section_slide("PARTE B.1","Más allá del principio del placer","1920 · El terremoto: trauma y pulsión de muerte",'B1',
 "AYUDA DOCENTE: Cambia el tono: entramos a lo nuevo. Aclarará el alcance de capítulos: el programa pide caps. IV y V (vesícula, "
 "trauma, ligazón, inicio de la pulsión de muerte). Las 4 excepciones son de los caps. II–III pero son el problema que IV–V "
 "vienen a resolver, así que las vemos como contexto.")

content("B.1 · El gesto del texto: poner a prueba el propio pilar",
 [(0,"*'Si la teoría se apoya en un elemento y encontrás algo que no lo cumple, se te cae la teoría.'*"),
  (0,"Freud **no se hace el tonto**: pone a prueba la **universalidad** del principio del placer"),
  (0,"Estructura: **caps. II–III** = los fenómenos (clínica) · **caps. IV–V+** = la teoría (especulación)"),
  (0,"Los fenómenos **no son nuevos**; lo nuevo es que tienen algo en común: son **independientes y anteriores** al placer")],
 "AYUDA DOCENTE: Presentá el texto como un acto de honestidad intelectual: Freud somete a prueba el pilar de su propia obra. "
 "Avisá la división en dos mitades: primero los fenómenos que NO se explican por el placer (lo que veremos en los próximos dos "
 "slides), y después la construcción teórica para explicarlos sin tirar todo abajo. Cita textual para leer: 'lo que sigue es "
 "especulación, a menudo de largo vuelo'.", accent='B1', body_size=16)

content("B.1.1 · Las 4 excepciones (1): trauma de guerra y Fort-Da",
 [(0,"**Neurosis traumáticas (de guerra)**: sueñan cada noche **el horror**, despiertan aterrados"),
  (1,"Condiciones: **factor sorpresa** + ausencia de daño físico"),
  (1,"**Golpe a la teoría**: el sueño NO cumple un deseo, reproduce el dolor"),
  (0,"**Juego del Fort-Da** (niño de 18 meses): tira el carrete (*'o-o-o'*) y lo recupera (*'a-a-a'*)"),
  (1,"Repite más la **parte displacentera** (la partida): repite **activamente** lo sufrido pasivamente")],
 "AYUDA DOCENTE: Contá las dos viñetas con detalle. (1) Los soldados vuelven sin heridas pero sueñan cada noche la explosión: si "
 "el sueño cumple deseos, ¿por qué repite el horror que más quieren evitar? Un sueño-deseo sería 'viene la bomba y salen flores'. "
 "(2) El nieto de Freud tira el carrete diciendo 'se fue' y lo trae diciendo 'acá está'; lo llamativo es que repite MÁS la parte "
 "de tirarlo (la partida de la madre). Conclusión a sembrar: hay una ganancia que no es placer.", accent='B1', body_size=15)

content("B.1.1 · Las 4 excepciones (2): transferencia y destino",
 [(0,"**Transferencia**: el paciente repite **lo peor** de su historia (odio, rechazo, el Edipo sepultado)"),
  (1,"Retorna con **'fidelidad no deseada'** (sin desfigurar) → no es lo reprimido, es más básico"),
  (0,"**Compulsión de destino**: 'a mí todo me sale mal' — *el eterno retorno de lo igual*"),
  (1,"**Tancredo y Clorinda**: mata sin querer a su amada… y vuelve a herirla en el árbol"),
  (0,"🔑 **Conclusión**: hay una **compulsión de repetición** que **destrona** al principio del placer")],
 "AYUDA DOCENTE: Completá las otras dos excepciones. La transferencia: lo que vuelve no es lo lindo, es lo peor, y vuelve sin "
 "desfigurarse (a diferencia de lo reprimido). La compulsión de destino: gente perseguida por un destino trágico. Contá el mito "
 "de Tancredo (de La Jerusalén liberada): mata a Clorinda sin saberlo y, después, al clavar la espada en un árbol encantado, "
 "vuelve a herirla — repite activamente lo que más quería evitar. REMATE: Freud 'osa suponer' una compulsión de repetición más "
 "originaria que el placer, que lo saca del trono.", accent='B1', body_size=15)

content("B.1.2 · El modelo de la vesícula (protección antiestímulo)",
 [(0,"Freud transforma el viejo esquema: ahora mira el **borde** del aparato (percepción-conciencia)"),
  (0,"El aparato = **vesícula** estimulable; afuera la energía es **infinitamente mayor**"),
  (0,"La superficie forma una **capa protectora antiestímulo**: no percibe, **filtra y atenúa**"),
  (1,"**La piel**: 'para que cada vez que rozo algo no me muera de dolor'"),
  (1,"**Los anteojos de sol**: un filtro para poder ver sin que la luz me destruya"),
  (1,"**Entropía**: la vida resiste la tendencia a igualar (mantenerse a 37°)")],
 "AYUDA DOCENTE (cap. IV): Pasamos a la parte teórica. Dibujá en el pizarrón una esfera con una membrana. Idea central: el "
 "exterior tiene MUCHÍSIMA más energía que el interior; si entrara sin filtro, destruiría el aparato. Por eso la función "
 "principal de la capa NO es percibir, sino filtrar/atenuar. Usá las metáforas: la piel, los anteojos de sol, la corteza del "
 "árbol. La vida es resistencia a la entropía. Esto prepara la definición de trauma del próximo slide.", accent='B1', body_size=15)

content("B.1.3 · El trauma como perforación y la tarea de ligar",
 [(0,"**Trauma** = **perforación** de la capa: entra una masa de **energía libre** sin filtrar"),
  (0,"**Energía ligada** (amarrada a representaciones, 'puesta en palabras') vs. **energía libre** (suelta, amenaza)"),
  (0,"Tarea **previa y urgente**: **ligar** (*Bindung*) esa energía. Y se intenta **repitiendo**"),
  (0,"🚢 **Titanic + pocillito**: roto el casco, se suspende la orquesta; sacás agua con un pocillito (repetir) para **dominar el exceso**"),
  (0,"Por eso la repetición es **independiente del placer**, pero su **condición de posibilidad**")],
 "AYUDA DOCENTE (caps. IV–V): Definí trauma en este modelo: la perforación de la barrera. La energía puede estar LIGADA "
 "(tramitable, puesta en palabras) o LIBRE (suelta, peligrosa). Contá el Titanic: cuando se rompe el casco, se suspende la cena "
 "y la orquesta (el placer) y agarrás un pocillito a sacar agua, una y otra vez: no da placer, no resuelve el fondo, pero es el "
 "intento desesperado de LIGAR el exceso. Recién cuando el agua está controlada vuelve a sonar la orquesta. Moraleja: primero "
 "hay que ligar; sin ligazón no hay placer posible. La compulsión de repetición tiene dos caras: liga algo, pero nunca todo.", accent='B1', body_size=15)

content("B.1.4 · El paso decisivo: el trauma es interno (la pulsión)",
 [(0,"La vesícula se protege del exterior… pero **NO tiene barrera contra el interior: las pulsiones**"),
  (0,"De la pulsión **no se puede huir** → el **estímulo pulsional es, en sí, traumático**"),
  (0,"**Giro antropológico**: el trauma deja de ser un accidente y se vuelve **estructural y universal**"),
  (1,"*'El trauma nos atañe a todos porque llevamos la pulsión adentro'*"),
  (0,"Por eso el principio del placer **nunca es soberano**: lo no ligado le pone un límite permanente")],
 "AYUDA DOCENTE: Este es el verdadero terremoto, marcalo como tal. Recuperá de U3: la pulsión es un estímulo INTERNO del que no "
 "se puede huir. Conclusión inevitable: si no hay barrera contra adentro, entonces la pulsión misma es traumática. El trauma "
 "deja de ser un accidente que les pasa a algunos soldados y pasa a ser estructural: todos, en el fondo, estamos 'enfermos de "
 "neurosis traumática'. Consecuencia teórica fuerte: el principio del placer ya nunca gobierna de modo absoluto.", accent='B1', body_size=15)

table_slide("B.1.5 · El nuevo dualismo pulsional: Eros y Tánatos",
 ["", "Pulsión de Vida (Eros)", "Pulsión de Muerte (Tánatos)"],
 [["Qué es","La parte de la pulsión que **logra ligarse** a representaciones","El **resto inasimilable** que queda como energía libre, no ligada"],
  ["Cómo opera","Permite el deseo, las palabras, crear unidades, la vida del aparato","Silenciosa, 'muda': empuja a **disolver** las conexiones y volver a lo inorgánico"],
  ["Estatuto","Tramitable, 'puesta en palabra'","Inasimilable, sin representación posible"]],
 "AYUDA DOCENTE (cap. V; el despliegue pleno es cap. VI): El nuevo dualismo NO se define por el contenido sino por el MODO DE "
 "FUNCIONAMIENTO: lo que se liga (Eros) vs. lo que queda suelto (Tánatos). Aclarar: la pulsión de muerte no es 'querer morirse' "
 "dramáticamente; es una tendencia silenciosa a la desligadura, peligrosa porque es muda y produce efectos sin palabra. Ambas "
 "las llevamos todos. Ejemplo del masoquismo (próximo slide) como mezcla.", accent='B1', body_size=12)

content("B.1.5 · Masoquismo y la reescritura del sueño",
 [(0,"**Masoquismo** = modelo de la **mezcla**: la autodestrucción (muerte) queda **acotada por Eros** (el goce, el 'te amo')"),
  (0,"**Reescritura del sueño**: todo sueño tiene dos tiempos →"),
  (1,"(1) **ligar** algo de lo pulsional, para (2) poder funcionar como **cumplimiento de deseo**"),
  (0,"El sueño es un **intento más o menos fallido** de cumplir un deseo"),
  (1,"El de la neurosis traumática es simplemente el **más fallido** (repite sin lograr ligar)")],
 "AYUDA DOCENTE: Mostrá que el nuevo aparato explica cosas que antes no cerraban. El masoquismo: la pulsión de muerte queda "
 "entramada y limitada por la de vida (quiero esto con vos, porque te amo). Y OJO con un malentendido frecuente: Freud NO "
 "abandona la tesis del sueño como cumplimiento de deseo; la SUBORDINA a una tarea previa de ligazón. El sueño traumático no es "
 "la excepción que rompe la regla: es el caso límite donde la ligazón fracasa y por eso se repite.", accent='B1', body_size=15)

section_slide("PARTE B.2","El yo y el ello","1923 · La segunda tópica: yo, ello y superyó",'B2',
 "AYUDA DOCENTE: A diferencia de Más allá (especulativo), El yo y el ello busca ser una SÍNTESIS: ordena las consecuencias del "
 "descubrimiento de la pulsión de muerte. Alcance: el programa pide caps. I y II (caída de la 1ª tópica, las tres acepciones, "
 "representación palabra/cosa, ello y yo). El superyó es cap. III y los vasallajes cap. V, pero son imprescindibles para 'la "
 "segunda tópica' que pide el programa.")

content("B.2.1 · ¿Por qué cae la Primera Tópica?",
 [(0,"La 1ª tópica suponía: **inconsciente = reprimido**, y el conflicto Cc ↔ Icc"),
  (0,"Pero en la clínica el **yo se resiste** y **no sabe que se resiste**: la resistencia es **inconsciente**"),
  (0,"**La paradoja**: si el yo (que reprime) tiene una parte inconsciente, 'inconsciente' ya no puede ser un **lugar** opuesto al yo"),
  (0,"Afirmación fuerte: **todo lo reprimido es inconsciente, pero no todo lo inconsciente es reprimido**"),
  (0,"'Inconsciente' pasa de **sistema (lugar)** a **cualidad**")],
 "AYUDA DOCENTE (cap. I): El motor del cambio es CLÍNICO: el paciente se resiste sin saber que se resiste. Si la resistencia "
 "viene del yo y es inconsciente, entonces hay algo inconsciente EN EL YO, y ya no podés oponer limpiamente conciencia e "
 "inconsciente. De ahí la frase clave: todo lo reprimido es inconsciente, pero no todo lo inconsciente es reprimido. "
 "'Inconsciente' deja de nombrar un lugar y pasa a ser una cualidad. Esto obliga a un mapa nuevo.", accent='B2', body_size=15)

content("B.2.2 · Las tres acepciones del inconsciente  ⭐",
 [(0,"**Descriptivo**: todo lo que no está ahora en la conciencia"),
  (1,"incluye lo **latente/preconsciente** (vuelve con atención/memoria) y lo **insusceptible de conciencia**"),
  (0,"**Dinámico**: **lo reprimido** = conflicto de fuerzas (insiste vs. reprime); produce efectos (sueños, lapsus, síntomas)"),
  (0,"**Sistemático**: el inconsciente como **sistema con legalidad propia** = **proceso primario** (condensación, desplazamiento, atemporalidad)")],
 "AYUDA DOCENTE (cap. I): ¡PREGUNTA TÍPICA DE FINAL! Pediles que la fijen. Tres acepciones: (1) DESCRIPTIVO = todo lo no "
 "consciente ahora (incluye preconsciente). (2) DINÁMICO = lo reprimido, definido por el conflicto de fuerzas; no llega a la "
 "conciencia pero produce efectos. (3) SISTEMÁTICO = el inconsciente como sistema con leyes propias (proceso primario: "
 "condensación y desplazamiento, atemporalidad, ausencia de contradicción). Dato mnemotécnico: 'dinámico' = hay movimiento = "
 "hay conflicto.", accent='B2', body_size=15)

content("B.2.3 · Representación-palabra y representación-cosa",
 [(0,"El aparato funciona con **representaciones investidas** por la pulsión (agente representante)"),
  (0,"Reprimir = la representación **pierde su investidura preconsciente** → queda como **representación-cosa**"),
  (0,"Ligada a la palabra = **representación-palabra** (susceptible de conciencia)"),
  (0,"**Consecuencia clínica**: el análisis **repone los eslabones**, tiende puentes de palabra hacia lo reprimido")],
 "AYUDA DOCENTE (cap. II): Slide más técnico, podés ir rápido. La idea útil para la clínica: algo se vuelve consciente cuando se "
 "liga a una representación-PALABRA. El trabajo analítico no 'va a buscar' lo inconsciente y lo trae; reconstruye los nexos "
 "(eslabones preconscientes) que se habían perdido. Por eso la cura es por la palabra. Esto justifica por qué hablar, asociar, "
 "tiene efectos.", accent='B2', body_size=15)

content("B.2.4 · El Ello: el reservorio pulsional",
 [(0,"El nombre viene de Groddeck: *'somos vividos por fuerzas que no conocemos'* (el 'Eso')"),
  (0,"**Sede de TODAS las pulsiones**, antes del yo: caótico, sin tiempo ni lógica, **proceso primario**"),
  (0,"Incluye **pero excede** a lo reprimido:"),
  (1,"lo **reprimido** = representaciones (pulsión de vida ligada) segregadas del yo"),
  (1,"la **pulsión de muerte** = energía libre, 'peligrosa mudez', **no** es lo reprimido"),
  (0,"Por eso hizo falta 'ello' y no seguir diciendo 'reprimido'")],
 "AYUDA DOCENTE (cap. II): El ello es la gran novedad topológica. Aclarar por qué Freud necesitaba un nombre nuevo: 'lo "
 "reprimido' se quedaba corto. El ello aloja TODA la complejidad pulsional que apareció en Más allá: por un lado lo reprimido "
 "(pulsión de vida ligada a representaciones), por otro la pulsión de muerte (energía libre, muda, que no se articula en "
 "palabras). Lo reprimido es sólo una PARTE del ello.", accent='B2', body_size=15)

content("B.2.5 · El Yo: no es originario, y es un vasallo",
 [(0,"**Al principio somos puro ello**; el yo se **diferencia** en el contacto con la realidad"),
  (0,"🐎 **Jinete y caballo**: el ello es el caballo (la fuerza); el yo, el jinete que **toma prestada** esa fuerza"),
  (1,"a menudo lleva al caballo a donde el caballo quiere, y después **racionaliza**"),
  (0,"**Vasallo de tres amos** (cap. V): el **ello**, la **realidad** y el **superyó**"),
  (1,"aspira a la **síntesis** ('yo sé lo que hago'), pero hace **como si** la lograra")],
 "AYUDA DOCENTE (cap. II; el 'vasallo' es cap. V): El yo NO es lo primero ni es soberano. Metáfora del jinete y el caballo: el yo "
 "no tiene fuerza propia, la toma del ello; muchas veces cree que dirige cuando en realidad lo llevan. Y es siervo de tres amos "
 "contradictorios: ello, realidad y superyó. 'Servir a un amo es fácil; a tres, cosa de locos'. La 2ª tópica se sostiene sobre "
 "la FALTA de unidad del sujeto: la unidad es una aspiración del yo, no un hecho.", accent='B2', body_size=15)

content("B.2.6 · El Superyó: heredero del Edipo",
 [(0,"Lo exige un **enigma clínico**: el **sentimiento inconsciente de culpa** (culpable sin saberlo)"),
  (0,"Instancia que **vigila y castiga** al yo desde el **ideal** (lo que se debe / no se debe)"),
  (0,"**Heredero del Edipo**: interiorización de la instancia paterna ('la voz de la ley ya está adentro')"),
  (0,"**Cara feroz**: se alimenta de la **agresión desligada** (pulsión de muerte) → culpa y **autocastigo**"),
  (1,"cuanto más se limita la agresión hacia afuera, **más sádico** se vuelve hacia adentro → puente a la Clase 15")],
 "AYUDA DOCENTE (cap. III; culpa/autocastigo, cap. V): El superyó completa el mapa. Surge de un hecho clínico: la culpa "
 "inconsciente. Es el heredero del Edipo: la prohibición parental queda instalada adentro (ya no hace falta que el padre real "
 "vigile). Lo importante y contraintuitivo: el superyó se NUTRE de la pulsión de muerte del ello para juzgar sádicamente al yo. "
 "Esa es la bisagra hacia El malestar en la cultura (Clase 15): cuanta más agresión reprime la cultura, más feroz el superyó.", accent='B2', body_size=15)

table_slide("B.2 · La segunda tópica de un vistazo",
 ["Instancia","Qué es","Cómo funciona"],
 [["ELLO","Reservorio de TODAS las pulsiones (Eros + muerte)","Proceso primario, principio del placer, caótico, sin tiempo"],
  ["YO","Diferenciación del ello en contacto con la realidad","Jinete del caballo; vasallo de 3 amos; aspira a la unidad"],
  ["SUPERYÓ","Heredero del Edipo (ideales y prohibiciones)","Vigila y castiga al yo; se nutre de la agresión (culpa)"]],
 "AYUDA DOCENTE: Slide de cierre de la 2ª tópica. Útil para dibujar el esquema en el pizarrón: el yo en el medio, asediado por "
 "el ello (desde abajo), la realidad (desde afuera) y el superyó (desde arriba). Contrastá con la 1ª tópica (Cc-Prc-Icc, "
 "conflicto lineal): ahora el conflicto es entre instancias y el límite no es una línea limpia sino una zona dinámica. "
 "Reforzá: el yo y el superyó hunden raíces inconscientes en el ello.", accent='B2', body_size=12)

section_slide("PARTE B.3","Las cinco resistencias","Articulación clínica · ampliación (bibliografía complementaria)",'B3',
 "AYUDA DOCENTE: Avisá que esta parte EXCEDE la bibliografía obligatoria de hoy (se apoya en la reacción terapéutica negativa "
 "del cap. V y en Inhibición síntoma y angustia + Análisis terminable, que en UFLO son complementaria). Es la articulación "
 "clínica de la 2ª tópica: si cambió el mapa del aparato, hay que reclasificar los obstáculos de la cura. Si vas corto de "
 "tiempo, podés mostrarla sintéticamente.")

content("B.3 · Las cinco resistencias (según su instancia)",
 [(0,"**Del YO** (las 'light', superables):"),
  (1,"1) **Represión** · 2) **Transferencia** (→ el diván corre el eje imaginario) · 3) **Beneficio secundario** (🦵 la pierna amputada)"),
  (0,"**Del SUPERYÓ** (mayor):"),
  (1,"4) **Culpa inconsciente / reacción terapéutica negativa**: empeora cuando debería mejorar (el síntoma es un **castigo**)"),
  (0,"**Del ELLO** (mayor):"),
  (1,"5) **Compulsión de repetición / viscosidad de la libido** (💧): la pulsión no se deja reencauzar → **reelaborar**")],
 "AYUDA DOCENTE: Las tres del YO son superables 'convenciendo' al yo. (3) Metáfora de la pierna amputada: el mendigo que vive de "
 "mostrar su desgracia se resiste a la prótesis ('si me la curan, nadie me da un mango'): el beneficio secundario. Las del "
 "SUPERYÓ y del ELLO son LÍMITES de la cura. (4) Reacción terapéutica negativa: el paciente empeora cuando debería mejorar "
 "porque el síntoma le paga una culpa; goza masoquistamente del sufrimiento. (5) Viscosidad de la libido: la pulsión es como un "
 "líquido espeso que no se deja reencauzar; se trabaja reelaborando (produciendo pequeñas diferencias en cada repetición).", accent='B3', body_size=15)

content("B.3 · Lo que esto enseña sobre el síntoma",
 [(0,"Las resistencias del **superyó** y del **ello** son **límites estructurales de la cura**"),
  (0,"**Beneficio primario del síntoma**: el síntoma **es, en sí mismo, una satisfacción pulsional** (no una ganancia a posteriori)"),
  (0,"Por eso es la **única formación del inconsciente que permanece en el tiempo**"),
  (0,"*'Lo más difícil es lidiar con la propia satisfacción pulsional.'*")],
 "AYUDA DOCENTE: Sacá la conclusión clínica fuerte: a partir de Más allá, satisfacción pulsional ya NO es igual a placer. El "
 "síntoma da una satisfacción (pulsional, no placentera) y por eso cuesta tanto resignarlo: es el beneficio PRIMARIO (el síntoma "
 "mismo satisface), distinto del secundario (la ventaja que el yo le saca después). Esto explica por qué uno puede pasarse la "
 "vida acompañado por su síntoma. Cerramos con la frase del desgrabado.", accent='B3', body_size=16)

table_slide("Síntesis del viraje: antes y después",
 ["","ANTES (1ª tópica, hasta ~1915)","DESPUÉS (giro de los 20)"],
 [["Principio rector","Placer **soberano, irrestricto**","El placer **nunca es soberano**: lo no ligado le pone límite"],
  ["Lo que mueve","El **deseo** (asintótico)","El deseo **+ la compulsión de repetición**"],
  ["El trauma","**Accidente** ocasional","**Estructural y universal**: la pulsión es traumática"],
  ["Dualismo","Sexuales vs. del yo","**Eros vs. pulsión de muerte**"],
  ["Tópica","Cc – Prc – Icc","**Yo – Ello – Superyó** (inconsciente = cualidad)"],
  ["Resistencia","Una sola (represión)","**Cinco**, y dos son límites de la cura"],
  ["El síntoma","Formación de compromiso","+ **satisfacción pulsional** (beneficio primario)"]],
 "AYUDA DOCENTE: Este es el slide-resumen para cerrar y para que copien. Recorré la tabla fila por fila: cada renglón es un "
 "antes/después. Es ideal para dibujar en el pizarrón dos columnas. Si tomás algo de esto en el final, esta tabla es la "
 "respuesta condensada a '¿en qué consiste el giro de los años 20?'.", accent='close', body_size=11)

content("Para abrir el debate (preguntas detonadoras)",
 [(0,"Si la mente busca por definición **evitar el sufrimiento** y conseguir placer…"),
  (1,"¿por qué **tropezamos siempre con la misma piedra**, elegimos parejas que nos hacen sufrir y nos **resistimos a curarnos**?"),
  (0,"¿Qué hay **'más allá'** de un principio que se llama 'principio' justamente porque **vale para todos y siempre**?")],
 "AYUDA DOCENTE: Podés usar estas preguntas de DOS maneras: como apertura de la clase (antes de B.1) o como cierre para debatir. "
 "Si las usás al final, dejá que el curso intente responder con lo visto: la respuesta es la compulsión de repetición y la "
 "pulsión de muerte. Buen momento para conectar con experiencias cotidianas (repetir relaciones, autosabotaje).", accent='close', body_size=17)

content("Puente a la Clase 15: El malestar en la cultura",
 [(0,"Este **yo asediado** por dentro no sólo sufre en la clínica…"),
  (0,"…al salir al mundo, la **cultura exige una renuncia pulsional masiva**"),
  (0,"El resto agresivo (pulsión de muerte) **retorna como culpa social**"),
  (0,"Cuanto más limita la cultura la agresión, **más sádico el superyó** → **el malestar es estructural**")],
 "AYUDA DOCENTE: Cerrá anticipando la próxima clase. El mapa que armamos hoy (yo asediado por ello, realidad y superyó) tiene "
 "consecuencias fuera del diván: en la convivencia social. La cultura nos protege pero nos exige renunciar a la pulsión, y ese "
 "resto agresivo vuelve como culpa. Esa es la tesis de El malestar en la cultura: el malestar no es un defecto corregible, es "
 "estructural. Así queda tendido el puente a la Clase 15.", accent='close')

content("Bibliografía y fuentes",
 [(0,"**Obligatoria (Clase 13):**"),
  (1,"Freud, S. (1920). *Más allá del principio del placer*, caps. IV y V"),
  (1,"Freud, S. (1923). *El yo y el ello*, caps. I y II"),
  (0,"**Complementaria (resistencias):**"),
  (1,"*Inhibición, síntoma y angustia* (1926, apéndice) · *Análisis terminable e interminable* (1937)"),
  (0,"**Fuentes UNLP del repaso:** teóricos Mayo 1 / Mayo 29 / Junio 12 / Julio 3 · Última parte del programa · Septiembre 4")],
 "AYUDA DOCENTE: Slide de referencia. Recordá la lectura obligatoria (Más allá IV-V; El yo y el ello I-II) y avisá que las cinco "
 "resistencias se apoyan en bibliografía complementaria. Las metáforas que usaste hoy (vesícula, Titanic, jinete/caballo, "
 "pierna amputada, viscosidad) vienen de los teóricos desgrabados de la UNLP. Cierre de la clase.", accent='close', body_size=15)

prs.save(r"C:\Users\Blas_\Documents\Campus Psicoanalisis\Mega_PPT_Clase_13.pptx")
print("SAVED pptx, slides:", SLIDE_N)
