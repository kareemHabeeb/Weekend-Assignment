import React from 'react'
import './asana.css'
import { Data } from './Data'

const Asana = () => {
  return (
    <main className='asana'>
      <article className='asanawrapper'>
        <h1 className='asanaHead'>See how Asana keeps work <br /> moving across use cases</h1>
        <div className='asanacards'>
            {Data.map((item)=>(
            <span className='propcard' key={item.id}>
                <img className='cardimg' src={item.image} alt="Card" />
                <h2 className='cardtitle'>{item.title}</h2>
                <p className='cardcomment'>{item.comment}</p>
                <p className='cardpush'>{item.push}</p>
            </span>
            ))}
        </div>
      </article>
    </main>
  )
}

export default Asana
