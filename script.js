// Número y mensaje de WhatsApp: cambiá acá y se actualizan todos los botones.
const WHATSAPP_NUMERO = "5491164761074";
const WHATSAPP_MENSAJE = "Hola Espacio Quintino! Quiero consultar disponibilidad para un evento";

const waLink = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;
document.querySelectorAll(".js-wa").forEach((el) => { el.href = waLink; });
