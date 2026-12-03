# PersonalWallet

Aplicación web desarrollada con Angular para controlar las finanzas personales: registra ingresos y gastos, vigila un presupuesto mensual y analiza tu situación económica con gráficas.

[Ver Demo en Vivo](https://ilopezgonzalez.github.io/PersonalWallet/)

> **Aviso:** Proyecto con fines exclusivamente educativos y de demostración. Los datos no se guardan: al recargar la página se pierden los cambios y vuelven los movimientos de ejemplo. No sustituye a una herramienta de contabilidad ni al asesoramiento financiero profesional.

## Características principales

- **Resumen económico:** total de ingresos, total de gastos y balance actualizados al momento.
- **Registro de movimientos:** alta de ingresos y gastos con concepto y cantidad.
- **Edición rápida:** modificación del concepto o la cantidad con doble clic (o Enter) sobre el historial.
- **Eliminación con deshacer:** posibilidad de recuperar un movimiento recién borrado desde la notificación.
- **Presupuesto mensual:** límite de gasto configurable, barra de progreso y aviso al acercarse (75 %) o superarlo. Se compara con el total de gastos registrados, ya que los movimientos no tienen fecha.
- **Gráficas:** gráfico de barras y gráfico circular de los movimientos.
- **Filtros, búsqueda y orden:** filtrado por ingresos o gastos, búsqueda por concepto sin distinguir mayúsculas ni tildes y orden por más recientes, mayor o menor importe.
- **Modo oscuro:** cambio entre tema claro y oscuro.
- **Diseño responsive:** adaptado tanto a escritorio como a dispositivos móviles.

## Tecnologías utilizadas

- **Framework:** Angular
- **Lenguaje:** TypeScript
- **Estilos:** CSS3 y Bootstrap
- **Gráficas:** Chart.js
- **Tipografía:** Plus Jakarta Sans (Google Fonts)
- **Despliegue:** GitHub Pages
- **Asistencia al desarrollo:** Claude Code (Anthropic)

## Instalación y uso local

Para ejecutar este proyecto en tu máquina local necesitas tener instalado [Node.js](https://nodejs.org/) (versión 22.22.3 o superior de la rama 22, 24.15 o superior de la rama 24, o 26 en adelante). Angular CLI se instala junto con las dependencias del proyecto.

1. Clona el repositorio:

   ```bash
   git clone https://github.com/ilopezgonzalez/PersonalWallet.git
   ```

2. Entra en la carpeta del proyecto:

   ```bash
   cd PersonalWallet
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Arranca el servidor de desarrollo:

   ```bash
   npm start
   ```

5. Abre http://localhost:4200/ en el navegador.

## Despliegue

La aplicación se publica en GitHub Pages de forma manual con el siguiente comando, que la compila y sube el resultado mediante `angular-cli-ghpages`:

```bash
npm run deploy
```

## Autor y licencia

© 2026 José Ignacio López González.

El código de este proyecto se distribuye bajo la [licencia MIT](LICENSE).
