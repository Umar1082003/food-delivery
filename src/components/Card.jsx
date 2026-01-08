import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";


function ProductCard({
  products,
  onAddToCart,
  handleClickToFav,
  addProductsToCart,
  FavProducts,
  removefavItem,
  activeCategory,
}) {
  const location = useLocation()
  
  const filteredFood = location.pathname === '/menu' ? products : products.filter((f) => f.category === activeCategory)
  return (
    <>
      <motion.section
        className="cards"
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          type: "spring",
          duration: 1.5,
          delay: 0.3,
          staggerChildren: 0.8,
        }}
      >
        {filteredFood.map((item) => {
          const isInCart = addProductsToCart.some((i) => item.id === i.id);
          return (
            <Card
              sx={{
                maxWidth: 250,
                backgroundColor: "transparent",
                color: "white",
                textAlign: "center",
              }}
              key={item.id}
            >
              <CardMedia
                sx={{
                  width: 190,
                  height: 190,
                  borderRadius: "50%",
                  margin: "10px auto 0 auto",
                }}
                image={item.src}
                title={item.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "gray" }}>
                  {item.desc}
                </Typography>
                <Typography variant="body1" sx={{ color: "orange", mt: 3 }}>
                  ${item.price}
                </Typography>
              </CardContent>
              <CardActions
                sx={{ display: "flex", justifyContent: "space-evenly" }}
              >
                <Button size="small">
                  {FavProducts.some((i) => i.id === item.id) ? (
                    <FavoriteIcon
                      onClick={() => removefavItem(item)}
                      color="error"
                    />
                  ) : (
                    <FavoriteBorderIcon
                      onClick={() => handleClickToFav(item)}
                      color="error"
                    />
                  )}
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  sx={{
                    border: isInCart ? "1px solid green" : "1px solid orange",
                    cursor: isInCart ? "not-allowed" : "pointer",
                    color: isInCart ? "green" : "white",
                    "&:hover": {
                      backgroundColor: isInCart ? "transparent" : "orange",
                      color: isInCart ? "green" : "#000",
                      transition: "0.5s",
                    },
                  }}
                  endIcon={isInCart ? "" : <AddShoppingCartIcon />}
                  onClick={() => onAddToCart(item)}
                >
                  {isInCart ? "✔ Added" : "Add To Card"}
                </Button>
              </CardActions>
            </Card>
          );
        })}
      </motion.section>
    </>
  );
}

export default ProductCard;
