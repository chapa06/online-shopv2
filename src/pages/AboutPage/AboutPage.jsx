import "./AboutPage.css";
import pawIcon from "../../assets/paw2.png";
import boxIcon from "../../assets/box.png";
import locationIcon from "../../assets/location.png";
import mailIcon from "../../assets/mail.png";
import clockIcon from "../../assets/clock.png";
import facebookIcon from "../../assets/facebook.png";
import twitterIcon from "../../assets/twitter.png";
import instagramIcon from "../../assets/instagram.png";
import bagIcon from "../../assets/bag.png";

function AboutPage() {
  return (
    <div className="page page--about">
      {/* Hero section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero__content">
            <h1 className="about-hero__title">About PawsStore</h1>
            <p className="about-hero__text">
              We're passionate about making pets and their owners happier.
            </p>
          </div>
        </div>
      </section>

      {/* Mission section */}
      <section className="about-section">
        <div className="container">
          <div className="about-mission">
            <div className="about-mission__icon-wrap">
              <img src={pawIcon} alt="" className="about-mission__icon" />
            </div>
            <h2 className="about-mission__title">Our Mission</h2>
            <p className="about-mission__text">
              At PawsStore, we believe every pet deserves the best. From cozy beds
              to durable toys and nutritious feeders, we carefully select every
              product to ensure it meets the highest standards of quality, safety,
              and comfort. Our mission is simple: make life better for pets and
              their people.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="about-section about-section--gray">
        <div className="container">
          <h2 className="about-section__title">Why Shop With Us</h2>
          <div className="about-features">
            <div className="about-feature">
              <span className="about-feature__icon about-feature__icon--orange">
                <img src={boxIcon} alt="" />
              </span>
              <h3 className="about-feature__title">Premium Quality</h3>
              <p className="about-feature__text">
                Every product is vet-recommended and tested for safety and
                durability.
              </p>
            </div>

            <div className="about-feature">
              <span className="about-feature__icon about-feature__icon--blue">
                <img src={clockIcon} alt="" />
              </span>
              <h3 className="about-feature__title">Fast Delivery</h3>
              <p className="about-feature__text">
                Free shipping on orders over $50. Most orders arrive within 3–5
                business days.
              </p>
            </div>

            <div className="about-feature">
              <span className="about-feature__icon about-feature__icon--purple">
                <img src={bagIcon} alt="" />
              </span>
              <h3 className="about-feature__title">Hassle-Free Returns</h3>
              <p className="about-feature__text">
                Not satisfied? Return any item within 30 days for a full refund.
              </p>
            </div>

            <div className="about-feature">
              <span className="about-feature__icon about-feature__icon--green">
                <img src={locationIcon} alt="" />
              </span>
              <h3 className="about-feature__title">Worldwide Shipping</h3>
              <p className="about-feature__text">
                We ship to over 50 countries with tracked delivery options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Socials */}
      <section className="about-section">
        <div className="container">
          <div className="about-contact">
            <div className="about-contact__card">
              <h2 className="about-section__title">Get in Touch</h2>
              <p className="about-contact__text">
                Have a question or suggestion? We'd love to hear from you.
              </p>
              <div className="about-contact__item">
                <img src={mailIcon} alt="" className="about-contact__item-icon" />
                <span>hello@pawsstore.com</span>
              </div>
              <div className="about-contact__item">
                <img src={locationIcon} alt="" className="about-contact__item-icon" />
                <span>123 Pet Street, New York, NY 10001</span>
              </div>
            </div>

            <div className="about-contact__card">
              <h2 className="about-section__title">Follow Us</h2>
              <p className="about-contact__text">
                Stay updated with new arrivals, deals, and pet care tips.
              </p>
              <div className="about-socials">
                <a
                  href="#"
                  className="about-socials__link"
                  aria-label="Facebook"
                >
                  <img src={facebookIcon} alt="Facebook" />
                </a>
                <a
                  href="#"
                  className="about-socials__link"
                  aria-label="Twitter"
                >
                  <img src={twitterIcon} alt="Twitter" />
                </a>
                <a
                  href="#"
                  className="about-socials__link"
                  aria-label="Instagram"
                >
                  <img src={instagramIcon} alt="Instagram" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;