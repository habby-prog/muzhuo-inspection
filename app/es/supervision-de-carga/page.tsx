import type { Metadata } from 'next'
import { SITE_URL } from '../../lib/site'
import { OG_DEFAULT, OG_DEFAULT_IMAGES } from '../../lib/og'

const PATH = '/es/supervision-de-carga'
const TITLE = 'Supervisión de carga en China: alcance, proceso e informe | MUZHUO Inspection'
const DESCRIPTION =
  'Supervisión de carga en China: conteo de cajas contra el packing list, condición del contenedor, secuencia, trincaje y precinto, con fotos fechadas de cada paso.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: SITE_URL + PATH,
    languages: {
      es: SITE_URL + PATH,
      en: SITE_URL + '/container-loading-supervision',
      'x-default': SITE_URL + '/container-loading-supervision',
    },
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
    q: '¿Qué es una supervisión de carga?',
    a: 'Es la revisión que se hace en el momento en que la mercancía entra al contenedor. El supervisor comprueba que se cargue el producto y la cantidad correctos, que el contenedor esté en condiciones de transportarlos, que la carga se distribuya y se asegure para resistir la travesía, y que el contenedor se cierre y se precinte con un número de precinto registrado. El resultado es un informe con fotos fechadas de cada paso.',
  },
  {
    q: '¿En qué se diferencia de una inspección previa al embarque?',
    a: 'La PSI juzga la calidad del producto con un plan de muestreo AQL. La supervisión de carga juzga el embarque físico: si lo inspeccionado es lo que realmente se carga, si hubo sustitución o faltante mientras tanto, si el contenedor está sano y si la carga va asegurada. Son complementarias: el hueco entre la inspección y la carga es justo donde ocurre la sustitución.',
  },
  {
    q: '¿Cuánto dura una supervisión de carga?',
    a: 'Un contenedor de 20 pies suele tomar de dos a tres horas y uno de 40 pies o 40HQ de tres a cinco horas, contadas desde que el supervisor llega a la zona de carga hasta que se cierran y precintan las puertas. La carga pesada o incómoda —bobinas de acero, maquinaria, muebles de gran tamaño— toma más tiempo porque el trincaje es más lento y se revisa pieza por pieza. El horario se reserva según la ventana de carga de la fábrica.',
  },
  {
    q: '¿Qué contiene el informe?',
    a: 'Número de contenedor y número de precinto, con foto de ambos; condición del contenedor antes de cargar, incluida la placa CSC, el piso, las paredes, el techo y los sellos de puerta; conteo de cajas y tarimas contra el packing list; fotos de las marcas de embarque y de la secuencia de carga; el método de sujeción utilizado —separadores, flejes, bolsas de aire, refuerzos— fotografiado en su lugar; el contenedor cerrado y precintado; y cualquier excepción anotada en el sitio, con el nombre del representante de la fábrica. Los informes se emiten normalmente dentro de las 24 horas siguientes a la carga.',
  },
  {
    q: '¿Pueden supervisar en el almacén del forwarder en lugar de la fábrica?',
    a: 'Sí. La carga muchas veces se hace en un almacén de consolidación y no en la planta, sobre todo en embarques de varios proveedores. Las comprobaciones son las mismas; la diferencia es que la verificación de identidad importa más, porque en el mismo espacio se manejan mercancías de varias fábricas y las cajas mezcladas son comunes. Al reservar, indícanos dónde se va a estibar el contenedor para enviar al supervisor al sitio correcto.',
  },
  {
    q: '¿Qué pasa si el contenedor no sirve o falta cantidad?',
    a: 'El supervisor detiene la operación y lo documenta antes de empezar a cargar. Un contenedor con techo dañado, piso húmedo o sellos de puerta que no cierran se rechaza en el momento y se pide uno de reemplazo al forwarder; una diferencia de cantidad o de modelo se fotografía contra el packing list y se te reporta el mismo día, mientras la mercancía sigue en el piso y todavía se puede corregir. Una vez precintadas las puertas, ambos problemas se convierten en reclamos en lugar de arreglos.',
  },
]

