import React from "react";
import Contact from "../components/Contact";
import Header from "../components/Header";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

const MotionTypograohy = motion(Typography);

function ContactPage({ FavProducts, addProductsToCart }) {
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
          Contact Us
        </MotionTypograohy>
      </Box>
      <Contact />
    </div>
  );
}

export default ContactPage;
