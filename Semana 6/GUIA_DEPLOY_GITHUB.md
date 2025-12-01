# Guia para Subir y Hostear el Proyecto en GitHub Pages

## Paso 1: Instalar angular-cli-ghpages

Primero necesitas instalar la herramienta que nos permite desplegar aplicaciones Angular en GitHub Pages.

```bash
cd mi-sitio-angular
npm install -g angular-cli-ghpages
```

## Paso 2: Construir el Proyecto para Produccion

Construye tu aplicacion Angular en modo produccion. Este comando creara una carpeta `dist` con los archivos optimizados:

```bash
ng build --configuration production --base-href "https://Osoriomtzantonio.github.io/tarjetas_perfil/"
```

**Nota importante:** Reemplaza `Osoriomtzantonio` con tu nombre de usuario de GitHub si es diferente.

El parametro `--base-href` es crucial para que las rutas funcionen correctamente en GitHub Pages.

## Paso 3: Preparar el Repositorio Git

### 3.1 Verificar el estado de Git

```bash
git status
```

### 3.2 Agregar todos los cambios

```bash
git add .
```

### 3.3 Crear un commit

```bash
git commit -m "Add responsive product card component with investigation page

- Implemented TarjetaProductoComponent with mobile-first design
- Created investigation page with full documentation
- Added routing between pages
- Implemented responsive design for mobile, tablet, and desktop
- Added View Encapsulation, RWD vs AWD, and srcset/picture documentation"
```

### 3.4 Subir cambios a GitHub

```bash
git push origin main
```

Si tu rama principal se llama `master` en lugar de `main`, usa:
```bash
git push origin master
```

## Paso 4: Desplegar a GitHub Pages

Una vez que hayas construido el proyecto, despliega a GitHub Pages usando:

```bash
npx angular-cli-ghpages --dir=dist/mi-sitio-angular/browser
```

**Alternativa (si angular-cli-ghpages da problemas):**

```bash
ng build --configuration production --base-href "https://Osoriomtzantonio.github.io/tarjetas_perfil/"
npx angular-cli-ghpages --dir=dist/mi-sitio-angular/browser --no-silent
```

## Paso 5: Verificar el Despliegue

Despues de ejecutar el comando de despliegue:

1. Ve a tu repositorio en GitHub: `https://github.com/Osoriomtzantonio/tarjetas_perfil`
2. Ve a **Settings** (Configuracion)
3. En el menu lateral, busca **Pages**
4. Deberia decir: "Your site is published at `https://Osoriomtzantonio.github.io/tarjetas_perfil/`"

El sitio puede tardar 1-5 minutos en estar disponible la primera vez.

## Paso 6: Acceder a tu Sitio

Una vez desplegado, tu sitio estara disponible en:

```
https://Osoriomtzantonio.github.io/tarjetas_perfil/
```

### Paginas disponibles:
- **Pagina principal:** `https://Osoriomtzantonio.github.io/tarjetas_perfil/`
- **Investigacion:** `https://Osoriomtzantonio.github.io/tarjetas_perfil/investigacion`

## Comandos Resumidos (Flujo Completo)

```bash
# 1. Navegar al proyecto
cd mi-sitio-angular

# 2. Construir para produccion
ng build --configuration production --base-href "https://Osoriomtzantonio.github.io/tarjetas_perfil/"

# 3. Agregar cambios a git
git add .

# 4. Crear commit
git commit -m "Deploy responsive product card component"

# 5. Subir a GitHub
git push origin main

# 6. Desplegar a GitHub Pages
npx angular-cli-ghpages --dir=dist/mi-sitio-angular/browser
```

## Actualizaciones Futuras

Cada vez que hagas cambios al proyecto y quieras actualizar el sitio en GitHub Pages:

```bash
# 1. Hacer tus cambios en el codigo

# 2. Construir de nuevo
ng build --configuration production --base-href "https://Osoriomtzantonio.github.io/tarjetas_perfil/"

# 3. Commit y push
git add .
git commit -m "Descripcion de tus cambios"
git push origin main

# 4. Redesplegar
npx angular-cli-ghpages --dir=dist/mi-sitio-angular/browser
```

