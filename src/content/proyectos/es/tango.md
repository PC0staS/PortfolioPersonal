---
route: "tango"
title: "Tango — CLI Declarativa de Testing de API"
description: "Herramienta CLI declarativa para testear APIs. Define flujos HTTP en YAML con encadenamiento de peticiones, captura de datos con JSONPath, aserciones sobre respuestas, ejecución condicional, reintentos con backoff exponencial y autocompletado de shell. Escrita en Go, disponible en Homebrew, Copr y .deb."
pubDate: "2026-04-27"
heroImage: "tango"
githubRepo: "https://github.com/pc0stas/tango"
demoLink: "https://asciinema.org/a/4TUGFXRgmZ16v7HD"
tags: ['Go', 'CLI']
---

# Tango

CLI declarativa de testing de APIs que permite definir flujos HTTP en YAML. Encadena peticiones, captura datos de las respuestas con JSONPath, valida con aserciones, controla el flujo con condiciones y reintenta con backoff exponencial, todo sin escribir una sola línea de código.

**Código:** [GitHub](https://github.com/pc0stas/tango)

## Qué hace

Tango lee una definición de workflow en YAML y la ejecuta paso a paso: cada paso es una petición HTTP con método, URL, cabeceras y cuerpo configurables. Las plantillas resuelven variables desde la configuración, el entorno y las capturas de pasos anteriores. Los pasos pueden depender entre sí de forma explícita o implícita (el parser deduce automáticamente las dependencias a partir de referencias de plantilla y condiciones).

Tras cada petición, las aserciones validan la respuesta: códigos de estado, tiempo de respuesta, contenido del cuerpo y valores JSON mediante JSONPath. Las peticiones fallidas pueden reintentarse con backoff exponencial. Los pasos condicionales usan `run_if` y `skip_if_failed` para controlar el flujo de ejecución. La salida es un resumen limpio en la terminal con el resultado por paso, con opción de volcar el detalle completo de cada petición y respuesta.

Tango se distribuye como un único binario compilado estáticamente y está disponible en Homebrew (macOS), Copr (Fedora/RHEL) y paquetes .deb (Debian/Ubuntu).

## Tech stack

- **Lenguaje:** Go 1.25
- **Framework CLI:** Cobra
- **JSONPath:** gjson (tidwall/gjson)
- **Parseo YAML:** gopkg.in/yaml.v3
- **Distribución:** Homebrew, Fedora Copr, .deb, GitHub Releases (compilación cruzada para 5 plataformas)

## Características clave

- Define workflows completos de API en YAML, sin scripts
- Encadena peticiones con resolución automática de dependencias mediante ordenación topológica (algoritmo de Kahn)
- Captura datos de las respuestas con JSONPath y los reutiliza entre pasos con sintaxis de plantilla
- 15 comparadores de aserciones: estado, cuerpo igual/contiene/coincide, comparaciones JSONPath, cabeceras, tiempo de respuesta
- Ejecución condicional con `run_if` y `skip_if_failed`
- Reintentos con backoff exponencial y número máximo de intentos configurable
- Resolución de plantillas en URLs, cabeceras, cuerpos y valores de aserción (`{{ .var }}`, `{{ steps.X.Y }}`, `{{ env.X }}`)
- Autocompletado de shell para bash, zsh y fish
- Pipeline CI/CD: compilación cruzada, empaquetado .deb, builds RPM en COPR y actualización automática de la fórmula de Homebrew
