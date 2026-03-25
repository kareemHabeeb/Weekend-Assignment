import React from 'react'
import "./connect.css"
import { Connects } from './Data'

const Connect = () => {
  return (
    <main className='connect'>
      <article className='connectwrapper'>
        <section className='connect1'>
            <h3>Connect over 300+ <br />integrations</h3>
            <p>Asana connects with the enterprise tools <br />your organization already uses, right out of the box.</p>
            <button>See all interations</button>
        </section>
        <span className='row'>
          {Connects.map((item)=>
        <div key={item.id} className='connectcards'> 
           <img className='connectimg' src={item.image} alt="image" />
        </div>
        )}
        </span>
      </article>
    </main>
  )
}

export default Connect
