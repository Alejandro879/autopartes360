import { useEffect } from 'react';

const tituloBase = 'Autopartes360 Chile | Repuestos CHERY, MG, FOTON, MAXUS, CHANGAN, CHEVROLET';

/** Título y descripción por página; al salir se restauran los de index.html. */
export default function PageMeta({ titulo, descripcion }) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const previo = { titulo: tituloBase, descripcion: meta?.content };
    document.title = `${titulo} | Autopartes360`;
    if (descripcion && meta) meta.content = descripcion;
    return () => {
      document.title = previo.titulo;
      if (meta) meta.content = previo.descripcion;
    };
  }, [titulo, descripcion]);

  return null;
}
