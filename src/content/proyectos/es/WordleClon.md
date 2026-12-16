---
route: 'wordleClon'
title: 'wordleClon'
description: 'Clon interactivo de Wordle construido con React, TypeScript y Vite. Incluye validación de palabras con la API de la RAE, animación de giro de celdas y soporte para intentos limitados e ilimitados.'
pubDate: 'Sep 22 2025'
heroImage: 'WordleClon_zvr6di'
githubRepo: 'https://github.com/PC0staS/WordleClon'
demoLink: 'https://wordleClon.pablocostas.dev'
tags: ['React', 'TypeScript']
---

# WordleClon

Clon interactivo del juego Wordle construido con React y TypeScript. El objetivo es adivinar una palabra de cinco letras en un número limitado de intentos, con animaciones y lógica de colores fieles al juego original.

**Demo:** [wordleClon.pablocostas.dev](https://wordleClon.pablocostas.dev) | **Código:** [GitHub](https://github.com/PC0staS/WordleClon)

## Qué hace

WordleClon replica la mecánica principal de Wordle: los jugadores envían palabras de cinco letras y reciben respuestas codificadas por color (verde para posición correcta, amarillo para posición incorrecta y gris para letras ausentes). Implementa la lógica de colores original de Wordle para letras repetidas, marcando primero los verdes y después los amarillos solo si quedan instancias disponibles en la solución.

Las palabras inválidas se validan contra la API de la Real Academia Española (RAE) y provocan una animación de sacudida. Un modal al final de cada partida muestra la definición de la palabra. Los jugadores pueden alternar entre modo de intentos limitados e ilimitados.

## Tech stack

- **Frontend:** React, TypeScript, Vite, TailwindCSS
- **Animación:** framer-motion (giro de celda, rebote de fila, sacudida de entrada)
- **API:** API de la RAE (validación de palabras y definiciones)

## Características clave

- Lógica de colores de Wordle precisa para letras repetidas
- Animación de giro de celdas con revelado escalonado
- Validación de palabras contra el diccionario de la RAE
- Animación de sacudida al enviar una palabra inválida
- Modales de victoria/derrota con la definición de la palabra
- Alternancia entre intentos limitados e ilimitados
