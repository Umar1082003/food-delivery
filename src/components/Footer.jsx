import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import PageTransition from "./PageTransition";

function Footer() {
  return (
    <>
      <section className="footer">
        <div>
          <h3>About us</h3>
          <p>
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts.
          </p>
          <PageTransition>

          <div className="social-icons">
            <FacebookIcon sx={{ mr: 3, mt: 2 }} />
            <InstagramIcon sx={{ mr: 3, mt: 2 }} />
            <XIcon sx={{ mr: 3, mt: 2 }} />
          </div>
          </PageTransition>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li>Cooked</li>
            <li>Delivery</li>
            <li>Quality Foods</li>
            <li>Mixed</li>
          </ul>
        </div>
        <div>
          <h3>have a question?</h3>
          <ul>
            <li>203 Fake St. Mountain View, San Francisco, California, USA</li>
            <li>+2 392 3929 210</li>
            <li>info@yourdomain.com</li>
          </ul>
        </div>
      </section>
      <div style={{ backgroundColor: "#191919", textAlign: "center", padding: "80px 0" }}>
        Copyright ©2025 All rights reserved
      </div>
    </>
  );
}

export default Footer;
