import "../App.css";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Menu from "../components/Menu";
import Contact from "../components/Contact";
import Header from "../components/Header";

function Home({
  onAddToCart,
  handleClickToFav,
  addProductsToCart,
  FavProducts,
  // setFavProducts,
  removefavItem
}) {


  return (
    <>
      <Header FavProducts={FavProducts} addProductsToCart={addProductsToCart} />
      <Hero />
      <About />
      <Services />
      <Menu
        onAddToCart={onAddToCart}
        handleClickToFav={handleClickToFav}
        addProductsToCart={addProductsToCart}
        FavProducts={FavProducts}
        removefavItem={removefavItem}
        // setFavProducts={setFavProducts}
      />
      <Contact />
    </>
  );
}

export default Home;