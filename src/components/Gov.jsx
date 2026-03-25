import React from 'react'
import "./gov.css"

const Gov = () => {
  return (
    <main className='gov'>
      <article className='govwrapper'>
        <div className='govcontent'>
            <img className='govimg' src="https://assets.asana.biz/transform/9d71c62a-0d94-48e1-a980-68a38f671b00/web-uses-governmentindustry-asanagovdesktop-en-US?io=transform:fill,width:768&format=webp" alt="logo" />
            <span className='govtext'>
                <h4 className='govbold'>Stay secure and compliant with Asana Gov</h4>
                <p className='govlight'>Asana Gov empowers government agencies to coordinate critical work— <br />from strategic planning to rapid response—on a platform that’s easy to <br />implement, scales seamlessly, and meets your compliance needs.</p>
            </span>
            <button className='govbtn'>Check Out Asana Gov</button>
        </div>
      </article>
    </main>
  )
}

export default Gov