export default function SpanishContainerLoadingSupervision() {
  const pageUrl = `${SITE_URL}${PATH}`
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Supervisión de carga de contenedores',
    name: 'Supervisión de carga en China',
    description:
      'Supervisión de carga en China: verificación de cantidad y cajas contra el packing list, condición del contenedor, secuencia de carga, trincaje y precinto, con informe fotográfico.',
    provider: { '@type': 'Organization', name: 'Muzhuo Inspection', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'China' },
    url: pageUrl,
    offers: { '@type': 'Offer', price: '149', priceCurrency: 'USD' },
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
      { '@type': 'ListItem', position: 2, name: 'Servicios', item: SITE_URL + '/es#servicios' },
      { '@type': 'ListItem', position: 3, name: 'Supervisión de carga', item: pageUrl },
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
              <li className="text-slate-300">Supervisión de carga</li>
            </ol>
          </nav>
          <p className="text-xs uppercase tracking-widest text-primary-300 mb-4">CLS · Para importadores en México y Sudamérica</p>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-none">
            Supervisión de carga en China
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            El contenedor es el último lugar donde un error barato se vuelve caro. Estamos en la zona de
            carga, verificamos qué entra, revisamos la caja que lo recibe, observamos cómo se asegura y
            fotografiamos el precinto antes de que se cierren las puertas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="https://wa.me/8616621704642?text=Hola%2C%20necesito%20supervisi%C3%B3n%20de%20carga%20en%20China"
              className="rounded-full bg-[#25D366] px-8 py-4 font-black uppercase tracking-widest text-sm text-slate-900 hover:brightness-95 text-center"
            >
              WhatsApp
            </a>
            <a
              href="/samples/MUZHUO-Sample-Loading-Supervision.pdf"
              className="rounded-full border border-white/40 px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white/10 text-center"
            >
              Ver informe de carga
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose max-w-none text-slate-700 space-y-6">
            <p className="text-lg leading-8">
              La supervisión de carga —CLS, también llamada inspección de carga o supervisión de estiba—
              es la revisión que cierra el hueco entre &quot;la mercancía pasó la inspección&quot; y
              &quot;la mercancía está navegando&quot;. Un supervisor permanece en la zona de carga durante
              toda la operación y registra lo que realmente entra: número de contenedor y número de
              precinto con foto de ambos, conteo de cajas y tarimas contra tu packing list, la condición
              del contenedor antes de la primera caja, el método de sujeción (separadores, flejes, bolsas
              de aire, refuerzos) fotografiado en su lugar, y el contenedor cerrado y precintado.
            </p>
            <p>
              En ese intervalo entre la inspección y la salida del buque las cajas se mueven, las tarimas
              se reacomodan, se completa lo que faltaba y un contenedor elegido con prisa resulta tener el
              piso húmedo. Nada de eso aparece en un informe de calidad escrito tres días antes.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué revisamos en el sitio</h2>

            <h3 className="text-xl font-bold pt-2">1. Cantidad, modelos y marcas de embarque</h3>
            <p>
              Cada caja que entra se cuenta contra el packing list, y las marcas de embarque se comparan
              con las de tus documentos. Cuando el embarque mezcla modelos o tallas, la mezcla se verifica
              caja por caja, porque una tarima con el total correcto todavía puede estar mal en el
              desglose. El faltante y la sustitución son los dos fallos que más caro cuesta corregir
              después de que el buque zarpó.
            </p>

            <h3 className="text-xl font-bold pt-2">2. Condición de las cajas y del embalaje</h3>
            <p>
              Las cajas se revisan por aplastamiento, humedad, re-encintado y esquinas rotas mientras se
              manipulan. Lo que ya está dañado antes de cargar se fotografía y se aparta, en lugar de
              enterrarse al fondo del contenedor, donde no se puede inspeccionar al llegar ni reclamar
              después.
            </p>

            <h3 className="text-xl font-bold pt-2">3. Condición del contenedor</h3>
            <p>
              Antes de la primera caja: la placa CSC y el número de contenedor, el piso por humedad y
              clavos salientes, las paredes y el techo por perforaciones y reparaciones, los sellos y las
              barras de cierre de las puertas, y el interior por olores, residuos o plagas de la carga
              anterior. Una prueba de luz dentro del contenedor cerrado muestra perforaciones de techo y
              pared que a plena luz del día no se ven. Un contenedor que falla se rechaza antes de
              cargar, no después.
            </p>

            <h3 className="text-xl font-bold pt-2">4. Secuencia de carga y distribución de peso</h3>
            <p>
              La carga pesada va abajo y repartida sobre las vigas del piso, el peso se mantiene lejos de
              la puerta y la estiba se arma para que no se desplace hacia adelante al frenar ni hacia los
              lados en un rolido. La secuencia también importa para el destinatario: la mercancía de la
              última entrega debe cargarse primero. Comparamos el plan con la forma en que realmente se
              llena el contenedor, porque en cuanto entra un montacargas los dos se separan rápido.
            </p>

            <h3 className="text-xl font-bold pt-2">5. Sujeción, separadores y control de humedad</h3>
            <p>
              Flejes, bolsas de aire, refuerzos de madera, protectores de esquina y relleno de huecos se
              revisan colocados y se fotografían. Para carga sensible a la condensación —maquinaria,
              acero, muebles, electrónica— se registra la cantidad y la ubicación del desecante, y se
              verifica el forro o la película VCI cuando están especificados. &quot;Se veía apretado&quot;
              no es un método de sujeción; el informe muestra qué se usó y dónde.
            </p>

            <h3 className="text-xl font-bold pt-2">6. Precinto, fotos y entrega</h3>
            <p>
              El número de precinto y el número de contenedor se fotografían juntos, las puertas se
              cierran frente al supervisor y el contenedor precintado se fotografía desde ambos extremos.
              El número de precinto pasa al informe y a los documentos, de modo que cualquier diferencia
              en destino se pueda rastrear hasta un momento concreto en lugar de discutirse.
            </p>

            <h2 className="text-2xl font-bold pt-4">Los fallos que más caro salen</h2>
            <ul className="list-disc pl-8 space-y-2">
              <li><strong>Faltante de último minuto.</strong> La fábrica retiene cajas para otro pedido y el total del contenedor ya no cuadra con el packing list.</li>
              <li><strong>Sustitución entre modelos.</strong> Se carga el modelo anterior o el de otra orden porque &quot;se ve igual&quot;, y la diferencia aparece en el inventario del comprador.</li>
              <li><strong>Contenedor con piso húmedo o techo perforado.</strong> La humedad y el óxido se desarrollan durante la travesía y ya no hay a quién reclamar.</li>
              <li><strong>Carga mal asegurada.</strong> La estiba se mueve en el mar, llega golpeada y el seguro pide evidencia de cómo se cargó.</li>
              <li><strong>Precinto sin registrar.</strong> Sin foto del número, una diferencia en destino se convierte en un problema sin trazabilidad.</li>
            </ul>

            <h2 className="text-2xl font-bold pt-4">Cómo se ejecuta el trabajo</h2>
            <ol className="list-decimal pl-8 space-y-3">
              <li><strong>Reserva con la ventana de carga.</strong> Envías el packing list, el contacto del proveedor y la fecha prevista de carga. Confirmamos el horario con la fábrica y el forwarder para que el supervisor esté en el sitio antes de que llegue el contenedor, no después de que empiece la carga.</li>
              <li><strong>Revisión previa de documentos.</strong> Packing list, marcas de embarque y datos esperados de contenedor y precinto se comparan entre sí antes de la visita. Lo que se puede corregir por correo se corrige antes de que alguien viaje.</li>
              <li><strong>Supervisión en sitio.</strong> Primero la revisión del contenedor, luego la carga desde el inicio hasta el precinto. El supervisor se queda toda la operación; una visita de cinco minutos al final fotografía el resultado, no el proceso.</li>
              <li><strong>Aviso el mismo día, informe en 24 horas.</strong> Cualquier cosa que requiera una decisión —un contenedor rechazado, un conteo corto, cajas dañadas— se reporta el mismo día por mensaje y foto. El informe completo se emite normalmente dentro de las 24 horas siguientes a la carga.</li>
            </ol>

            <h2 className="text-2xl font-bold pt-4">Qué recibes</h2>
            <ul className="list-disc pl-8 space-y-2">
              <li>Número de contenedor y número de precinto, fotografiados juntos al cierre</li>
              <li>Registro de la condición del contenedor antes de cargar, con placa CSC y piso</li>
              <li>Conteo de cajas, tarimas y modelos contra el packing list</li>
              <li>Secuencia fotográfica de la carga, en orden y con hora</li>
              <li>Sujeción y separadores documentados en su lugar</li>
              <li>Excepciones listadas con la persona del sitio a la que se informó y lo que se acordó</li>
              <li>Informe en PDF, normalmente dentro de las 24 horas siguientes a la carga</li>
            </ul>

            <h2 className="text-2xl font-bold pt-4">Dónde supervisamos</h2>
            <p>
              Supervisamos en toda China continental, tanto en la fábrica como en el almacén de
              consolidación del forwarder. Cuando la carga se hace fuera de la planta, revisamos también
              de quién son las instalaciones y dejamos registrado el sitio exacto. Si la mercancía está
              fuera de China, este servicio no está disponible.
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué no cubre una supervisión de carga</h2>
            <p>
              La supervisión de carga no juzga la calidad del producto: eso lo hace la inspección previa
              al embarque con muestreo AQL. Tampoco certifica el contenedor, no sustituye una prueba de
              laboratorio y no verifica la situación legal del proveedor. Cubre el embarque físico y lo
              documenta; decir con claridad hasta dónde llega el servicio es parte de hacerlo bien. Si tu
              duda es la calidad del lote antes de cargar, revisa{' '}
              <a href="/es/inspeccion-previa-al-embarque" className="underline hover:text-primary-600">
                la inspección previa al embarque en China
              </a>
              .
            </p>

            <h2 className="text-2xl font-bold pt-4">Qué enviar al reservar</h2>
            <ul className="list-disc pl-8 space-y-2">
              <li>Packing list con cantidad de cajas, medidas y peso</li>
              <li>Marcas de embarque y especificación de etiquetas que deban verificarse</li>
              <li>Dirección exacta del sitio de carga (fábrica o almacén del forwarder) y un contacto que deje entrar al supervisor</li>
              <li>Fecha y ventana horaria de carga, y datos del contenedor si ya están asignados</li>
              <li>Requisitos especiales de sujeción, desecante o forro, si tu carga los necesita</li>
            </ul>

            <div className="bg-primary-50 p-8 rounded-xl border-l-4 border-primary-600 mt-8">
              <h4 className="font-bold mb-2">Detalle del servicio</h4>
              <p className="mb-4">
                Supervisión de carga estándar: 149 USD. El alcance final depende del tipo de carga, el
                sitio y el tiempo de operación; los programas de varias plantas o de largo plazo se
                cotizan aparte.
              </p>
              <a
                href="/order?service=cls"
                className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-700"
              >
                Reservar una supervisión de carga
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
              Lectura relacionada:{' '}
              <a href="/blog/supervision-carga-bobinas-acero-contenedores" className="underline hover:text-primary-600">
                supervisión de carga de bobinas de acero
              </a>
              ,{' '}
              <a href="/blog/supervision-carga-rollos-tela-guia" className="underline hover:text-primary-600">
                supervisión de carga de rollos de tela
              </a>{' '}
              y{' '}
              <a href="/blog/mercancia-danada-al-llegar-reclamo" className="underline hover:text-primary-600">
                qué hacer si la mercancía llega dañada
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
