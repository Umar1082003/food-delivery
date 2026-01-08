import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./Pages/Home";
import CartPage from "./Pages/CartPage";
import FavPage from "./Pages/FavPage";
import Menu from "./Pages/MenuPage";
import ContactPage from "./Pages/ContactPage";
import AboutPage from "./Pages/AboutPage";

import Footer from "./components/Footer";

import "./index.css";

function App() {
  const [addProductsToCart, setAddProducsToCart] = useState(() => {
    const cartData = localStorage.getItem("cartItems");
    return cartData ? JSON.parse(cartData) : [];
  });
  const [FavProducts, setFavProducts] = useState(() => {
    const favData = localStorage.getItem("favItems");
    return favData ? JSON.parse(favData) : [];
  });

  // func to add cards
  const handleClickToCart = (product) => {
    // check if product is already in don`t add it
    setAddProducsToCart((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) return prev        
        // to add product to cart
        return [...prev, product];
      })
  };
  
// this useEffect to save the products when I click on it
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(addProductsToCart));
  }, [addProductsToCart]);

  useEffect(() => {
    localStorage.setItem("favItems", JSON.stringify(FavProducts));
  }, [FavProducts]);


  // func to add favorits
  const handleClickToFav = (product) => {
    // setTorf(true)
    // for add product to fav page
    setFavProducts((prev) => [...prev, product]);
    localStorage.setItem("favItems", JSON.stringify(FavProducts));
  };

  // remove favorit item
      const removefavItem = (item) => {
        const result = FavProducts.filter((i) => i.id !== item.id);
        setFavProducts(result);
      };

  return (
    <>
      <AnimatePresence>
        <Routes>
          <Route
            path={"/"}
            element={
              <Home
                onAddToCart={handleClickToCart}
                handleClickToFav={handleClickToFav}
                addProductsToCart={addProductsToCart}
                FavProducts={FavProducts}
                removefavItem={removefavItem}
              />
            }
          />
          <Route
            path={"/cart"}
            element={
              <CartPage
                addProductsToCart={addProductsToCart}
                setAddProducsToCart={setAddProducsToCart}
                FavProducts={FavProducts}
              />
            }
          />
          <Route
            path={"/fav"}
            element={
              <FavPage
                FavProducts={FavProducts}
                setFavProducts={setFavProducts}
                addProductsToCart={addProductsToCart}
                removefavItem={removefavItem}
              />
            }
          />
          <Route
            path={"/menu"}
            element={
              <Menu
                FavProducts={FavProducts}
                addProductsToCart={addProductsToCart}
                onAddToCart={handleClickToCart}
                handleClickToFav={handleClickToFav}
                removefavItem={removefavItem}
              />
            }
          />
          <Route
            path={"/aboutus"}
            element={
              <AboutPage
                FavProducts={FavProducts}
                addProductsToCart={addProductsToCart}
                // setFavProducts={setFavProducts}
                //   removefavItem={removefavItem}
              />
            }
          />
          <Route
            path={"/contactus"}
            element={
              <ContactPage
                FavProducts={FavProducts}
                addProductsToCart={addProductsToCart}
                // setFavProducts={setFavProducts}
                //   removefavItem={removefavItem}
              />
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}

export default App;
