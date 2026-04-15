# Panel de Sorteo

Aplicacion web simple para registrar compradores de numeros, asignarles posiciones dentro de un tablero y mantener un estado visual del sorteo desde una interfaz clara y responsive.

Es un proyecto personal de practica, pensado para ejecucion local, pero desarrollado con criterios de organizacion, legibilidad y evolucion progresiva hacia una solucion mas completa.

## Objetivo

El sistema permite:

- registrar compradores mediante un nombre valido
- abrir un tablero modal para asignar numeros disponibles
- editar registros existentes
- seleccionar y eliminar registros de forma controlada
- descargar o compartir el estado actual del tablero en formato imagen

## Stack Tecnologico

La version actual utiliza:

- `HTML5`
- `CSS3`
- `JavaScript ES6+`
- `localStorage` como persistencia simulada

Como linea de arquitectura prevista en el proyecto:

- `NestJS` para backend
- `MySQL` para persistencia real

## Arquitectura Actual

La aplicacion sigue una estructura liviana y directa:

- `index.html`: estructura principal de la interfaz
- `client/src/index.css`: sistema visual, componentes, estados y responsividad
- `client/src/index.js`: logica del frontend, renderizado, validaciones, mock de datos y eventos

El estado se maneja desde un objeto central en JavaScript, con renderizado controlado por funciones especificas para mantener el flujo simple y entendible.

## Criterios del Proyecto

Este trabajo prioriza:

- claridad visual y experiencia de usuario
- codigo legible y modular dentro de una app pequena
- validaciones basicas del lado cliente
- nomenclatura consistente y orden por secciones
- capacidad de evolucionar desde mock local a arquitectura full stack

## Uso de Agentes LLM

El proyecto tambien sirve como ejercicio de adaptacion de trabajo asistido por agentes LLM.

Se aplicaron agentes e instrucciones orientadas a:

- mejorar decisiones de UI/UX
- reforzar estructura y mantenibilidad
- iterar mas rapido sobre feedback funcional
- mantener foco en buenas practicas sin sobredisenar una app basica

El objetivo no fue delegar el criterio tecnico, sino usar asistencia para acelerar una implementacion mas ordenada y consistente.

## Estado del Proyecto

Actualmente esta orientado a una demostracion local funcional, con datos simulados y una interfaz lista para pruebas manuales.

Es una base valida para:

- mostrar criterio de construccion frontend
- presentar un flujo CRUD simple
- evolucionar a una API real con autenticacion y base de datos

## Ejecucion

Para esta version basica no se requiere instalacion compleja.

Solo hace falta abrir `index.html` en un navegador moderno desde el entorno local del proyecto.

## Nota

Este repositorio representa una practica tecnica personal con enfoque pragmatico: resolver un caso pequeno de forma clara, prolija y preparada para crecer.
