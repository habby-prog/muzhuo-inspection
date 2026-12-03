import type { Metadata } from 'next'
import { SITE_URL } from '../../lib/site'
import { OG_DEFAULT, OG_DEFAULT_IMAGES } from '../../lib/og'

const PATH = '/es/inspeccion-previa-al-embarque'
const TITLE = 'Inspección previa al embarque en China (PSI) | MUZHUO Inspection'
const DESCRIPTION =
  'Inspección previa al embarque en China: muestreo AQL, revisión en fábrica e informe con fotos fechadas antes de que la carga se embarque.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: SITE_URL + PATH,
    languages: { es: SITE_URL + PATH, en: SITE_URL + '/services/psi', 'x-default': SITE_URL + '/services/psi' },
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
    q: '¿Qué es una inspección previa al embarque?',
    a: 'Es una revisión en la fábrica de la mercancía ya terminada, antes de que se empaque para el envío o se cargue el contenedor. El inspector saca una muestra con un plan AQL, revisa cantidad, acabados, función, medidas, embalaje y etiquetas, fotografía lo que encuentra y emite un informe con el que puedes liberar el pago, pedir una corrección o rechazar el lote.',
  },
  {
    q: '¿Cuándo conviene pedirla?',
    a: 'Cuando la producción está terminada y al menos el 80% de la mercancía está embalada. Si se inspecciona antes, se está juzgando un lote a medias; si se inspecciona después de cargar, las únicas salidas que quedan son el reclamo y el descuento. En la práctica se reserva con uno a tres días de antelación sobre la fecha prevista de carga.',
  },
  {
    q: '¿Revisan todas las piezas?',
    a: 'Normalmente no. La PSI es una inspección por muestreo: el tamaño de muestra y los números de aceptación y rechazo salen del tamaño del lote y del nivel de inspección que elijas, siguiendo ISO 2859-1 / ANSI/ASQ Z1.4. Para defectos concretos, o en productos de alto valor o críticos para la seguridad, se puede acordar una revisión al 100% de características específicas al momento de reservar, y se cotiza aparte.',
  },
  {
    q: '¿Pueden inspeccionar con mi propia lista de verificación?',
    a: 'Sí. Antes de la fecha de inspección envíanos la especificación, las fotos de la muestra aprobada, el packing list y cualquier lista de verificación de tu cliente. El plan de inspección se arma sobre tus requisitos y tu clasificación de defectos, no sobre una lista genérica. Si tu documento está solo en español, trabajamos desde esa versión y traducimos los hallazgos en el informe.',
  },
  {
    q: '¿El informe viene en español?',
    a: 'El informe se emite con evidencia fotográfica y puede redactarse en chino, en inglés o en ambos idiomas en el mismo documento. Para compradores en México y Sudamérica lo habitual es inglés con resumen en español, o bilingüe si el proveedor también tiene que leerlo. Los informes se emiten normalmente dentro de las 24 horas siguientes a la inspección.',
  },
  {
    q: '¿Inspeccionan fuera de China?',
    a: 'No. Por ahora solo inspeccionamos en China continental, en cualquier provincia. Si tu proveedor está en China, podemos ir a la planta; si la mercancía ya salió del país, este servicio no aplica.',
  },
]

