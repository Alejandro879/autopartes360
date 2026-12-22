import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import { EMAIL, TELEFONO } from '../config';

// BORRADORES: deben revisarse (idealmente con asesoría legal) antes de publicar.
const DOCUMENTOS = {
  terminos: {
    titulo: 'Términos y Condiciones',
    secciones: [
      ['Pedidos', 'El carrito del sitio prepara un mensaje de WhatsApp. El pedido queda confirmado solo cuando Autopartes360 verifica stock, precio y forma de pago por ese medio.'],
      ['Precios y stock', 'Los precios se expresan en pesos chilenos e incluyen IVA. El despacho no está incluido. Precios y disponibilidad pueden cambiar sin aviso hasta confirmar el pedido.'],
      ['Compatibilidad', 'La compatibilidad publicada es referencial. Confirma marca, modelo, año y motor de tu vehículo antes de comprar.'],
      ['Garantía y devoluciones', 'Se aplican los derechos que establece la Ley N° 19.496 de Protección de los Derechos de los Consumidores.'],
    ],
  },
  privacidad: {
    titulo: 'Política de Privacidad',
    secciones: [
      ['Qué datos usamos', 'El nombre, comuna, dirección y comentarios que escribes se incluyen en el mensaje de WhatsApp que tú decides enviar. Este sitio no los guarda en un servidor propio. Si marcas "Recordar mis datos", quedan en tu navegador y puedes borrarlos desde el carrito.'],
      ['En tu navegador', 'El carrito, el historial de pedidos, los favoritos, los productos vistos y, si lo autorizas, tus datos de entrega se guardan en el almacenamiento local de tu navegador. Puedes eliminarlos desde el sitio o borrando los datos del navegador.'],
      ['Servicios de terceros', 'El sitio usa servicios de Google (mapas, fuentes y analítica) y abre WhatsApp, que aplican sus propias políticas.'],
      ['Tus derechos', `Puedes pedir acceso, corrección o eliminación de tus datos escribiendo a ${EMAIL} o al ${TELEFONO}.`],
    ],
  },
};

export default function Legal({ tipo }) {
  const { titulo, secciones } = DOCUMENTOS[tipo];
  return (
    <>
      <PageMeta titulo={titulo} />
      <PageBanner titulo={titulo} migas={[{ texto: titulo }]} />
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 animate-rise">
        {secciones.map(([encabezado, texto]) => (
          <section key={encabezado}>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{encabezado}</h2>
            <p className="text-gray-700 leading-relaxed">{texto}</p>
          </section>
        ))}
      </div>
    </>
  );
}
