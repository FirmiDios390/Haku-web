# Eventos de Google Analytics 4

## Estado de recopilación

GA4 está habilitado para producción en `src/config/analytics.ts`. La etiqueta solo se carga en el origen exacto `https://haku-hostel.com`, con un ID `G-...` válido y después de guardar `haku_analytics_consent=granted`. En localhost y Cloudflare Preview no se carga la etiqueta ni se envían datos. Las pruebas locales usan el evento simulado `haku:analytics-event` y no contactan a Google.

Para observarlos en una sesión de prueba, después de aceptar el aviso se puede registrar una etiqueta simulada:

```js
window.addEventListener("haku:analytics-event", ({ detail }) => console.log(detail));
```

El objeto incluye `name` y `parameters`. No contiene datos personales, fechas, pagos ni contenido del formulario BananaDesk.

## Eventos y parámetros

| Evento | Cuándo se emite | Parámetros adicionales |
| --- | --- | --- |
| `booking_click` | Clic en un CTA de reserva, sin implicar que se completó una reserva. | `button_location` |
| `booking_widget_open` | Al pasar desde las condiciones a la vista del selector BananaDesk. No confirma disponibilidad ni reserva. | `button_location` |
| `booking_external_click` | Clic que abre el enlace externo de reservas, incluido el enlace alternativo del modal. | `button_location` |
| `whatsapp_click` | Clic en un enlace de WhatsApp de recepción. | `button_location` |
| `room_view` | Vista de la página de habitaciones; se emite una vez por visita y, si la persona acepta allí, después de su consentimiento. | — |
| `room_click` | Clic en la acción de disponibilidad de una categoría de habitación. | `room_type`, `button_location` |
| `language_change` | Selección manual de idioma, incluida la pantalla de entrada. | `target_language` |
| `directions_click` | Clic para abrir indicaciones de Google Maps. | `button_location` |
| `instagram_click` | Clic hacia el perfil de Instagram desde un enlace de la web. | `button_location` |

Todos incluyen `page_language` y `source_page`. `source_page` contiene solamente la ruta localizada, sin parámetros de consulta ni fragmentos.

Valores actuales de `button_location`: `header`, `mobile_menu`, `hero`, `rooms`, `room_page`, `room_page_note`, `booking_modal_fallback`, `stay_info`, `services_dialog`, `location_section`, `map_fallback`, `footer` y `final_cta`.

`room_type` usa `shared` o `private`; `target_language` usa `es` o `en`.

## Dimensiones personalizadas configuradas

Estas dimensiones personalizadas están configuradas con alcance **Evento**:

| Nombre visible sugerido | Parámetro de evento |
| --- | --- |
| Idioma de página | `page_language` |
| Página de origen | `source_page` |
| Ubicación del botón | `button_location` |
| Tipo de habitación | `room_type` |
| Idioma de destino | `target_language` |

No hace falta registrar el nombre del evento como dimensión: GA4 lo expone como `event_name`. La propiedad tiene tres eventos clave configurados manualmente; deben interpretarse como interacciones o intención, nunca como reservas confirmadas. Ningún evento de la web verifica que BananaDesk haya completado una reserva.

## Consentimiento, protección y duplicados

El envío exige simultáneamente `GA_COLLECTION_ENABLED === true`, el origen exacto `https://haku-hostel.com`, un ID `G-...` válido y la preferencia guardada `haku_analytics_consent=granted`. La comprobación del origen excluye localhost y Cloudflare Preview, aunque allí se configure una preferencia de aceptación.

La propiedad está configurada para conservar datos de usuario y eventos durante 14 meses, sin reiniciar el periodo por nueva actividad. No se habilitan funciones publicitarias. La medición mejorada se mantiene desactivada; el sitio envía vistas de página manuales y `send_page_view: false` previene el envío automático al cargar la etiqueta. También debe permanecer desactivada la detección de vistas de página basada en cambios del historial del navegador, para evitar duplicados.

Al rechazar o retirar el consentimiento, la interfaz persiste `denied`, el código establece `window['ga-disable-' + GA_MEASUREMENT_ID] = true` antes de actualizar Consent Mode a denegado, bloquea los nuevos eventos y elimina las cookies GA accesibles desde el sitio. La decisión se sincroniza entre pestañas. Al volver a aceptar en el dominio oficial, el flag vuelve a `false` y se actualiza el consentimiento. Una solicitud que ya haya salido del navegador no puede retirarse retroactivamente.

La etiqueta configura `send_page_view: false` y la aplicación emite `page_view` al cambiar de ruta; `lastPageView` evita repetir la vista por rerenders del mismo pathname. La medición mejorada, incluida la observación de cambios del historial, permanece desactivada. Google Signals y la personalización publicitaria permanecen desactivados. No existe evento de reserva confirmada.

## Revisión legal pendiente del responsable

- La empresa confirma que los términos de tratamiento de Google fueron aceptados y la entidad y el contacto principal están registrados. La persona responsable debe conservar constancia y verificar que la aceptación fue realizada por alguien con autoridad.
- El responsable/asesoría debe revisar cómo informar y documentar el flujo internacional de datos desde Perú y confirmar si corresponde comunicarlo al Registro Nacional de Protección de Datos Personales.
- El responsable/asesoría debe validar la aplicación del aviso y consentimiento para visitantes del EEE/Reino Unido y la suficiencia de la información sobre destinatarios, transferencias y derechos.

La obligación de registrar una base o comunicar un flujo depende de la clasificación y circunstancias concretas de HAKU; no se declara resuelta aquí. La autoridad peruana describe la inscripción y comunicación de flujos en [Registro Nacional de Protección de Datos Personales](https://www.gob.pe/8060-inscribir-banco-de-datos-personales-en-el-registro-nacional-de-proteccion-de-datos-personales) y [Flujo transfronterizo](https://www.gob.pe/9253-inscribir-flujo-transfronterizo-de-datos-personales). Estas revisiones son de cumplimiento empresarial, no fallos técnicos de la integración.
