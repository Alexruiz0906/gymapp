---
name: "GymApp — Sistema de Diseño"
description: "Sistema de diseño ágil y claro para la gestión administrativa de socios en recepción de un gimnasio de barrio."
---

## Overview

**GymApp** reemplaza el cuaderno físico de recepción por una herramienta administrativa rápida, confiable y sin distracciones. El diseño transmite energía atlética contenida y orden operativo: superficies limpias con un sutil tinte menta, verde petróleo profundo para las acciones principales y lima fresco para destacar estados activos y confirmaciones positivas.

Está dirigido al administrador del gimnasio en su escritorio de recepción (`1280px`), priorizando la lectura rápida de documentos, planes y acciones frecuentes con un estilo moderno de tarjetas suaves y botones tipo píldora.

## Colors

La paleta combina un **Verde Petróleo** (`#004349` / `#0D5C63`) autoritativo para las acciones principales y encabezados de marca, con un **Lima Fresco** (`#3F6A00` / `#AEF35E`) reservado para indicadores de plan activo, confirmaciones y acentos de vitalidad. Los neutros ligeramente fríos mantienen la legibilidad durante jornadas largas.

- **Primary:** Botones principales ("Inscribir", "Iniciar sesión"), foco en campos de formulario y marca de la aplicación.
- **Secondary:** Insignias de estado positivo y acentos sutiles de membresía activa.
- **Error:** Validaciones de formulario (menores de edad, documento duplicado, campos vacíos), estados de error de conexión y botón destructivo "Eliminar".

```yaml
colors:
  light:
    primary: "#004349"
    on-primary: "#FFFFFF"
    primary-container: "#0D5C63"
    on-primary-container: "#90D2DA"
    secondary: "#3F6A00"
    on-secondary: "#FFFFFF"
    secondary-container: "#AEF35E"
    on-secondary-container: "#426E00"
    tertiary: "#5C310D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#784722"
    on-tertiary-container: "#FCB88A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8FAFA"
    on-background: "#191C1D"
    surface: "#F8FAFA"
    surface-dim: "#D8DADA"
    surface-bright: "#F8FAFA"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F4"
    surface-container: "#ECEEEE"
    surface-container-high: "#E6E8E8"
    surface-container-highest: "#E1E3E3"
    on-surface: "#191C1D"
    surface-variant: "#DBE4E5"
    on-surface-variant: "#3F484A"
    outline: "#6F797A"
    outline-variant: "#BFC8C9"
    inverse-surface: "#2E3131"
    inverse-on-surface: "#EFF1F1"
    inverse-primary: "#8FD1D9"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#8FD1D9"
    on-primary: "#00363B"
    primary-container: "#0D5C63"
    on-primary-container: "#90D2DA"
    secondary: "#96D947"
    on-secondary: "#1E3700"
    secondary-container: "#63A109"
    on-secondary-container: "#162A00"
    tertiary: "#FCB889"
    on-tertiary: "#4E2503"
    tertiary-container: "#784722"
    on-tertiary-container: "#FCB88A"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111414"
    on-background: "#E1E3E3"
    surface: "#111414"
    surface-dim: "#111414"
    surface-bright: "#363A3A"
    surface-container-lowest: "#0B0F0F"
    surface-container-low: "#191C1D"
    surface-container: "#1D2021"
    surface-container-high: "#272B2B"
    surface-container-highest: "#323536"
    on-surface: "#E1E3E3"
    surface-variant: "#3F484A"
    on-surface-variant: "#BFC8C9"
    outline: "#899294"
    outline-variant: "#3F484A"
    inverse-surface: "#E1E3E3"
    inverse-on-surface: "#2E3131"
    inverse-primary: "#20686F"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Space Grotesk** aporta carácter deportivo y geométrico a títulos y encabezados de sección. **Instrument Sans** ofrece máxima legibilidad en etiquetas, formularios y filas de socios. **Space Mono** se utiliza con `tabular-nums` para números de documento de identidad y códigos de referencia.

```yaml
typography:
  display-md:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

El panel principal utiliza una **rejilla asimétrica de escritorio** (`max-w-7xl`, centrada) con densidad **nítida y compacta** pensada para escaneo rápido en recepción: la columna izquierda (`7/12`) da protagonismo al listado de socios, mientras la columna derecha (`5/12`) fija el formulario de inscripción. En pantallas estrechas colapsa a una sola columna. La pantalla de inicio de sesión se centra en una tarjeta única sobre el lienzo `surface`. Escala estricta de `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

La jerarquía visual combina **capas tonales** (`surface` → `surface-container-low` → `surface-container-lowest`) con bordes sutiles de `1px` en `outline-variant` y **sombras ambientales suaves** únicamente en tarjetas principales y botones primarios activos. Se evitan sombras pesadas y desenfoques (`backdrop-blur`).

## Shapes

Lenguaje **Moderno con Píldoras**: tarjetas amplias de `16px` (`lg`), campos de entrada de `8px` (`DEFAULT`) para facilitar la alineación vertical de etiquetas e inputs, y botones principales completamente redondeados (`9999px`, `full`) para invitar a la acción rápida.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son ágiles y funcionales: cambios de estado en botones y filas ocurren en `120ms` (`ease-out`) para respuesta inmediata en recepción, y la aparición de nuevos socios o alertas entra en `220ms` con desaceleración suave. Solo se animan `transform`, `opacity` y color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Directo, cercano y operativo, en español claro de recepción ("Hola, admin", "Inscribir socio", "No hay socios registrados").
- **Mayúsculas:** Tipo oración en títulos, etiquetas y botones ("Cerrar sesión", "Fecha de nacimiento").
- **Terminología:** Se usa siempre **socio** (nunca "cliente" ni "miembro") y **documento** (nunca "cédula" o "DNI").
- **Etiquetas de acción:** Verbos concretos ("Inscribir socio", "Iniciar sesión", "Cerrar sesión", "Eliminar").
- **Estados de interfaz:** Mensajes exactos y accionables: `"Cargando socios…"`, `"No hay socios registrados"`, `"No pudimos conectar con el servidor"`, y `"Debe inscribirse con un acudiente en la recepción."`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
