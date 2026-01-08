import React from "react";
import { Button } from "@mui/material";
import DeleteForever from "@mui/icons-material/DeleteForever";

const btns = ["+", "-", "Remove"];

function CartPage({ addProductsToCart, setAddProducsToCart }) {
  // func to running they functions it depends on which button i pressed
  const handleButtonClick = (btn, item) => {
    btn === "Remove" ? removeItem(item) : "";
    btn === "+" ? increseItems(item) : "";
    btn === "-" ? (item.quantity === 1 ? "" : decreseItems(item)) : "";
  };
  // func to remove item from cartpage
  const removeItem = (item) => {
    const result = addProductsToCart.filter((i) => i.id !== item.id);
    setAddProducsToCart(result);
  };
  // func to increase items
  const increseItems = (item) => {
    setAddProducsToCart((prev) => {
      return prev.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    });
  };
  // func to decrease items
  const decreseItems = (item) => {
    setAddProducsToCart((prev) => {
      return prev.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  return (
    <div className="bodyy">
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Your Cart</h1>
      <div className="container">
        {addProductsToCart.length === 0 && (
          <p
            style={{
              width: "100%",
              padding: "10px",
              textAlign: "center",
              textTransform: "capitalize",
              fontSize: "22px",
            }}
          >
            your card page is empty
          </p>
        )}
        {addProductsToCart.map((item) => (
          <div className="item" key={item.id}>
            <img src={item.src} alt="###" />
            <div className="desc-item">
              <h2 style={{ margin: "10px 0" }}>{item.title}</h2>
              <span style={{ color: "#ffa600e3" }}>
                ${item.price.toFixed(2)} X {item.quantity}
              </span>
            </div>
            <div className="btns">
              {btns.map((btn) => (
                <Button
                  key={btn}
                  variant={btn === "Remove" ? "outlined" : "contained"}
                  size="small"
                  sx={{
                    backgroundColor:
                      btn === "Remove"
                        ? ""
                        : btn === "-" && item.quantity === 1
                        ? "#ffa60064"
                        : "orange",
                    borderColor: btn === "Remove" ? "orange" : "none",
                    color: "#fff",
                    "&hover": { transform: "scale(0.8)" },
                    "&:hover": {
                      backgroundColor: btn === "+" ? "#ffa600e3" : "#ffa60048",
                    },
                  }}
                  onClick={() => handleButtonClick(btn, item)}
                >
                  {btn === "Remove" ? <DeleteForever size="small" /> : btn}
                </Button>
              ))}
            </div>
          </div>
        ))}
        <h2
          style={{
            color: "orange",
            textAlign: "center",
            margin: "20px 0px",
            width: "100%",
            border: "1px solid",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          Total:
          <span
            style={{
              color: "orange",
              display: "inline-block",
              marginLeft: "10px",
            }}
          >
            $
            {addProductsToCart.reduce(
              (total, item) => Math.round(total + item.price * item.quantity),
              0
            )}
          </span>
        </h2>
      </div>
    </div>
  );
}

export default CartPage;
