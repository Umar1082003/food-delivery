import React, { useState } from "react";
import aboutImg from "../assets/images/about.jpg";
import Title from "./Title";
import ProductCard from "./Card";

import dataMenu from "./Products";
import { Box, Button } from "@mui/material";
import { useLocation } from "react-router-dom";
// import PageTransition from "./PageTransition";

const btns = ["Pizza", "Burger", "Pasta", "Drinks"];

function Menu({
  onAddToCart,
  handleClickToFav,
  addProductsToCart,
  FavProducts,
  removefavItem,
}) {
  const [isActive, setIsActive] = useState(0);
  const [activeCategory, setActiveCategory] = useState("Pizza");

  const handleActive = (btn, index) => {
    setIsActive(index);
    setActiveCategory(btn);
  };
  const location = useLocation()

  return (
    <>
    {location.pathname === '/' ?
      <div className="menu-header">
        <Title
          title="Our Menu"
          text="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </div> : ""
    }
      <section className="menu">
      {
        location.pathname === '/' &&
        <div className="img-menu-sec">
          <img src={aboutImg} alt="###" />
        </div>
      }
        <div className="m-side" style={{width: location.pathname === '/' ? '60%' : '100%', margin: "0 auto"}}>
          <Box
            sx={{
              marginBottom: 5,
              marginLeft: { xs: "20%", lg: "200px" },
              width: { xs: "55%" },
              textAlign: "center",
            }}
          >
            {btns.map((btn, index) => (
              location.pathname === '/' ?
              <Button
                key={index}
                onClick={() => handleActive(btn, index)}
                size="large"
                variant="outlined"
                sx={{
                  ml: 3,
                  border: "1px solid orange",
                  backgroundColor:
                    isActive === index ? "orange" : "transparent",
                  color: isActive === index ? "#000" : "#fff",
                  "&:hover": {
                    backgroundColor:
                      isActive !== index ? "#ffa60048" : "#ffa600dd",
                    color: "#000",
                  },
                  mb: "15px",
                  minWidth: "95px" 
                }}
              >
                {btn}
              </Button>
              : ""
            ))}
          </Box>
          <ProductCard
            products={dataMenu}
            onAddToCart={onAddToCart}
            handleClickToFav={handleClickToFav}
            addProductsToCart={addProductsToCart}
            FavProducts={FavProducts}
            removefavItem={removefavItem}
            activeCategory={activeCategory}
          />
        </div>
      </section>
    </>
  );
}

export default Menu;

{
  /*             <Button id='unact'
              size="large"
              variant="outlined"
              sx={{
                ml: 3,
                border: "1px solid orange",
                color: "orange",
                "&:hover": { backgroundColor: "orange", color: "#000" },
              }}
              onClick={(e) => handleActive(e)}
            >
              Burger
            </Button>
            <Button id='unact'
              size="large"
              variant="outlined"
              sx={{
                ml: 3,
                border: "1px solid orange",
                color: "orange",
                "&:hover": { backgroundColor: "orange", color: "#000" },
              }}
            >
              Pasta
            </Button>
            <Button id='unact'
              size="large"
              variant="outlined"
              sx={{
                ml: 3,
                border: "1px solid orange",
                color: "orange",
                "&:hover": { backgroundColor: "orange", color: "#000" },
              }}
            >
              Drinks
            </Button>*/
}
