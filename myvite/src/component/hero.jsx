
function Hero({ title, description, buttonText, image }) {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <h1>{title}</h1>
        <p>{description}</p>

        <a href="#products" className="shop-btn">
          {buttonText}
        </a>
      </div>

      <div className="hero-image">
        <img src={image} alt="Shopping" />
      </div>

    </section>
  )
}

export default Hero
