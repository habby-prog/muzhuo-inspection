import type { Metadata } from 'next'
import { SITE_URL } from '../../lib/site'
import { OG_DEFAULT, OG_DEFAULT_IMAGES } from '../../lib/og'

const PATH = '/es/auditoria-de-fabrica'
const TITLE = 'Auditoría de fábrica en China: verificación en sitio | MUZHUO Inspection'
const DESCRIPTION =
  'Auditoría de fábrica en China antes de pagar el anticipo: entidad legal, capacidad real, equipo, sistema de calidad y condiciones de trabajo, con informe fotográfico.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: SITE_URL + PATH,
    languages: { es: SITE_URL + PATH, en: SITE_URL + '/services/factory-audit', 'x-default': SITE_URL + '/services/factory-audit' },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL + PATH,
    siteName: 'Muzhuo Inspection',
    locale: 'es_MX',
    type: 'website',
    images: OG_DEFAULT_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_DEFAULT.url],
  },
}

const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Qué es una auditoría de fábrica?',
    a: 'Es una evaluación en sitio de un proveedor, antes de colocar la orden o de forma periódica si ya trabajas con él. El auditor visita la planta, compara la entidad legal con su licencia, recorre las líneas de producción, revisa equipos, sistema de calidad y personal, fotografía la evidencia y reporta lo que realmente está ahí, no lo que dice la oficina comercial.',
  },
  {
    q: '¿En qué se diferencia de una verificación de proveedor?',
    a: 'Una verificación de proveedor suele confirmar identidad y existencia: la empresa está registrada, la dirección es real y alguien contesta. Una auditoría va más lejos y evalúa capacidad: qué puede producir el sitio, con qué equipo, con qué controles de calidad y con qué capacidad real. La verificación responde si el proveedor existe; la auditoría responde si puede hacer tu pedido.',
  },
  {
    q: '¿Emiten certificados ISO?',
    a: 'No. Observamos y reportamos si existe un sistema de gestión de calidad y si se sigue en la práctica, pero no somos un organismo certificador y no emitimos ISO 9001 ni ningún otro certificado. Si el proveedor afirma tener un certificado, registramos el número, el emisor y si el alcance coincide con lo que realmente produce.',
  },
  {
    q: '¿Pueden auditar a una comercializadora?',
    a: 'Sí, pero el informe tiene que decir con claridad qué se auditó. Una comercializadora puede tener oficina y ninguna línea de producción; en ese caso la auditoría cubre su abastecimiento, el control de sus proveedores y sus arreglos de inspección, y deja constancia de que no se observó manufactura. Si la producción está subcontratada, avísanos al reservar para dirigir la auditoría al sitio correcto.',
  },
  {
    q: '¿Cómo es el informe?',
    a: 'Incluye los datos del sitio, la evidencia de la entidad legal y su licencia, fotos de las instalaciones, las líneas y los equipos, una tabla de hallazgos por sección con cada hallazgo clasificado, y un anexo fotográfico con imágenes fechadas. El informe puede emitirse en chino, en inglés o en ambos idiomas en un mismo documento, para que comprador y proveedor lean la misma evidencia.',
  },
  {
    q: '¿Auditan fuera de China?',
    a: 'No. Por ahora solo realizamos auditorías de fábrica en China continental. Si tu proveedor está fuera de China, este servicio no está disponible.',
  },
]

