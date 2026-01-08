import { Container } from "@mui/material";
import React from "react";
import Title from "./Title";
import FlatwareIcon from "@mui/icons-material/Flatware";
import MopedIcon from "@mui/icons-material/Moped";
import LocalPizzaIcon from "@mui/icons-material/LocalPizza";
import PageTransition from "./PageTransition";

const servicesData = [
  {
    icon: <FlatwareIcon className="services-icon" />,
    text: "Healthy Foods",
    des: "Even the all-powerful Pointing has no control aboutthe blind texts it is an almost unorthographic",
  },
  {
    icon: <MopedIcon className="services-icon" />,
    text: "Fastest Delivery",
    des: "Even the all-powerful Pointing has no control aboutthe blind texts it is an almost unorthographic",
  },
  {
    icon: <LocalPizzaIcon className="services-icon" />,
    text: "Original Recipes",
    des: "Even the all-powerful Pointing has no control aboutthe blind texts it is an almost unorthographic",
  },
];

function Services() {
  return (
    <section className="services">
      <Container>
        <Title title="Our Services" text="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts." />
        <PageTransition>

        <div className="services-content">
          {servicesData.map((services, index) => (
            <div className="service-box" key={index}>
              <div className="icon-box">
              </div>
              {services.icon}
              <h3>{services.text}</h3>
              <p>{services.des}</p>
            </div>
          ))}
        </div>
        </PageTransition>
      </Container>
    </section>
  );
}

export default Services;