import Header from "../components/Header";
import CartPageComponent from "../components/CartPageComponent";


function CartPage({ addProductsToCart, setAddProducsToCart, FavProducts }) {
  return (
    <>
      <Header addProductsToCart={addProductsToCart} FavProducts={FavProducts} />
      <CartPageComponent addProductsToCart={addProductsToCart} setAddProducsToCart={setAddProducsToCart} />
    </>
  );
}

export default CartPage;