export default function SpanishFactoryAudit() {
  const pageUrl = `${SITE_URL}${PATH}`
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Auditoría de fábrica',
    name: 'Auditoría de fábrica en China',
    description:
      'Auditoría de fábrica en sitio en China: entidad legal, capacidad de producción, equipo, sistema de calidad y condiciones de trabajo, con informe fotográfico.',
    provider: { '@type': 'Organization', name: 'Muzhuo Inspection', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'China' },
    url: pageUrl,
    offers: { '@type': 'Offer', price: '299', priceCurrency: 'USD' },
  }
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL + '/es' },
      { '@type': 'ListItem', position: 2, name: 'Servicios', item: SITE_URL + '/es' },
      { '@type': 'ListItem', position: 3, name: 'Auditoría de fábrica', item: pageUrl },
    ],
  }

  return (
    <div className="bg-white">
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='es'" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav className="flex mb-8 text-sm text-slate-400" aria-label="Ruta de navegación">
            <ol className="inline-flex items-center space-x-2">
              <li><a href="/es" className="hover:text-white">Inicio</a></li>
              <li><span className="mx-2">/</span></li>
              <li><a href="/es" className="hover:text-white">Servicios</a></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-slate-300">Auditoría de fábrica</li>
            </ol>
          </nav>
          <p className="text-xs uppercase tracking-widest text-primary-300 mb-4">Auditoría · Para importadores en México y Sudamérica</p>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-none">
            Auditoría de fábrica en China
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            Antes de girar el anticipo conviene saber qué hay realmente detrás de la cotización.
            Visitamos la planta, verificamos la entidad, recorremos la línea, revisamos el sistema de
            calidad y fotografiamos la evidencia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="https://wa.me/8616621704642?text=Hola%2C%20necesito%20una%20auditor%C3%ADa%20de%20f%C3%A1brica%20en%20China"
              className="rounded-full bg-[#25D366] px-8 py-4 font-black uppercase tracking-widest text-sm text-slate-900 hover:brightness-95 text-center"
            >
              WhatsApp
            </a>
            <a
              href="/order?service=factory-audit"
              className="rounded-full border border-white/40 px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white/10 text-center"
            >
              Reservar auditoría
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose max-w-none text-slate-700 space-y-6">
            <p className="text-lg leading-8">
              Una auditoría de fábrica es una herramienta de decisión, no un certificado. Responde
              cuatro preguntas concretas: si la empresa existe tal como se describe, si el sitio puede
              producir tu producto en el volumen que necesitas, si los controles de calidad son reales o
              solo están escritos, y en qué te estarías apoyando si colocaras la orden. La salida es
              evidencia —licencia, fotografías, observaciones y hallazgos—, no una opinión.
            </p>

            <h2 className="text-2xl font-bold pt-4">Cuándo conviene auditar</h2>

            <h3 className="text-xl font-bold pt-2">Un proveedor nuevo</h3>
            <p>
              Es el caso más común. Una cotización, un sitio web y unas fotos de producto no son prueba
              de que exista una fábrica. La auditoría antes del primer anticipo separa a un fabricante
              real de una comercializadora con oficina rentada, y te deja una línea base para comparar
              más adelante, cuando el proveedor ya tiene tu dinero y su discurso cambia.
            </p>

            <h3 className="text-xl font-bold pt-2">Un proveedor que ya trabajas</h3>
            <p>
              Los proveedores cambian: se vende equipo, se va personal clave, se abre un segundo taller,
              se empuja volumen a una línea que nunca se diseñó para eso. Una auditoría periódica
              comprueba que el proveedor que calificaste sigue siendo el proveedor del que compras; si
              algo se movió, lo ves antes de que se convierta en un lote rechazado.
            </p>

            <h3 className="text-xl font-bold pt-2">Una auditoría por incidente</h3>
            <p>
              Fallas de calidad repetidas, una caída de precio repentina, un cambio de dirección, un
              subcontratista nuevo o un certificado que no coincide con el producto son razones para
              mirar en lugar de discutir. La auditoría convierte una sospecha en un hallazgo documentado
              que puedes llevar a la mesa de negociación.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué revisamos</h2>

            <h3 className="text-xl font-bold pt-2">1. Entidad legal y titularidad</h3>
            <p>
              Licencia comercial, nombre registrado, dirección, representante legal, capital registrado,
              alcance de actividad y estado operativo. La licencia se fotografía y el nombre de la
              licencia se compara con el de la cotización y con el de la cuenta bancaria. Las
              discrepancias se registran, porque pagarle a una empresa que no es la empresa con la que
              contrataste es un error común y caro. También se anota si el sitio es propio o rentado y
              quién figura como titular.
            </p>

            <h3 className="text-xl font-bold pt-2">2. Instalaciones y capacidad de producción</h3>
            <p>
              Se revisan tamaño, distribución, tenencia del inmueble, espacio de almacén, acceso para
              carga y número de líneas. La capacidad se estima a partir del equipo y del esquema de
              turnos, no del número que aparece en un folleto. Cuando el proveedor declara una capacidad
              que el sitio no soporta, el informe lo dice y muestra con qué base lo concluye.
            </p>

            <h3 className="text-xl font-bold pt-2">3. Equipo y mantenimiento</h3>
            <p>
              Las máquinas se listan por tipo y condición; del equipo clave se revisan registros de
              mantenimiento, calibración cuando aplica, y si realmente está en uso. El equipo detenido o
              desmontado se anota, porque una fábrica que alguna vez tuvo una línea no es una fábrica que
              hoy la opera.
            </p>

            <h3 className="text-xl font-bold pt-2">4. Sistema de calidad e inspección de entrada</h3>
            <p>
              Buscamos un sistema de calidad documentado y, sobre todo, evidencia de que se sigue:
              revisión de material entrante, controles en proceso, registros de inspección final, bitácora
              de defectos, calibración, acciones correctivas y trazabilidad. Una carpeta de
              procedimientos sin registros detrás se reporta exactamente así, como una carpeta.
            </p>

            <h3 className="text-xl font-bold pt-2">5. Personal y procesos clave</h3>
            <p>
              Número de personas por función, si la producción es propia o subcontratada, y cómo se
              ejecutan realmente los procesos clave de tu producto. Cuando un proceso no se puede
              verificar mirando la pieza terminada —soldadura, tratamiento térmico, galvanoplastia,
              torque de ensamble—, la auditoría registra quién lo hace y cómo se controla.
            </p>

            <h3 className="text-xl font-bold pt-2">6. Condiciones de trabajo y entorno</h3>
            <p>
              Se registran las condiciones observables: salidas de emergencia, equipo de protección,
              almacenamiento de químicos, manejo de residuos, iluminación y orden. Es una observación, no
              una certificación de cumplimiento social. Importa porque las condiciones deficientes suelen
              correlacionar con un control de proceso deficiente, y porque tus propios clientes pueden
              preguntarte por ellas.
            </p>

            <h2 className="text-2xl font-bold pt-4">Lo que suele aparecer</h2>
            <p>
              Los hallazgos rara vez son fraude. Casi siempre son brechas entre lo que el proveedor cree
              de su propia operación y lo que muestra el sitio:
            </p>
            <ul className="list-disc pl-8 space-y-2">
              <li><strong>Licencia que no cubre la actividad.</strong> La empresa está registrada, pero el alcance no incluye el proceso que te está vendiendo.</li>
              <li><strong>Sin registros de inspección de entrada.</strong> El material se acepta con la palabra del proveedor, así que un cambio de material es invisible hasta que falla el producto terminado.</li>
              <li><strong>Calibración vencida o inexistente.</strong> El equipo de medición se usa, pero no se puede demostrar que esté bien.</li>
              <li><strong>Capacidad vendida por encima de la línea.</strong> La cartera de pedidos supone un segundo turno o un subcontratista que no existe.</li>
              <li><strong>Subcontratación no declarada.</strong> Un proceso clave sale del sitio y regresa, sin control de entrada al volver.</li>
            </ul>

            <h2 className="text-2xl font-bold pt-4">Cómo se reportan los hallazgos</h2>
            <p>
              Cada hallazgo se clasifica como crítico, mayor o menor, con fotografía y descripción
              factual de lo visto. Los críticos son los que detendrían la colocación de la orden: otra
              entidad legal, ninguna línea para tu producto, una licencia que no cubre la actividad. Los
              mayores afectan capacidad o control y requieren una acción correctiva antes o durante la
              producción. Los menores son mejoras. La clasificación se acuerda al reservar, para que el
              informe responda a tu tolerancia al riesgo y no a la del auditor.
            </p>

            <h2 className="text-2xl font-bold pt-4">El informe</h2>
            <p>
              Contiene datos del sitio y de la entidad, un perfil de la empresa, los hallazgos por
              sección, el anexo fotográfico con imágenes fechadas y un resumen con la conclusión del
              auditor y los límites de lo verificado. Los informes se emiten normalmente dentro de las
              24 horas siguientes a la auditoría y pueden redactarse en chino, en inglés o en ambos
              idiomas en un mismo documento. Las fotos son parte del informe, no decoración: son la
              evidencia detrás de cada hallazgo.
            </p>

            <h2 className="text-2xl font-bold pt-4">Lo que una auditoría no es</h2>
            <p>
              No es una certificación ISO, no es un informe financiero ni de crédito, y no es una prueba
              de producto. No garantiza la calidad futura y no sustituye la inspección previa al embarque
              del pedido real. Tampoco verifica clientes ni historial de exportación más allá de lo que
              el sitio puede mostrar. Si necesitas eso, son revisiones aparte. Decir con claridad hasta
              dónde llega el servicio es parte de hacerlo bien.
            </p>

            <h2 className="text-2xl font-bold pt-4">Dónde auditamos</h2>
            <p>
              En toda China continental, tanto en los corredores industriales principales como en
              provincias más alejadas. No realizamos auditorías fuera de China. Si la producción está
              repartida entre varias plantas, cada sitio se evalúa y se cotiza por separado.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué enviar al reservar</h2>
            <p>
              La auditoría se reserva normalmente con uno a tres días de antelación, para confirmar el
              sitio y asignar al auditor. También atendemos sitios remotos; envía la dirección completa y
              el traslado se confirma en la cotización.
            </p>
            <ul className="list-disc pl-8 space-y-2">
              <li>Nombre registrado, dirección y contacto del proveedor</li>
              <li>El producto y el proceso que piensas comprar, y el volumen esperado</li>
              <li>Cualquier preocupación concreta que quieras que el auditor verifique</li>
              <li>Si el proveedor es fabricante, comercializadora o ambos</li>
              <li>Cualquier lista de verificación o requisito de tu cliente que la auditoría deba seguir</li>
            </ul>

            <div className="bg-primary-50 p-8 rounded-xl border-l-4 border-primary-600 mt-8">
              <h4 className="font-bold mb-2">Detalle del servicio</h4>
              <p className="mb-4">
                Auditoría de fábrica estándar: 299 USD. Varias plantas, seguimiento o programas de
                auditoría se cotizan aparte.
              </p>
              <a
                href="/order?service=factory-audit"
                className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-700"
              >
                Reservar una auditoría
              </a>
            </div>

            <h2 className="text-2xl font-bold pt-8">Preguntas frecuentes</h2>
            <div className="space-y-6">
              {FAQS.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-bold">{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>

            <p className="pt-6">
              Si lo que quieres revisar es la mercancía y no la planta, el servicio es otro:{' '}
              <a href="/es/inspeccion-previa-al-embarque" className="underline hover:text-primary-600">
                inspección previa al embarque
              </a>
              . Y si el lote ya está listo para cargar,{' '}
              <a href="/es/supervision-de-carga" className="underline hover:text-primary-600">
                supervisión de carga
              </a>
              . La auditoría califica al proveedor; la inspección juzga el lote; la supervisión cubre el
              traslado al contenedor.
            </p>

            <p>
              Lectura relacionada:{' '}
              <a href="/blog/auditoria-fabrica-china-12-preguntas-antes-anticipo" className="underline hover:text-primary-600">
                12 preguntas antes de pagar el anticipo
              </a>
              ,{' '}
              <a href="/blog/como-verificar-proveedor-china-cumple-normas-mexicanas" className="underline hover:text-primary-600">
                cómo verificar que un proveedor chino cumple las normas mexicanas
              </a>{' '}
              y{' '}
              <a href="/blog/guia-importacion-china-chile-control-calidad-certificaciones" className="underline hover:text-primary-600">
                guía de control de calidad para importar desde China
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