export default function SpanishPSI() {
  const pageUrl = `${SITE_URL}${PATH}`
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Inspección previa al embarque',
    name: 'Inspección previa al embarque en China (PSI)',
    description:
      'Inspección previa al embarque en China con muestreo AQL, evidencia fotográfica e informe en chino, inglés o español.',
    provider: { '@type': 'Organization', name: 'Muzhuo Inspection', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'China' },
    url: pageUrl,
    offers: { '@type': 'Offer', price: '199', priceCurrency: 'USD' },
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
      { '@type': 'ListItem', position: 3, name: 'Inspección previa al embarque', item: pageUrl },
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
              <li className="text-slate-300">Inspección previa al embarque</li>
            </ol>
          </nav>
          <p className="text-xs uppercase tracking-widest text-primary-300 mb-4">PSI · Para importadores en México y Sudamérica</p>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-none">
            Inspección previa al embarque en China
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            La PSI es el último punto en el que un lote malo todavía es un problema de fábrica y no un
            reclamo de carga. Revisamos en planta, contra tu especificación y con un plan de muestreo
            AQL, y te entregamos un informe con fotos antes de que la mercancía se embarque.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="https://wa.me/8616621704642?text=Hola%2C%20necesito%20una%20inspecci%C3%B3n%20previa%20al%20embarque"
              className="rounded-full bg-[#25D366] px-8 py-4 font-black uppercase tracking-widest text-sm text-slate-900 hover:brightness-95 text-center"
            >
              WhatsApp
            </a>
            <a
              href="/sample-report"
              className="rounded-full border border-white/40 px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white/10 text-center"
            >
              Ver informe de muestra
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose max-w-none text-slate-700 space-y-6">
            <p className="text-lg leading-8">
              Una inspección previa al embarque responde una sola pregunta comercial: ¿este lote se paga
              y se embarca, o no? Todo lo demás —el tamaño de la muestra, la clasificación de defectos,
              las fotos, el informe— existe para sostener esa decisión. No es una prueba de laboratorio y
              no es un certificado: es una revisión independiente y documentada de la mercancía mientras
              todavía está en la fábrica, donde un problema aún se puede corregir sin pagar flete de ida
              y vuelta.
            </p>

            <h2 className="text-2xl font-bold pt-4">Cuándo se hace la inspección</h2>
            <p>
              El momento correcto es cuando la producción está terminada y al menos el 80% de la
              mercancía está embalada. En ese punto el lote está completo, se ve el método de embalaje y
              todavía hay margen para retrabajar, reponer o reempacar antes de que se reserve el
              contenedor. Si se inspecciona demasiado pronto se juzga mercancía sin terminar; si se
              inspecciona con el contenedor ya cargado, lo único que queda son reclamos y descuentos.
              Por eso la reserva se hace normalmente con uno a tres días de antelación sobre la fecha de
              carga prevista.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué revisamos en planta</h2>

            <h3 className="text-xl font-bold pt-2">1. Cantidad y número de cajas</h3>
            <p>
              La cantidad terminada se cuenta contra la orden de compra y el packing list, incluida la
              proporción del empaque interior. Las cajas se cuentan, no se estiman, y cualquier faltante,
              exceso o modelo mezclado se registra con el número de caja para que la fábrica pueda
              rastrearlo. Los errores de cantidad son los más baratos de corregir en fábrica y los más
              caros de descubrir en destino.
            </p>

            <h3 className="text-xl font-bold pt-2">2. Acabados y defectos cosméticos</h3>
            <p>
              La muestra se compara con tu muestra aprobada y tu especificación en los defectos que
              importan en tu categoría: rayones, variación de color, marcas de molde, calidad de
              soldadura, costura, plateado, registro de impresión, holguras de ensamble. Los defectos se
              clasifican en críticos, mayores y menores según el plan acordado al reservar, porque un
              rayón en una parte interna oculta y un rayón en el frente visible no son el mismo defecto.
            </p>

            <h3 className="text-xl font-bold pt-2">3. Función y desempeño</h3>
            <p>
              Cuando el producto tiene una función, se prueba: interruptores, motores, bombas, válvulas,
              bisagras, cierres, electrónica, carga de batería, sellado. Son pruebas de campo con el
              equipo disponible en la fábrica, y el método y el resultado quedan escritos en el informe.
              Si una prueba requiere laboratorio —seguridad eléctrica, contacto con alimentos,
              composición de materiales— se marca como fuera de alcance en lugar de darla por hecha.
            </p>

            <h3 className="text-xl font-bold pt-2">4. Medidas, peso y embalaje</h3>
            <p>
              Las medidas clave se comparan con la especificación, y las medidas y el peso de las cajas se
              verifican contra el packing list, porque ambos alimentan directamente la planeación del
              contenedor y el costo del flete. El embalaje se revisa en el grado de cartón, la protección
              interior, los accesorios, los manuales y cualquier requisito de caída o compresión acordado.
            </p>

            <h3 className="text-xl font-bold pt-2">5. Etiquetas, códigos y marcas de embarque</h3>
            <p>
              Las etiquetas se revisan en modelo, voltaje, advertencias e idioma; los códigos de barras y
              las etiquetas FNSKU se escanean y se verifican, no se dan por buenos; las marcas de
              embarque se comparan con las de tus documentos. Un producto correcto con la etiqueta
              equivocada sigue siendo un embarque rechazado en la aduana, y reetiquetar en destino casi
              nunca es barato.
            </p>

            <h3 className="text-xl font-bold pt-2">6. Seguridad básica observable</h3>
            <p>
              Cuando aplica, se revisan bordes cortantes, piezas pequeñas, partes con tensión accesibles,
              continuidad de tierra, resistencia de aislamiento y elementos similares observables en
              planta. Estas revisiones apoyan tu evaluación de riesgo; no sustituyen una prueba de
              seguridad certificada ni un certificado de cumplimiento.
            </p>

            <h2 className="text-2xl font-bold pt-4">Los fallos que más aparecen</h2>
            <p>
              La mayoría de los lotes rechazados no se rechazan por un defecto espectacular. Fallan en
              cosas que estaban a la vista en la fábrica y eran invisibles en el papeleo:
            </p>
            <ul className="list-disc pl-8 space-y-2">
              <li><strong>Etiqueta y modelo que no coinciden.</strong> El producto es el correcto pero lleva otra etiqueta, otro voltaje u otro idioma, y el problema aparece en la frontera, no en la fábrica.</li>
              <li><strong>Faltante en el empaque interior.</strong> El número de cajas cuadra pero la proporción interior no, así que la cantidad declarada está mal a nivel de pieza.</li>
              <li><strong>Deriva cosmética frente a la muestra aprobada.</strong> El color, el brillo o el acabado se mueven poco a poco a lo largo de la corrida y nadie lo nota hasta que el comprador compara lotes.</li>
              <li><strong>Fallas de función en condiciones reales.</strong> Una unidad que funciona en la mesa falla a plena carga, después del calentamiento o con el accesorio que realmente se entrega.</li>
              <li><strong>Embalaje rebajado.</strong> Se baja el grado del cartón o la protección interior para ahorrar costo, y el daño solo aparece después de la travesía marítima.</li>
            </ul>

            <h2 className="text-2xl font-bold pt-4">Cómo se elige la muestra</h2>
            <p>
              El muestreo sigue ISO 2859-1 / ANSI/ASQ Z1.4, técnicamente equivalente a GB/T 2828.1. El
              tamaño del lote y el nivel de inspección determinan el tamaño de la muestra, y cada clase de
              defecto tiene sus propios números de aceptación y rechazo. Eso es lo que hace defendible el
              resultado: la fábrica no puede argumentar que elegiste justo las tres piezas malas, y tú no
              quedas acusado de aplicar un criterio arbitrario. Para el detalle del plan, revisa{' '}
              <a href="/blog/inspeccion-pre-embarque-que-revisa" className="underline hover:text-primary-600">
                qué revisa una inspección previa al embarque
              </a>
              .
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué contiene el informe</h2>
            <p>
              El informe registra qué se inspeccionó, cuántas piezas se sacaron, qué defectos se
              encontraron y cómo se clasificaron, con fotografías fechadas de la mercancía real, los
              acercamientos del defecto, el embalaje, las etiquetas y las marcas de embarque. Los
              hallazgos se escriben como observaciones con evidencia, no como adjetivos. Los informes se
              emiten normalmente dentro de las 24 horas siguientes a la inspección, y pueden redactarse en
              chino, inglés o ambos en un mismo documento, para que el comprador y la fábrica lean lo
              mismo. Para saber cómo leerlo antes de pagar el saldo,{' '}
              <a href="/blog/como-leer-informe-inspeccion-calidad-antes-de-pagar" className="underline hover:text-primary-600">
                aquí tienes una guía con las señales de un informe débil
              </a>
              .
            </p>

            <h2 className="text-2xl font-bold pt-4">Dónde inspeccionamos</h2>
            <p>
              Inspeccionamos en toda China continental, tanto en los corredores industriales principales
              como en provincias más alejadas. Si tu proveedor es una comercializadora, inspeccionamos en
              el sitio donde realmente están los bienes y dejamos registrado de quién son las
              instalaciones. Si la mercancía está fuera de China, este servicio no está disponible.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué no cubre una PSI</h2>
            <p>
              Una PSI es una inspección de campo de un lote. No certifica el producto, no sustituye una
              prueba de laboratorio, no audita la fábrica y no verifica la situación legal del proveedor.
              Tampoco garantiza que lo que se cargue después sea exactamente lo que se inspeccionó: esa
              brecha la cubre la supervisión de carga. Ver{' '}
              <a href="/blog/diferencia-previo-origen-inspeccion-calidad-supervision-carga" className="underline hover:text-primary-600">
                la diferencia entre inspección previa y supervisión de carga
              </a>
              . Decir con claridad hasta dónde llega el servicio es parte de hacerlo bien.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué enviar al reservar</h2>
            <ul className="list-disc pl-8 space-y-2">
              <li>Especificación del producto, fotos de la muestra aprobada y tus requisitos de defectos</li>
              <li>Orden de compra y packing list, con medidas y peso de las cajas</li>
              <li>Nombre y dirección de la fábrica, y un contacto que pueda dejar entrar al inspector</li>
              <li>Estado de producción y fecha en que la mercancía estará lista y embalada</li>
              <li>Cualquier lista de verificación o requisito de etiquetado que deba comprobarse</li>
            </ul>

            <div className="bg-primary-50 p-8 rounded-xl border-l-4 border-primary-600 mt-8">
              <h4 className="font-bold mb-2">Detalle del servicio</h4>
              <p className="mb-4">
                PSI estándar: 199 USD. El alcance final depende del producto, la planta y el tamaño de
                muestra; los programas de varias plantas o de largo plazo se cotizan aparte.
              </p>
              <a
                href="/order?service=psi"
                className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-700"
              >
                Reservar una inspección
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
              Si lo que necesitas es calificar a la fábrica antes de colocar la orden, es otro servicio:{' '}
              <a href="/blog/auditoria-fabrica-china-12-preguntas-antes-anticipo" className="underline hover:text-primary-600">
                auditoría de fábrica en China
              </a>
              . La PSI revisa tu mercancía; la auditoría revisa el sitio, los equipos y el sistema de
              calidad detrás de ella.
            </p>

            <p>
              Lectura relacionada:{' '}
              <a href="/blog/como-contratar-inspeccion-calidad-china-empresa-mexicana" className="underline hover:text-primary-600">
                cómo contratar una inspección de calidad
              </a>
              ,{' '}
              <a href="/blog/guia-importacion-china-chile-control-calidad-certificaciones" className="underline hover:text-primary-600">
                guía de control de calidad para importar desde China
              </a>{' '}
              y{' '}
              <a href="/blog/cuanto-cuesta-inspeccion-calidad-china-precio-2026" className="underline hover:text-primary-600">
                cuánto cuesta una inspección de calidad
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
