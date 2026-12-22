import { useEffect, useState } from 'react';
import { getProductos } from '../services/catalogo';

const VACIO = [];

export function useCatalogo() {
  const [estado, setEstado] = useState({ productos: VACIO, cargando: true, error: null });

  useEffect(() => {
    let activo = true;
    getProductos()
      .then((productos) => activo && setEstado({ productos, cargando: false, error: null }))
      .catch((error) => activo && setEstado({ productos: VACIO, cargando: false, error }));
    return () => { activo = false; };
  }, []);

  return estado;
}
