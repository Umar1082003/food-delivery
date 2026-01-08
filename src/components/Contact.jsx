import { Button } from "@mui/material";
import React from "react";
import PageTransition from "./PageTransition";

function Contact() {
  return (
    <div className="contact">
        <div className="contact-side2">
    <PageTransition>
          <h1>Contact Us</h1>
          <p>If you have any questions, feel free to reach out!</p>
          <form className="contact-form">
            <input type="text" placeholder="first name" />
            <input type="text" placeholder="last name" />
            <input type="text" placeholder="message" />
          </form>
          <Button variant="contained" color="error" size="large">
            Send
          </Button>
    </PageTransition>
        </div>
        <div
          className="contact-side1"
          style={{ width: "40%", height: "100%" }}
        ></div>
      </div>
  );
}

export default Contact;
