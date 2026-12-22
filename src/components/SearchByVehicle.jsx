import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Select from './ui/Select';
import vehiculos from '../data/vehicleHierarchy.json';

const opciones = (lista) => lista.map((v) => ({ value: v, label: v }));

const SearchByVehicle = () => {
  const [seleccion, setSeleccion] = useState({ marca: '', modelo: '', anio: '' });
  const navigate = useNavigate();
  const { marca, modelo, anio } = seleccion;
  const anios = [...(vehiculos[marca]?.years[modelo] ?? [])].reverse();

  const buscar = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(Object.entries(seleccion).filter(([, v]) => v));
    navigate(`/catalogo?${params}`);
  };

  return (
    <section className="bg-white py-6 md:py-8 px-4 border-b border-gray-200">
      <div className="container mx-auto">
        <form onSubmit={buscar} className="bg-gray-50 rounded-xl p-4 md:p-6 shadow-sm">
          <h3 className="text-center text-gray-700 font-semibold mb-4 md:mb-6 text-base md:text-lg">Encuentra repuestos para tu vehículo</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 items-end">
            <Select label="Marca" value={marca} onChange={(v) => setSeleccion({ marca: v, modelo: '', anio: '' })} options={opciones(Object.keys(vehiculos))} placeholder="Seleccionar Marca" />
            <Select label="Modelo" value={modelo} onChange={(v) => setSeleccion({ marca, modelo: v, anio: '' })} options={opciones(vehiculos[marca]?.models ?? [])} placeholder="Seleccionar Modelo" disabled={!marca} />
            <Select label="Año" value={anio} onChange={(v) => setSeleccion({ marca, modelo, anio: v })} options={opciones(anios)} placeholder="Seleccionar Año" disabled={anios.length === 0} />
            <button type="submit" className="w-full bg-primary hover:bg-red-600 text-white px-4 py-2.5 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
              <Search size={20} /> Buscar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SearchByVehicle;
