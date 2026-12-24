export const VERSION = "0.1.1";

// Tip page, e.g. "https://buymeacoffee.com/usuario". While empty, the beer button is not rendered.
export const DONATE_URL = "";
export const REPO_URL = "https://github.com/edderleonardo/dolarBar";
// Served by GitHub Releases, which counts downloads. LOCAL_ZIP is the same file, read for its hash.
export const DOWNLOAD_URL = `${REPO_URL}/releases/download/v${VERSION}/DolarBar-${VERSION}.zip`;
export const LOCAL_ZIP = `public/dolarbar/DolarBar-${VERSION}.zip`;
export const CONTACT_EMAIL = "hola@edderleonardo.dev";

export const strings = {
  title: "DolarBar: el dólar en tu barra de menú",
  description: "App gratuita para Mac que muestra el tipo de cambio FIX de Banxico en la barra de menú, con conversor y alertas.",
  home: "/es/",
  skip: "Ir al contenido",
  toggle: "Mostrar u ocultar el panel de DolarBar",
  headline: "El dólar, allá arriba.",
  lead: "DolarBar pone el FIX de Banxico en la barra de menú de tu Mac. Clic, y conviertes dólares a pesos o pesos a dólares.",
  download: "Descargar para Mac",
  install: "Cómo instalarla",
  free: "Gratis.",
  meta: `Versión ${VERSION}, para macOS 15 o posterior, Intel y Apple Silicon.`,
  panelLabel: "Demostración del panel de DolarBar",
  dayTitle: "El FIX sale una vez al día. DolarBar sabe a qué hora.",
  fixText: "El FIX es el tipo de cambio oficial de Banxico y sale cada día hábil hacia las 12:00. Mientras no salga el nuevo, ves el último publicado, con su fecha.",
  dayText: "Cada línea es una consulta. El resto del día pregunta cada 30 minutos; desde las 12:00 lo hace cada\u00a05, hasta que Banxico publica o dan las 15:00.",
  dayAlt: "Consultas de 8:00 a 20:00: cada 30 minutos, y cada 5 minutos desde las 12:00 hasta que llega el FIX",
  noon: "12:00, empieza a insistir",
  arrives: "Llega el FIX y se calma",
  dayNote: "Ejemplo con el intervalo de 30 minutos y un FIX publicado a las 12:36.",
  alertsTitle: "«Avísame si pasa de 20.»",
  alertsText: "Pones el umbral y te olvidas. Llega una notificación por cada FIX que lo cumpla, nunca dos por el mismo.",
  alertsAlt: "Ajustes de alertas: avisar si el FIX está por arriba de $20.00 o por abajo de $19.50",
  notesTitle: "Cómo está hecha",
  notesText: "Es una app nativa en Swift 6 y SwiftUI, sin librerías de terceros. La lógica está separada de la interfaz y la cubren 54 tests que corren sin internet.",
  code: "Ver el código",
  notes: [
    ["Dinero exacto", "Los importes usan decimales, no punto flotante, para que los centavos cuadren."],
    ["Hora de CDMX", "La fecha del FIX es la correcta aunque tu Mac esté en otra zona horaria."],
    ["Privada", "Solo se comunica con Banxico. No tiene cuentas ni analítica, y tu token se guarda en tu Mac."],
  ],
  installTitle: "Para instalarla",
  steps: [
    "Abre el .zip y arrastra DolarBar a Aplicaciones.",
    "Ábrela. macOS dirá que no puede verificarla: ve a Ajustes del Sistema → Privacidad y seguridad y elige «Abrir de todos modos».",
    "Consigue tu token gratuito de Banxico y pégalo en los Ajustes de DolarBar.",
  ],
  tokenLink: "Pedir el token en Banxico",
  why: "El aviso aparece porque la app no está notarizada; hacerlo requiere una cuenta de desarrollador de Apple, de 99 dólares al año.",
  checksum: "SHA-256 del .zip",
  closeTitle: "¿Te sirvió?",
  closeFree: "Es gratis.",
  closeDonate: "Si te ahorra tiempo, la siguiente ronda va por tu cuenta.",
  closeNoDonate: "Si algo falla o se te ocurre una mejora, escríbeme.",
  beer: "Invítame una cerveza",
  write: "Escríbeme",
  disclaimer: "Proyecto personal, sin relación con el Banco de México. Datos: Banxico, SIE.",
  by: "Hecha por",
};
