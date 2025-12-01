# Semana 6: Componente Tarjeta de Producto Responsivo en Angular

## Descripcion del Proyecto

Este proyecto implementa un componente de tarjeta de producto completamente responsivo en Angular que se adapta de manera fluida a diferentes tamanos de pantalla (movil, tableta y escritorio) utilizando estilos por componente, media queries y patrones de diseno adaptativo.

## Objetivos Cumplidos

- Investigacion y comprension de View Encapsulation en Angular
- Implementacion de patrones de diseno adaptativo (Responsive Web Design)
- Creacion de un componente con estilos encapsulados
- Uso de Media Queries para diferentes breakpoints
- Implementacion de imagenes responsivas con object-fit

## Estructura del Proyecto

```
Semana 6/
├── DOCUMENTACION.md           # Investigacion teorica completa
├── README.md                  # Este archivo
└── ../mi-sitio-angular/
    └── src/app/tarjeta-producto/
        ├── tarjeta-producto.ts      # Componente TypeScript
        ├── tarjeta-producto.html    # Template HTML
        └── tarjeta-producto.css     # Estilos responsivos
```

## Caracteristicas del Componente

### TarjetaProductoComponent

El componente muestra la siguiente informacion:

1. **Titulo del Producto**: Nombre descriptivo del producto
2. **Descripcion Corta**: Detalles breves del producto
3. **Precio**: Precio formateado en dolares
4. **Imagen del Producto**: Imagen responsiva que nunca se distorsiona
5. **Boton "Anadir al Carrito"**: Interaccion con el usuario

### Encapsulacion de Estilos

El componente utiliza `ViewEncapsulation.Emulated` (modo por defecto de Angular) que:
- Aisla los estilos del componente
- Previene conflictos con otros componentes
- Permite que los estilos globales influyan con mayor especificidad

## Diseno Responsivo Implementado

### Mobile First (< 600px)

- Layout vertical: imagen arriba, contenido abajo
- Ancho: 90% del contenedor
- Imagen: altura fija de 250px
- Padding: 20px
- Fuente del titulo: 1.5rem
- Fuente del precio: 1.8rem

```css
.tarjeta-producto {
  flex-direction: column;
  width: 90%;
}
```

### Vista Tablet (600px - 992px)

- Layout horizontal: imagen (40%) + contenido (60%)
- Ancho: 85% del contenedor
- Max-width: 750px
- Imagen: altura minima 300px
- Padding: 24px
- Fuente del titulo: 1.6rem
- Fuente del precio: 2rem

```css
@media (min-width: 600px) and (max-width: 992px) {
  .tarjeta-producto {
    flex-direction: row;
    width: 85%;
    max-width: 750px;
  }

  .imagen-contenedor {
    width: 40%;
  }

  .contenido {
    width: 60%;
  }
}
```

### Vista Desktop (> 992px)

- Layout horizontal mantenido
- Ancho: 80% del contenedor
- Max-width: 1000px
- Imagen: altura minima 350px
- Padding: 32px
- Fuente del titulo: 2rem
- Fuente del precio: 2.2rem

```css
@media (min-width: 993px) {
  .tarjeta-producto {
    flex-direction: row;
    width: 80%;
    max-width: 1000px;
  }
}
```

### Vista Extra Large (> 1400px)

- Max-width: 1200px
- Imagen: altura minima 400px
- Padding: 40px
- Fuente del titulo: 2.3rem
- Fuente del precio: 2.5rem

## Imagenes Responsivas

### Implementacion CSS

```css
.producto-imagen {
  width: 100%;
  height: 100%;
  object-fit: cover;        /* Nunca se distorsiona */
  object-position: center;  /* Centrada */
  display: block;
}
```

**Propiedades clave:**

- `object-fit: cover`: La imagen cubre todo el contenedor sin distorsionarse
- `object-position: center`: La imagen se centra en el contenedor
- `width: 100%` y `height: 100%`: Ocupa todo el espacio disponible

