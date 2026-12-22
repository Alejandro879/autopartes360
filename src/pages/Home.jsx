import Hero from '../components/Hero';
import SearchByVehicle from '../components/SearchByVehicle';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import Deals from '../components/Deals';

function Home() {
  return (
    <>
      <Hero />
      <SearchByVehicle />
      <Categories />
      <FeaturedProducts />
      <Deals />
    </>
  );
}

export default Home;
