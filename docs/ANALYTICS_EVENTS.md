# Eventos de Google Analytics 4

## Estado de recopilación

La aplicación define y valida estos eventos, pero la transmisión real a Google sigue bloqueada. `GA_COLLECTION_ENABLED` permanece en `false` en `src/config/analytics.ts`; aceptar cookies no carga GA4 ni genera solicitudes a Google. Los eventos de prueba se emiten únicamente como el evento local `haku:analytics-event` y requieren que `haku_analytics_consent` tenga el valor `granted`.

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

## Dimensiones personalizadas futuras

Cuando se apruebe activar GA4, crear estas dimensiones personalizadas con alcance **Evento**:

| Nombre visible sugerido | Parámetro de evento |
| --- | --- |
| Idioma de página | `page_language` |
| Página de origen | `source_page` |
| Ubicación del botón | `button_location` |
| Tipo de habitación | `room_type` |
| Idioma de destino | `target_language` |

No hace falta registrar el nombre del evento como dimensión: GA4 lo expone como `event_name`. Los nombres de eventos de esta lista no deben configurarse como conversiones de reserva. En particular, `booking_click` y `booking_widget_open` representan interacciones previas y nunca reservas confirmadas.

## Compuertas de activación

El envío real exige simultáneamente `GA_COLLECTION_ENABLED === true`, el origen exacto `https://haku-hostel.com`, un ID `G-...` válido y la preferencia guardada `haku_analytics_consent=granted`. La recopilación permanece bloqueada en localhost y en Cloudflare Preview por el origen exacto y por el interruptor manual, que sigue en `false`.

La propiedad está configurada para conservar datos de usuario y eventos durante 14 meses, sin reiniciar el periodo por nueva actividad. No se habilitan funciones publicitarias. La medición mejorada se mantiene desactivada; el sitio envía vistas de página manuales y `send_page_view: false` previene el envío automático al cargar la etiqueta. También debe permanecer desactivada la detección de vistas de página basada en cambios del historial del navegador, para evitar duplicados.

Al rechazar o retirar el consentimiento, la interfaz persiste `denied`, el código establece `window['ga-disable-' + GA_MEASUREMENT_ID] = true` antes de actualizar Consent Mode a denegado, bloquea los nuevos eventos y elimina las cookies GA accesibles desde el sitio. Al volver a aceptar, y solo si la compuerta de producción está abierta y el origen es exacto, el flag vuelve a `false` y se actualiza el consentimiento. Una solicitud que ya haya salido del navegador no puede retirarse retroactivamente.

## Confirmaciones humanas previas a la activación

- Confirmar con asesoría legal que se aceptaron los términos de tratamiento de Google aplicables a la propiedad, quién tiene autoridad para aceptarlos y qué entidad de Google recibirá/procesará los datos.
- Confirmar la información y el mecanismo aplicables a la transferencia internacional de datos desde Perú, y si corresponde comunicar el flujo en el Registro Nacional de Protección de Datos Personales.
- Confirmar con asesoría que el aviso, el consentimiento previo y su retirada cubren las reglas aplicables a visitantes del EEE/Reino Unido, además de la Ley peruana de Protección de Datos Personales.

La obligación de registrar una base o comunicar un flujo depende de la clasificación y circunstancias concretas de HAKU; no se declara resuelta aquí. La autoridad peruana describe la inscripción y comunicación de flujos en [Registro Nacional de Protección de Datos Personales](https://www.gob.pe/8060-inscribir-banco-de-datos-personales-en-el-registro-nacional-de-proteccion-de-datos-personales) y [Flujo transfronterizo](https://www.gob.pe/9253-inscribir-flujo-transfronterizo-de-datos-personales). La aceptación de condiciones y las decisiones legales son responsabilidad de una persona autorizada; el código no puede verificarlas.
