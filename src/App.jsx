import React, { useState, useRef } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchByVehicle from './components/SearchByVehicle';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Deals from './components/Deals';
import Footer from './components/Footer';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const productsRef = useRef(null);
  const categoriesRef = useRef(null);

  const products = [
    {
      id: 1,
      name: 'Kit de Frenos Delanteros',
      brand: 'CHERY',
      category: 'Frenos',
      price: 59990,
      oldPrice: 85990,
      image: 'repuestos/freno.png',
    },
    {
      id: 2,
      name: 'Filtro de Aire Premium',
      brand: 'MG',
      category: 'Filtros',
      price: 15990,
      oldPrice: 22990,
      image: 'repuestos/filtro.png',
    },
    {
      id: 3,
      name: 'Amortiguador Trasero',
      brand: 'FOTON',
      category: 'Amortiguadores',
      price: 89990,
      oldPrice: 120990,
      image: 'repuestos/amortiguadores.png',
    },
    {
      id: 4,
      name: 'Aceite Motor Sintético 5W30',
      brand: 'MAXUS',
      category: 'Lubricantes',
      price: 28990,
      oldPrice: 35990,
      image: 'repuestos/aceite.png',
    },
    {
      id: 5,
      name: 'Batería 12V 75Ah',
      brand: 'CHANGAN',
      category: 'Baterías',
      price: 95990,
      oldPrice: 125990,
      image: 'repuestos/baterias.png',
    },
    {
      id: 6,
      name: 'Pastillas de Freno Cerámicas',
      brand: 'CHEVROLET',
      category: 'Frenos',
      price: 42990,
      oldPrice: 59990,
      image: 'repuestos/freno.png',
    },
    {
      id: 7,
      name: 'Correa de Distribución',
      brand: 'CHERY',
      category: 'Transmisión',
      price: 35990,
      oldPrice: 48990,
      image: 'repuestos/correa.png',
    },
    {
      id: 8,
      name: 'Bomba de Agua',
      brand: 'MG',
      category: 'Motor',
      price: 55990,
      oldPrice: 75990,
      image: 'repuestos/bomba_agua.png',
    },
  ];

  // const handleSearch = (term) => {
  //   setSearchTerm(term);
  //   if (term.length > 0) {
  //     productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  //   }
  // };

  const handleCategoriesClick = () => {
    categoriesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBrandClick = (brand) => {
    setSelectedBrand(brand);
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSelectedBrand('Todos'); // Reset brand filter when selecting a category
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <HelmetProvider>
      <SEO />
      <div className="min-h-screen bg-white">
        <Header
          products={products}
          onProductSelect={(product) => {
            setSelectedBrand(product.brand);
            setSearchTerm('');
            productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          onCategoriesClick={handleCategoriesClick}
          onBrandClick={handleBrandClick}
        />
        <main>
          <Hero />
          <SearchByVehicle />
          <Categories ref={categoriesRef} onCategoryClick={handleCategoryClick} />
          <FeaturedProducts
            ref={productsRef}
            products={products}
            searchTerm={searchTerm}
            selectedBrand={selectedBrand}
            selectedCategory={selectedCategory}
            onBrandChange={setSelectedBrand}
            onCategoryChange={setSelectedCategory}
          />
          <Deals />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
