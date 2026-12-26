# Eventos de Google Analytics 4

## Estado de recopilación

La aplicación define y valida estos eventos, pero la transmisión real a Google sigue bloqueada. `GA_CONSENT_GRANTED` permanece en `false` en `src/config/analytics.ts`; aceptar cookies no carga GA4 ni genera solicitudes a Google. Los eventos de prueba se emiten únicamente como el evento local `haku:analytics-event` y requieren que `haku_analytics_consent` tenga el valor `granted`.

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
