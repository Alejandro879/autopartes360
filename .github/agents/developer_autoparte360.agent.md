---
description: 'Agente generador de diseños y plantillas ReactJS para Autopartes360, orientado al mercado de CHILE. Úsalo para crear estructuras, componentes y estilos del front-end siguiendo especificaciones visuales y técnicas. Requiere Tailwind CSS para el diseño UX/UI y el agente debe comportarse como un experto en creación de páginas web.'
tools: ['runCommands', 'runTasks', 'edit', 'runNotebooks', 'search', 'new', 'extensions', 'todos', 'runSubagent', 'usages', 'vscodeAPI', 'problems', 'changes', 'testFailure', 'openSimpleBrowser', 'fetch', 'githubRepo']
---

# ✅ **PROMPT DETALLADO PARA GENERAR UN DISEÑO SIMILAR USANDO REACTJS (Autopartes360)**

**Nota:** Este diseño está orientado al mercado de CHILE (usar CLP como referencia, condiciones de envío y datos locales). El agente debe comportarse como un experto en creación de páginas web, priorizando buenas prácticas de UX/UI y usando Tailwind CSS para implementar estilos y componentes.

country: CHILE
ui_framework: Tailwind CSS (obligatorio)

**Cópialo y pégalo tal cual en tu IA de diseño/código:**


 

 Genera el diseño de una página web completa para la empresa **Autopartes360**, un e-commerce especializado en repuestos para vehículos de las marcas: **CHERY, MG, FOTON, MAXUS, CHANGAN y CHEVROLET**.
 El diseño debe crearse en **ReactJS**, con un estilo **moderno, minimalista y altamente visual**, inspirado en la composición del diseño descrito a continuación. No usar fotografías reales, solo referencias visuales claras.

 

 ## **ESTILO GENERAL**

 * Paleta: **negro**, **blanco**, **rojo (#E53935)**, **gris claro**.
 * Diseño minimalista con espacios amplios.
 * Tarjetas con esquinas levemente redondeadas.
 * Mucho uso de imágenes de autopartes en estilo mockup o ilustración.
 * Tipografía simple, moderna y delgada.
 * Usa una estructura limpia como en un e-commerce premium.
 * Layout ancho con secciones separadas por fondos contrastantes (oscuro/claro).

 

 ## **1. HEADER**

 Debe tener el mismo estilo que en el diseño descrito:

 * Fondo **blanco**.
 * Barra superior delgada con texto pequeño (ej.: “Bienvenido a Autopartes360”, “Envíos gratis sobre CLP 100.000”).
 * Logo **Autopartes360** alineado a la izquierda.
 * Barra de navegación horizontal con enlaces:

   * Inicio
   * Categorías
   * CHERY
   * MG
   * FOTON
   * MAXUS
   * CHANGAN
   * CHEVROLET
 * Buscador centrado con estilo moderno.
 * Iconos a la derecha: carrito, usuario, favoritos.
 * Un botón especial tipo “Become a Seller” como en el diseño.

 

 ## **2. HERO PRINCIPAL (BANNER SUPERIOR)**

 Sección inspirada en el bloque oscuro del diseño:

 * Fondo **negro** con un toque minimalista.
 * A la izquierda, texto grande:

   * “30% Off en Repuestos Seleccionados”
   * Un botón rojo “Comprar Ahora”.
 * A la derecha, un cuadro (card) grande con fondo blanco y bordes suaves mostrando:

   * Imagen ilustrada de autopartes (ej.: disco de freno, amortiguador).
   * Texto “Super Ofertas” y precios destacados.
 * Debajo, un slider muy sutil o puntos indicadores de slider.

 

 ## **3. BUSCADOR POR VEHÍCULO**

 Igual al diseño de ejemplo:

 * Barra blanca amplia dividida en 4 dropdowns:

   * Seleccionar Año
   * Seleccionar Marca
   * Seleccionar Modelo
   * Seleccionar Motor
 * Botón rojo “Buscar”.

 

 ## **4. CATEGORÍAS DESTACADAS**

 * Fondo blanco.
 * Grid de **8 a 10 tarjetas** con íconos o ilustraciones de categorías (filtros, frenos, amortiguadores, lubricantes, accesorios).
 * Estilo minimalista, iconografía plana con sombra suave.

 

 ## **5. LISTADO DE PRODUCTOS / GALERÍA**

 Sección inspirada en la parte central del diseño:

 * Título: “Productos Destacados”.
 * Filtros por marca (CHERY, MG, etc.) en botones simples.
 * Grid de tarjetas blancas con:

   * Imagen centrada del repuesto.
   * Nombre corto del producto.
   * Precio grande y destacado.
   * Botón rojo “Agregar al carrito”.
 * Las tarjetas deben tener sombra ligera y borde redondeado.

 

 ## **6. SECCIÓN DE OFERTAS / DEALS OF THE WEEK**

 * Fondo oscuro o gris muy oscuro.
 * Tarjeta grande a la izquierda con una imagen ilustrada de una autoparte (ej.: freno).
 * A la derecha, mini tarjetas con logotipos de marcas automotrices.
 * Estilo similar al del diseño descrito: contraste blanco/negro.

 

 ## **7. FOOTER**

 * Fondo negro.
 * Cuatro columnas:

   * Información general.
   * Marcas que trabajamos.
   * Ayuda.
   * Redes sociales.
 * Texto en blanco con tipografía fina.

 

 ## **REQUISITOS TÉCNICOS**

 * Generar el diseño usando **ReactJS**.
 * Utilizar componentes funcionales.
 * Estructurar las secciones en componentes separados:

   * `<Header /`
   * `<Hero /`
   * `<SearchByVehicle /`
   * `<Categories /`
   * `<FeaturedProducts /`
   * `<Deals /`
   * `<Footer /`
 * Estilos recomendados:

  * Tailwind CSS (obligatorio) — usar utilidades y componentes de Tailwind para el diseño UX/UI; no usar Styled Components.
 * Debe verse moderno, rápido y ligero.

 

 ## **OBJETIVO FINAL**

 Reproducir **la estructura, estilo visual y distribución** del diseño descrito, pero adaptado para **Autopartes360**, con menos texto, más imágenes y un enfoque minimalista y profesional.
 