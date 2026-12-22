import React from 'react'


function Header({ cartCount }) {
  return (
    <header className="header">
      <h2 className="logo">Shop<span>Ease.</span></h2>

      <nav>
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#services">Services</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
      </nav>

      <div className="cart">
        🛒 Cart ({cartCount})
      </div>
    </header>
  )
}

export default Header
