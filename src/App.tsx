import './index.css'
// Hero eliminado por requerimiento
import { Section } from './components/Section'
import { StepList } from './components/StepList'
// Note: MiniAutoLayout lives in ./components (ensure file exists)
import { MiniAutoLayout } from './components/MiniAutoLayout'
import { MiniTypeScale } from './components/MiniTypeScale'
import { MiniPalette } from './components/MiniPalette'
import { MiniVariants } from './components/MiniVariants'
import { MiniResponsive } from './components/MiniResponsive'
 

function App() {
  return (
    <div className="site">
      {/* Hero eliminado por requerimiento */}

      <Section
        id="intro"
        title="FIGMA TO WEBFLOW"
        description="Aquí aprenderás qué es importante para lograr integrar tus diseños de Figma con Webflow de forma confiable: estructura, auto layout y tokens, con pasos e interacciones simples."
      >
      </Section>

      

      <Section
        id="comencemos"
        title="COMENCEMOS..."
        description="Sigue cada paso. Interactúa con los mini-ejemplos para entender qué debes hacer."
      >
        <StepList
          className="steps--centered"
          steps={[
            {
              title: 'Paso 1 · Auto Layout y estructura',
              body: 'Usa Frames (no Groups). Aplica Auto Layout con paddings/gaps coherentes y nombra capas.',
              details: [
                'Convierte grupos en Frames (Shift+A para Auto Layout).',
                'Dirección clara (Fila/Columna) según el contenido.',
                'Usa gaps en lugar de espaciadores manuales.',
                'Paddings en el Frame padre; evita “autolayouts anidados” innecesarios.',
                'Nombres de capas describiendo rol/semántica (ej. Section/Header/Card).'
              ],
              interaction: 'Mueve la dirección y el gap en la demo para ver cómo se traduce a Flexbox.',
              devnote: 'Permite mapear a flex-direction/gap/padding en Webflow sin capas extra ni estilos manuales.',
              interactive: <MiniAutoLayout />
            },
            {
              title: 'Paso 2 · Tokens tipográficos y espaciado',
              body: 'Define escala tipográfica y unidad base de espaciado (8px).',
              details: [
                'Crea estilos de texto en Figma: H1–H6, Body, Small.',
                'Escala modular: fija base (16px) y ratio (1.2–1.25).',
                'Asigna estilos a todos los textos (evita overrides locales).',
                'Espaciado: usa múltiplos de 8px para gaps y paddings.',
              ],
              interaction: 'Ajusta base/ratio y títulos para fijar reglas claras.',
              devnote: 'Evita tamaños arbitrarios en Webflow y estandariza clases tipográficas y espaciados.',
              interactive: <MiniTypeScale />
            },
            {
              title: 'Paso 3 · Paleta y variables',
              body: 'Crea estilos de color semánticos y consistentes.',
              details: [
                'Usa Variables de Figma (panel Variables) para definir colores: --color-primary, --surface, --text.',
                'Crea “collections” (Light/Dark) si necesitas temas; asigna alias semánticos.',
                'Aplica variables a estilos y componentes (Fill/Stroke/Text).',
                'En Webflow, replica como Variables y/o clases utilitarias (bg-primary, text-primary).',
                'Evita usar hex locales; todo debe referenciar variables/tokens.'
              ],
              interaction: 'Selecciona colores con el picker y comprueba su uso.',
              devnote: 'Facilita variables/clases reusables en Webflow y estados de UI uniformes.',
              interactive: <MiniPalette />
            },
            {
              title: 'Paso 4 · Componentes con propiedades',
              body: 'Modela variantes (primary/ghost) y tamaños (sm/md/lg).',
              details: [
                'Convierte UI repetida en Componentes (Cmd/Ctrl+Alt+K).',
                'Usa “Props” (booleanas/texto/instance swap) para estados y contenidos.',
                'Crea Variants: tamaño (sm/md/lg) y estilo (solid/ghost).',
                'Evita duplicar componentes por estado; usa propiedades.',
              ],
              interaction: 'Cambia variantes/tamaños/disabled en el botón demo.',
              devnote: 'Traduce propiedades a clases y evita duplicación de símbolos y overrides.',
              interactive: <MiniVariants />
            },
            {
              title: 'Paso 5 · Responsive',
              body: 'Valida 375/768/1200 antes de exportar.',
              details: [
                'Configura constraints adecuados (Left/Right, Scale) cuando no uses Auto Layout.',
                'Para grids, valida cómo colapsan columnas en mobile.',
                'Evita tamaños fijos salvo que sea imprescindible.',
                'Comprueba line-height y truncado en títulos largos.'
              ],
              interaction: 'Usa el preview responsive con presets.',
              devnote: 'Reduce ajustes posteriores en breakpoints y acelera QA en Webflow.',
              interactive: <MiniResponsive />
            }
          ]}
        />
        {/* Interacciones visuales eliminadas por requerimiento. Mantener solo texto. */}
      </Section>

      <Section
        id="importacion"
        title="Importación a Webflow"
        description="Usa el plugin oficial “Figma to Webflow” para mapear capas a elementos de Webflow."
      >
        <StepList
          steps={[
            {
              title: 'Instalar el plugin',
              body: 'En Figma: Resources → Plugins → “Figma to Webflow”.',
              devnote: 'Estandariza el flujo de importación y evita recrear estructuras manualmente.'
            },
            {
              title: 'Conectar proyecto',
              body: 'Inicia sesión en Webflow desde el plugin y elige el sitio.',
              devnote: 'Garantiza que los elementos se envíen al destino correcto con permisos adecuados.'
            },
            {
              title: 'Seleccionar frames',
              body: 'Elige el Frame raíz de la página o secciones específicas. Revisa Auto Layout y restricciones.',
              devnote: 'Evita capas huérfanas y asegura jerarquía limpia que Webflow puede interpretar.'
            },
            {
              title: 'Mapeo y envío',
              body: 'El plugin genera estructura base (Divs, Flex/Grid). Ajusta clases y publica en el Designer.',
              devnote: 'Reduce tiempo de maquetación inicial y mantiene consistencia con las reglas definidas.'
            }
          ]}
        />
        {/* Tabla de mapeo eliminada por requerimiento. */}
      </Section>

      

      <Section
        id="checklist"
        title="Checklist y errores comunes"
        description="Evita sorpresas al importar. Pasa por este checklist antes de enviar."
      >
        <StepList
          steps={[
            {
              title: 'Frames, no Groups',
              body: 'Los Groups no mantienen propiedades como Auto Layout correctamente en la exportación.',
              devnote: 'Los Frames conservan configuraciones que mapean 1:1 a Flex/Grid y constraints.'
            },
            {
              title: 'Capas con nombres claros',
              body: 'Facilita el mapeo a clases en Webflow y mejora el mantenimiento.',
              devnote: 'Nombres consistentes se traducen a clases previsibles y evitan confusión en el CMS.'
            },
            {
              title: 'Imágenes preparadas',
              body: 'Rasteriza/optimiza si es necesario. Evita máscaras complejas y recortes invisibles.',
              devnote: 'Disminuye peso y asegura que los recortes sean reproducibles en Webflow.'
            },
            {
              title: 'Auto Layout coherente',
              body: 'Gaps y paddings consistentes, direcciones claras y anchos/altos preferentemente auto.',
              devnote: 'Hace que los breakpoints funcionen sin overrides y facilita ajustes rápidos.'
            }
          ]}
        />
      </Section>

      
      </div>
  )
}

export default App
