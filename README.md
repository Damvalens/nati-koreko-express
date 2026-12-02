# Invitación para Nati

Invitación casual para cenar tteokbokki en **Koreko Express, Luque**. HTML, CSS y JavaScript sin dependencias de compilación. Diseño adaptable al celular, selección de fecha y hora, nota opcional, confirmación por correo y descarga de calendario `.ics`.

## Vista previa

Desde esta carpeta:

```sh
python -m http.server 4173 --directory dist
```

Abrir http://localhost:4173. Para probar el formulario, usar un servidor HTTP; no abrir el HTML con `file://`.

## Subir a GitHub

Crear un repositorio vacío en GitHub y subir el contenido completo de esta carpeta. Si usás Git:

```sh
git add .
git commit -m "Crear invitación para Nati"
git branch -M main
git remote add github https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u github main
```

La carpeta ya puede contener un repositorio Git inicializado por Sites. El remoto `github` permite conservar cualquier remoto existente.

## Publicar con GitHub Pages

En el repositorio, entrar a **Settings → Pages → Build and deployment → Source → GitHub Actions**. El workflow incluido publica `dist/` en cada push a `main`; también se puede ejecutar manualmente desde Actions. Las rutas relativas funcionan incluso si el sitio vive bajo el nombre del repositorio.

## Activar el correo

El formulario usa [FormSubmit](https://formsubmit.co/) y envía las respuestas a **celso.abente16@gmail.com**. No requiere claves privadas en el código.

1. Publicar el sitio y enviar una respuesta de prueba claramente identificada como prueba.
2. Revisar la bandeja de entrada y spam de Celso; FormSubmit solicita activar el formulario la primera vez.
3. Confirmar la activación y volver a probar antes de compartir la invitación.

El mensaje de éxito indica que FormSubmit aceptó la solicitud, no que el correo llegó a la bandeja de entrada. Sin activación no se garantiza la entrega. El formulario comunica errores de red y conserva los datos para reintentar. El correo del destinatario es visible en el código del sitio estático. No se guardan respuestas en el repositorio.

## Personalización

- `dist/index.html`: textos, restaurante y horarios propuestos.
- `dist/style.css`: colores, diseño e ilustración.
- `dist/app.js`: destinatario, envío y archivo de calendario.

Los horarios son propuestas para coordinar, no disponibilidad confirmada del restaurante. La invitación no realiza una reserva comercial. El calendario usa la hora de Paraguay (UTC−03:00) y una duración estimada de dos horas. Google Fonts es opcional: hay fuentes de respaldo.

`.openai/hosting.json` identifica la publicación de Sites; no es necesario para GitHub Pages. No contiene credenciales.
