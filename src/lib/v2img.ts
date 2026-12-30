/** Photos de /public/v2 : une version WebP de 640 px accompagne chaque JPEG d'au moins 700 px de large. */
export const v2src = (file: string) => `/v2/${file}`;

/** Attributs src / srcSet / sizes pour servir la version légère quand l'image est affichée en petit. */
export const v2img = (file: string, sizes: string, fullWidth = 1280) =>
  file.endsWith(".jpg")
    ? { src: v2src(file), srcSet: `/v2/${file.slice(0, -4)}-640.webp 640w, /v2/${file} ${fullWidth}w`, sizes }
    : { src: v2src(file) };
