# stvcloud.com

Hoja de vida, proyectos open source y canal de YouTube (@stvcloud). Sitio estático con Astro, bilingüe (español en `/`, inglés en `/en/`), desplegado en Cloudflare (Workers con assets estáticos).

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde editar

| Qué | Archivo |
|---|---|
| CV: resumen, áreas de impacto, experiencia, educación, skills | `src/data/profile.ts` |
| Textos de la interfaz (ES/EN) | `src/i18n/ui.ts` |
| Escena del inicio, caverna y frase de cierre | `src/data/bridges.ts` |
| Proyectos del Panteón y otros repos | `src/data/projects.ts` |
| Diseño (tokens de Demeteo) | `src/styles/global.css` |

Los datos de los repos (lenguaje, estrellas, fecha) vienen de la API de GitHub y los videos del RSS de YouTube; ambos se leen al construir el sitio. Si YouTube no responde tras varios intentos, se usa la última lista publicada en `/videos.json`. El workflow se ejecuta en cada push a `main` y una vez al día.

## Despliegue

El DNS de `stvcloud.com` está en Cloudflare. `wrangler.jsonc` sirve `dist/` y declara `stvcloud.com` y `www.stvcloud.com` como dominios propios: Cloudflare crea los registros y certificados al desplegar.

- **Manual:** `npx wrangler login` una vez, luego `npm run deploy`.
- **Automático:** `.github/workflows/deploy.yml` despliega en cada push a `main` y una vez al día. Necesita los secrets `CLOUDFLARE_API_TOKEN` (plantilla "Edit Cloudflare Workers") y `CLOUDFLARE_ACCOUNT_ID` en el repo de GitHub.
