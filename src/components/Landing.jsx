import React from 'react'
import './landing.css'

const Landing = () => {
  return (
    <main className='wrapper'>
        <article className='semiWrapper'>
      <nav className='navBar'>
        <span className='navLeft'>
            <h3 className='logo'>
                <img src="src/assets/asana-logo-1200x1200.png" alt="image" />
                asana
                </h3>
            <p>Product</p>
            <p>Solutions</p>
            <p>Learning & support</p>
            <p>Pricing</p>
        </span>
        <span className='navRight'>
            <p>Contact sales</p>
            <p>Log in</p>
            <button className='navbtn'>Get started</button>
        </span>
      </nav>
        <div className='landholder'>
            <h4 className='landTextUp'>Supercharge your teams <br />
                with AI that gets work done</h4>
            <p className='landTextDown'>Give your teams AI that understands their work, keeps projects moving, and gets <br />
             better the more your teams use it.</p>
            <div className='landbtn'>
                <button className='landbtn1'>Get started</button>
                <button className='landbtn2'>Contact sales</button>
            </div>
        </div>
      </article>
    </main>
  )
}

export default Landing
