
// import headr from "./component/headr";


// function App() {


//   return (
//     <>
   

// <div>
    
//       <headr
//       home="a"
//       services="h"
//       contectus="j"
//       />
    
//       <Student id="student"
//      name="Rahul"
//       classname="BCA"
//      qualification="Graduate"  
//  name="Priya" class="MCA"  qualification="pass"  
//  name="Amit" class="B.Tech" qualification="pass"
//       />
//       {<Student name="Rahul" class="BCA"  qualification="pass"  /> }
//       { <Student name="Priya" class="MCA"  qualification="pass"  /> }
//       { <Student name="Amit" class="B.Tech" qualification="pass"   /> }
//     </div>
                

//     </>
//   )
// }

// export default App

// import { useState } from 'react'

import Header from "./components/Header"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Product from ./components/add
import Footer from './components/Footer'

import './App.css'

function App() {

  const [cart, setCart] = useState(0)

  const services = [
    {
      icon: "🚚",
      title: "Free Delivery",
      description: "Free shipping on orders above ₹999"
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      description: "100% secure online payment"
    },
    {
      icon: "↩️",
      title: "Easy Returns",
      description: "Easy 7 days return policy"
    },
    {
      icon: "🎧",
      title: "24/7 Support",
      description: "We are always here to help"
    }
  ]

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 2999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Backpack",
      price: 1499,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
  ]

  return (
    <>
      <Header cartCount={cart} />

      <Hero
        title="Discover Your Style"
        description="Shop the latest products at amazing prices. Find everything you need in one place."
        buttonText="Shop Now"
        image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
      />

      <section className="services-section" id="services">
        <h2>Our Services</h2>

        <div className="services-container">
          {services.map((item) => (
            <Services
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section className="products-section" id="products">
        <h2>Our Products</h2>

        <div className="products-container">
          {products.map((item) => (
            <Product
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              onAdd={() => setCart(cart + 1)}
            />
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>About ShopEase</h2>
        <p>
          ShopEase is your trusted online shopping destination.
          We bring quality products, affordable prices and
          excellent customer service together.
        </p>
      </section>

      <section className="newsletter">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Get updates about new products and special offers.</p>

        <form onSubmit={(e) => {
          e.preventDefault()
          alert("Thank you for subscribing!")
        }}>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      <Footer />
    </>
  )
}

export default App

