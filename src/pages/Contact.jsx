import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import { DIRECCION, EMAIL, MAPA_URL, TELEFONO, WHATSAPP, whatsappUrl } from '../config';

const campo = 'w-full border border-gray-300 rounded-lg px-4 py-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-primary';

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', vehiculo: '', mensaje: '' });
  const set = (key) => (e) => setForm((previo) => ({ ...previo, [key]: e.target.value }));

  const enviar = (e) => {
    e.preventDefault();
    const texto = [
      `Hola, soy ${form.nombre.trim()}.`,
      form.vehiculo.trim() && `Vehículo: ${form.vehiculo.trim()}`,
      form.mensaje.trim(),
    ].filter(Boolean).join('\n');
    window.open(whatsappUrl(texto), '_blank', 'noopener,noreferrer');
  };

  const datos = [
    [<MapPin key="i" className="w-5 h-5" />, 'Dirección', DIRECCION],
    [<Phone key="i" className="w-5 h-5" />, 'Teléfono', <a key="t" href={`tel:+${WHATSAPP}`} className="hover:text-primary">{TELEFONO}</a>],
    [<Mail key="i" className="w-5 h-5" />, 'Correo', <a key="c" href={`mailto:${EMAIL}`} className="hover:text-primary break-all">{EMAIL}</a>],
  ];

  return (
    <>
      <PageMeta titulo="Contacto" descripcion={`Contáctanos por WhatsApp o visítanos en ${DIRECCION}.`} />
      <PageBanner titulo="Contacto" migas={[{ texto: 'Contacto' }]} />
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          {datos.map(([icono, titulo, valor]) => (
            <div key={titulo} className="flex gap-4">
              <span className="w-12 h-12 shrink-0 rounded-full bg-primary text-white flex items-center justify-center">{icono}</span>
              <div className="min-w-0">
                <h2 className="font-semibold text-gray-900">{titulo}</h2>
                <p className="text-gray-600">{valor}</p>
              </div>
            </div>
          ))}
          <iframe title="Ubicación de Autopartes360" src={MAPA_URL} className="w-full h-72 rounded-lg border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <form onSubmit={enviar} className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-4 h-fit">
          <h2 className="text-xl font-bold text-gray-900">Escríbenos</h2>
          <label className="block text-sm font-medium text-gray-700">Nombre
            <input required pattern=".*\S.*" value={form.nombre} onChange={set('nombre')} autoComplete="name" className={campo} />
          </label>
          <label className="block text-sm font-medium text-gray-700">Vehículo (marca, modelo, año)
            <input value={form.vehiculo} onChange={set('vehiculo')} className={campo} />
          </label>
          <label className="block text-sm font-medium text-gray-700">Mensaje
            <textarea required rows="4" value={form.mensaje} onChange={set('mensaje')} className={campo} />
          </label>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-black text-white py-3 rounded-lg font-semibold transition-colors">
            <Send className="w-4 h-4" /> Enviar por WhatsApp
          </button>
        </form>
      </div>
    </>
  );
}
