import React from "react";

import Header from "../components/Header";
import FavComponent from "../components/FavComponent";

function FavPage({ addProductsToCart, FavProducts, setFavProducts, removefavItem }) {
  return (
    <>
      <Header addProductsToCart={addProductsToCart} FavProducts={FavProducts} />
      <FavComponent FavProducts={FavProducts} setFavProducts={setFavProducts} removefavItem={removefavItem} />
    </>
  );
}

export default FavPage;
