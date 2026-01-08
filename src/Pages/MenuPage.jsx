import React from "react";
import Menu from "../components/Menu";
import Header from "../components/Header";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

const MotionTypograohy = motion(Typography);

function MenuPage({
  FavProducts,
  addProductsToCart,
  onAddToCart,
  handleClickToFav,
  removefavItem,
}) {
  return (
    <div>
      <Header FavProducts={FavProducts} addProductsToCart={addProductsToCart} />
      <Box sx={{ height: "100%" }}>
        <MotionTypograohy
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 1.5 }}
          variant="h2"
          sx={{ textAlign: "center", lineHeight: 10 }}
        >
          Our Menu
        </MotionTypograohy>
      </Box>
      <Menu
        onAddToCart={onAddToCart}
        handleClickToFav={handleClickToFav}
        addProductsToCart={addProductsToCart}
        FavProducts={FavProducts}
        removefavItem={removefavItem}
      />
    </div>
  );
}

export default MenuPage;
