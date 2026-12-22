# stvcloud.com

Hoja de vida, proyectos open source y canal de YouTube (@stvcloud). Sitio estático con Astro, bilingüe (español en `/`, inglés en `/en/`), desplegado en GitHub Pages.

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde editar

| Qué | Archivo |
|---|---|
| CV: resumen, experiencia, educación, skills | `src/data/profile.ts` |
| Repos destacados y proyectos privados (GitLab) | `src/data/projects.ts` |
| Textos de la interfaz (ES/EN) | `src/i18n/ui.ts` |
| Diseño, incluido el del PDF (`@media print`) | `src/styles/global.css` |

Los datos de los repos (lenguaje, estrellas, fecha) vienen de la API de GitHub y los videos del RSS de YouTube; ambos se leen al construir el sitio. El workflow se ejecuta en cada push a `main` y una vez al día.

## Despliegue

1. En el repo, ve a Settings → Pages → Source y elige **GitHub Actions**.
2. Custom domain: `stvcloud.com` (el archivo `public/CNAME` ya lo incluye). Activa **Enforce HTTPS**.
3. DNS en HostGator: cuatro registros `A` para `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`, más un `CNAME` para `www` → `stevenyepes.github.io`.
