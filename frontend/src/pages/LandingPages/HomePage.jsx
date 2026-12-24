import { useEffect } from "react";
import {
  Header,
  Hero,
  Categories,
  BestDeals,
  Events,
  FeaturedProducts,
  Footer,
} from "../../components";

function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header activePage={1} />
      <main>
        <Hero />
        <Categories />
        <BestDeals />
        <Events />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
