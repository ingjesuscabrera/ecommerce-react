# Ecommerce UI Project

Este proyecto es una tienda online construida con Next.js y Tailwind CSS, inspirada en el diseño original ubicado en el directorio `design/`.
Este proyecto es una tienda online construida con Next.js y Tailwind CSS, inspirada en el diseño y mockups que se encuentran en el directorio [design](design/).
## Descripción

- Interfaz de tienda responsiva con página principal, página de shop, detalles de producto y carrito.
- Interfaz de tienda responsiva con página principal, página de shop, detalle de producto y carrito.
- Navegación dinámica entre categorías y productos.
- Modo móvil optimizado para filtros, menú y presentación de productos.
- Uso de imágenes reales en `public/images/` para que la experiencia visual coincida con el diseño.
## Imágenes de diseño

Las imágenes de referencia usadas para el diseño se encuentran en `design/`:
Las imágenes promocionales y mockups están en el directorio [design](design/) y se muestran abajo. Haz clic en cada imagen para verla en tamaño completo.
- `Cart.jpg`
- [Cart.jpg](design/Cart.jpg)
- [cartmobile.jpg](design/cartmobile.jpg)
- [Category Page.jpg](design/Category%20Page.jpg)
- [Categorymobile.png](design/Categorymobile.png)
- [Filters.png](design/Filters.png)
- [Homepage.jpg](design/Homepage.jpg)
- [Homepagemobile.jpg](design/Homepagemobile.jpg)
- [Product Detail Mobile.jpg](design/Product%20Detail%20Mobile.jpg)
- [Product Detail Page.jpg](design/Product%20Detail%20Page.jpg)
## Uso
Below are quick previews embedded from the `design/` folder:
1. Instala dependencias:
![Homepage preview](design/Homepage.jpg)
![Homepage mobile preview](design/Homepagemobile.jpg)
![Category page preview](design/Category%20Page.jpg)
![Category mobile preview](design/Categorymobile.png)
![Product detail preview](design/Product%20Detail%20Page.jpg)
![Cart preview](design/Cart.jpg)

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run dev
```

3. Abre el proyecto en tu navegador en:

```text
http://localhost:3000
```

## Estructura principal

- `app/page.tsx` - Página de inicio.
- `app/shop/page.tsx` - Página de listado de productos con filtros.
- `app/product/[slug]/page.tsx` - Página de detalle de producto.
- `app/cart/page.tsx` - Página del carrito.
- `app/components/` - Componentes reutilizables como `Header`, `Footer` y `ProductCard`.
- `app/lib/data.ts` - Datos de productos, categorías y rutas de imagen.
- `public/images/` - Imágenes usadas en la tienda.
- `design/` - Mockups y capturas de la UI de diseño.

## Autor

Jesús Cabrera — Programador Fullstack

LinkedIn: https://www.linkedin.com/in/jes%C3%BAs-gregorio-cabrera-marin-09217928/

[Jesús Cabrera — Programador Fullstack](https://www.linkedin.com/in/jes%C3%BAs-gregorio-cabrera-marin-09217928/)
## Notas

- Si quieres usar tus propias imágenes del diseño, colócalas en `public/images/` y actualiza las rutas en `app/lib/data.ts`.
- El proyecto está listo para adaptarse a nuevas categorías y productos con datos estáticos.
