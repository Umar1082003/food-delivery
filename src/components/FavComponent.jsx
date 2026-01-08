import React from 'react'
import { Box, Button } from "@mui/material";
import DeleteForever from "@mui/icons-material/DeleteForever";

function FavComponent({ FavProducts, removefavItem }) {
  return (
    <div className="bodyy">
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Your favourits</h1>
      <div className="container">
        {FavProducts.length === 0 && (
          <p
            style={{
              width: "100%",
              padding: "10px",
              textAlign: "center",
              textTransform: 'capitalize',
              fontSize: "22px"
            }}
          >
            your favourit page is empty
          </p>
        )}
        {FavProducts.map((item) => {
          return (
            <div
              className="item"
              style={{ boxShadow: "1px -2px 15px #ff4d4d55" }}
              key={item.id}
            >
              <img src={item.src} alt="###" />
              <Box sx={{textAlign: {xs: "center", sm: "start"}}}>
                <h2 style={{ margin: "10px 0" }}>{item.title}</h2>
                <span>${item.price}</span>
              </Box>
              <div className="btns">
                <Button
                  variant="outlined"
                  sx={{
                    fontWeight: "900",
                    boxShadow: "0 0 10px",
                    minWidth: "20px",
                    height: "40px",
                  }}
                  color="error"
                  size="small"
                  onClick={() => removefavItem(item)}
                >
                  <DeleteForever />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FavComponent