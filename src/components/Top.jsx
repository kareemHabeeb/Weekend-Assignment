import React from 'react'
import "./top.css"

const Top = () => {
  return (
    <main className='top'>
        <article className='topwrapper'>
            <header className='tophead'>
                <h3 className='toptext'>The world’s top companies trust <br /> Asana</h3>
                <button className='topbtn'>See all case studies</button>
            </header>
            <div className='topdown'>
                <img src="src/assets/Arrow.PNG" alt="Topimage" />
            </div>
        </article>
    </main>
  )
}

export default Top
