import React from "react";
import heroImg from "../assets/images/bg_1.png";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Hero() {
  const nav = useNavigate()
  return (
    <section className="hero">
      <div className="leftSide">
        <span>Welcome</span>
        <motion.h2
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 1.5 }}
        >
          We cooked your desired Pizza Recipe
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        >
          A small river named Duden flows by their place and supplies it with
          the necessary regelialia.
        </motion.p>
        <motion.button
          onClick={() => nav("/cart")}
          initial={{ opacity: 0, x: -160 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.5,
            type: "spring",
            mass: 2,
            stiffness: 200,
            damping: 10,
          }}
          className="orderNow"
        >
          Order Now
        </motion.button>
        <motion.button
          onClick={() => nav("/menu")}
          initial={{ opacity: 0, x: -160 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.5,
            type: "spring",
            mass: 1.5,
            stiffness: 150,
            damping: 5,
          }}
          className="viewMenu"
        >
          View Menu
        </motion.button>
      </div>
      <motion.div
        className="rightSide"
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.5,
          type: "spring",
          stiffness: 100,
          damping: 10,
          delay: 0.6,
        }}
      >
        <img src={heroImg} alt="###" loading="lazy"/>
      </motion.div>
    </section>
  );
}

export default Hero;
