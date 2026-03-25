import React from 'react'
import "./platform.css"

const Platform = () => {
  return (
    <main className='platform'>
      <article className='platHolder'>
        <h1 className='platHeader'>The platform for human + AI <br/> collaboration</h1>
        <div className='platBelow'>
            <nav className='platTop'>
                <button className='bt1'>Marketing</button>
                <button className='bt2'>Operations</button>
                <div className='smallbtn'>IT</div>
                <button className='bt3'>Leadership</button>
            </nav>
            <article className='platDown'>
                <img className='platLeft' src="https://assets.asana.biz/transform/a06e7cef-41f6-4474-b06e-ae0e43501edb/homepage_ai_update?io=transform:fill,width:960&format=webp" alt="Image" />
                <span className='platright'>
                    <h1>Maximize campaign ROI</h1>
                    <span>
                    <li>Streamline campaign management</li>
                    <li>Enhance creative production</li>
                    <li>Manage events and editorial calendars</li>
                    </span>
                    <button>Get started</button>
                </span>
            </article>
        </div>
      </article>
    </main>
  )
}

export default Platform
