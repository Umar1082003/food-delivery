import React from "react";
import PhoneIcon from "@mui/icons-material/Phone";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import aboutImg from "../assets/images/about.jpg";
import PageTransition from "./PageTransition";

function About() {
  return (
    <section className="about">
      <div className="sec_one">
        <div className="contact_info">
            <div className="info_item">
              <PhoneIcon color="warning" />
              <div>
                <p>000 (123) 456 7890</p>
                <span>A small river named Duden flows</span>
              </div>
            </div>
            <div className="info_item">
              <MyLocationIcon color="warning" />
              <div>
                <p>198 West 21th Street</p>
                <span>Suite 721 New York NY 10016</span>
              </div>
            </div>
            <div className="info_item">
              <AccessTimeIcon color="warning" />
              <div>
                <p>Open Monday-Friday</p>
                <span>8:00am - 9:00pm</span>
              </div>
            </div>
        </div>
        <div className="icons_sec">
          <div>
            <XIcon color="action" />
            <FacebookIcon color="action" />
            <InstagramIcon color="action" />
          </div>
        </div>
      </div>
      <div className="sec_two">
        <div className="img_sec">
          <img src={aboutImg} alt="###" />
        </div>
        <div className="text_sec">
          <PageTransition>
            <h1 style={{ color: "orange", margin: "15px 0" }}>
              Welcome to Paella a Restaurant
            </h1>
            <p style={{ color: "#ddd", lineHeight: "1.7", fontSize: "15px" }}>
              On her way she met a copy. The copy warned the Little Blind Text,
              that where it came from it would have been rewritten a thousand
              times and everything that was left from its origin would be the
              word "and" and the Little Blind Text should turn around and return
              to its own, safe country. But nothing the copy said could convince
              her and so it didn’t take long until a few insidious Copy Writers
              ambushed her, made her drunk with Longe and Parole and dragged her
              into their agency, where they abused her for their.
            </p>
          </PageTransition>
        </div>
      </div>
    </section>
  );
}

export default About;