## Solucion de Problemas Comunes

### Error: "Failed to load resource: 404"

**Solucion:** Verifica que el `--base-href` sea correcto y coincida con la URL de tu repositorio.

### Error: "Cannot find module"

**Solucion:** Asegurate de haber construido el proyecto antes de desplegar:
```bash
ng build --configuration production --base-href "https://TU_USUARIO.github.io/TU_REPO/"
```

### La pagina muestra en blanco

**Solucion:**
1. Verifica que el `--base-href` termine con `/`
2. Revisa la consola del navegador (F12) para ver errores
3. Asegurate de que la rama `gh-pages` se haya creado correctamente en GitHub

### Rutas no funcionan (Error 404 al refrescar)

**Solucion:** GitHub Pages no soporta SPA routing de manera nativa. Hay dos opciones:

**Opcion 1:** Usar hash location strategy (mas simple)

Edita `src/app/app.config.ts` y agrega:
```typescript
import { provideRouter, withHashLocation } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation()),
    // ... otros providers
  ]
};
```

Esto hara que las URLs tengan un `#`:
- `https://usuario.github.io/repo/#/`
- `https://usuario.github.io/repo/#/investigacion`

**Opcion 2:** Usar 404.html trick (mas elegante pero complejo)

Crear un archivo `404.html` en la carpeta `dist` que redirija a `index.html`.

## Configuracion Adicional (Opcional)

### Agregar un Dominio Personalizado

Si tienes un dominio propio:

1. Ve a Settings > Pages en GitHub
2. En "Custom domain", ingresa tu dominio
3. Configura los DNS de tu dominio para apuntar a GitHub Pages

### Habilitar HTTPS

GitHub Pages habilita HTTPS automaticamente. Asegurate de que la opcion "Enforce HTTPS" este marcada en Settings > Pages.

## Recursos Utiles

- **Documentacion oficial de GitHub Pages:** https://pages.github.com/
- **Angular deployment guide:** https://angular.io/guide/deployment
- **angular-cli-ghpages:** https://github.com/angular-schule/angular-cli-ghpages

## Verificacion Final

Despues del despliegue, verifica:

1. La pagina principal carga correctamente
2. El boton "Ver Investigacion Completa" funciona
3. La pagina de investigacion muestra todo el contenido
4. El boton "Volver a la Demo" funciona
5. El diseno es responsivo en todos los tamanos de pantalla
6. Las imagenes cargan correctamente
7. No hay errores en la consola del navegador (F12)

## Script de Despliegue Automatico (Opcional)

Puedes crear un script para automatizar el proceso. Crea un archivo `deploy.sh`:

```bash
#!/bin/bash

echo "Building Angular app..."
ng build --configuration production --base-href "https://Osoriomtzantonio.github.io/tarjetas_perfil/"

echo "Committing changes..."
git add .
git commit -m "Update: $(date +%Y-%m-%d)"

echo "Pushing to GitHub..."
git push origin main

echo "Deploying to GitHub Pages..."
npx angular-cli-ghpages --dir=dist/mi-sitio-angular/browser

echo "Deployment complete!"
echo "Visit: https://Osoriomtzantonio.github.io/tarjetas_perfil/"
```

Hazlo ejecutable:
```bash
chmod +x deploy.sh
```

Ejecuta cuando quieras desplegar:
```bash
./deploy.sh
```

## Notas Importantes

1. **No commits con archivos grandes:** GitHub tiene un limite de 100MB por archivo
2. **La carpeta `dist` no debe estar en .gitignore** para el despliegue manual, pero angular-cli-ghpages la maneja automaticamente
3. **Tiempo de despliegue:** Puede tomar 1-10 minutos para que los cambios sean visibles
4. **Cache del navegador:** Si no ves cambios, prueba Ctrl+Shift+R (hard refresh)

## Soporte

Si tienes problemas:
1. Revisa los logs del despliegue
2. Verifica la consola del navegador (F12)
3. Revisa la configuracion de GitHub Pages en tu repositorio
4. Asegurate de que la rama `gh-pages` exista y tenga contenido
