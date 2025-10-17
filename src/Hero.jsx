import heroImg from "./assets/hero.svg";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lomo affogato chambray, next level knausgaard four dollar toast
            heirloom ethical wayfarers ramps artisan fam yes plz pinterest
            solarpunk. Vice twee Brooklyn fam pour-over, vexillologist roof
            party street art tousled fashion axe flexitarian cronut. Paleo trust
            fund cornhole, waistcoat 3 wolf moon neutral milk hotel chillwave
            sartorial succulents pickled dreamcatcher gentrify.{" "}
          </p>
        </div>
        <div className="img-container">
          <img src={heroImg} alt="women" className="img" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
