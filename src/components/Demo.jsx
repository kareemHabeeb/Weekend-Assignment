import React from 'react'
import './demo.css'

const Demo = () => {
  return (
    <main className='demo'>
      <article className='demowrapper'>
        <section className='demoleft'>
            <h2>Get started easily</h2>
            <p>Tour the platform, read a few deep dives, or kickstart <br />
             your work management journey with the right <br />
              template.</p>
        </section>
        <section className='demoright'>
            <span className='demospan'>
                <h4>Try the Asana demo</h4>
                <p>See Asana in action</p>
            </span>
            <span className='demospan'>
                <h4>Discover resurces</h4>
                <p>Help articles and tutorials</p>
            </span>
            <span className='demospan'>
                <h4>Start with a template</h4>
                <p>Get started faster with a template</p>
            </span>
        </section>
      </article>
    </main>
  )
}

export default Demo