### Efectos Visuales

1. **Hover en la tarjeta**: Se eleva 5px con sombra aumentada
2. **Hover en la imagen**: Zoom suave del 5%
3. **Hover en el boton**: Cambio de color y escala
4. **Transiciones**: Todas las animaciones son suaves (0.3s ease)

## Como Ejecutar el Proyecto

### Prerequisitos

- Node.js (version 18 o superior)
- npm o yarn
- Angular CLI

### Pasos

1. Navegar al directorio del proyecto Angular:
```bash
cd mi-sitio-angular
```

2. Instalar dependencias (si es necesario):
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm start
```

4. Abrir el navegador en:
```
http://localhost:4200/
```

### Probar la Responsividad

1. Abrir las DevTools del navegador (F12)
2. Activar el modo de dispositivo (Ctrl+Shift+M o Cmd+Shift+M)
3. Probar diferentes tamanos:
   - iPhone SE (375px) - Vista movil
   - iPad (768px) - Vista tablet
   - Desktop (1024px+) - Vista escritorio

## Tecnologias Utilizadas

- **Angular 19**: Framework principal
- **TypeScript**: Lenguaje de programacion
- **CSS3**: Estilos y media queries
- **HTML5**: Estructura semantica
- **Flexbox**: Sistema de layout

## Patrones de Diseno Aplicados

### Responsive Web Design (RWD)

El componente sigue los principios de RWD:

1. **Mobile First**: Diseno base para movil, expandido para pantallas mayores
2. **Unidades Relativas**: Uso de %, rem, vh
3. **Media Queries**: Adaptacion segun ancho de pantalla
4. **Imagenes Flexibles**: object-fit para adaptacion
5. **Layout Fluido**: Flexbox para distribucion flexible

### View Encapsulation

- Estilos aislados por componente
- Sin contaminacion de estilos globales
- Facilita el mantenimiento y reutilizacion

## Breakpoints Utilizados

| Dispositivo | Rango de Ancho | Breakpoint CSS |
|-------------|----------------|----------------|
| Movil       | < 600px        | Estilos base (sin media query) |
| Tablet      | 600px - 992px  | `@media (min-width: 600px) and (max-width: 992px)` |
| Desktop     | > 992px        | `@media (min-width: 993px)` |
| Extra Large | > 1400px       | `@media (min-width: 1400px)` |

## Mejoras Implementadas

1. **Accesibilidad**: Atributos alt en imagenes, tamanos de fuente legibles
2. **Rendimiento**: Transiciones CSS optimizadas
3. **UX**: Efectos hover intuitivos, feedback visual
4. **Mantenibilidad**: Codigo comentado, estructura clara

## Posibles Extensiones (Bonus)

Para mejorar aun mas el componente, se podrian implementar:

1. **srcset y picture**: Para servir imagenes optimizadas segun resolucion
```html
<img [src]="imagenUrl"
     srcset="imagen-480w.jpg 480w,
             imagen-768w.jpg 768w,
             imagen-1200w.jpg 1200w"
     sizes="(max-width: 600px) 480px,
            (max-width: 992px) 768px,
            1200px"
     [alt]="titulo">
```

2. **Lazy Loading**: Carga diferida de imagenes
```html
<img [src]="imagenUrl" loading="lazy" [alt]="titulo">
```

3. **WebP con fallback**: Formatos modernos de imagen
```html
<picture>
  <source type="image/webp" srcset="imagen.webp">
  <img [src]="imagenUrl" [alt]="titulo">
</picture>
```

## Documentacion Adicional

Para informacion detallada sobre la investigacion teorica, consultar:
- **DOCUMENTACION.md**: Investigacion completa sobre View Encapsulation, RWD vs AWD, y tecnicas avanzadas de imagenes responsivas

## Autor

Proyecto desarrollado para Semana 6 - Frontend Development

## Licencia

Proyecto educativo - Libre uso para aprendizaje
