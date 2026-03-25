import React from 'react'
import'./forestter.css'

const Forrester = () => {
  return (
    <main className='forest'>
      <article className='forestwrapper'>
        <div className='forestdiv'>
            <img src="https://assets.asana.biz/transform/8d1a1cac-7296-49b4-b09a-f0e032bf7ae9/2025-Forrester-CWM-Card-Image?io=transform:fill,width:960&format=webp" alt="image" />
            <p>A Leader in The Forrester Wave: <br />
            Collaborative Work Management Tools <br />
             2025 Report</p>
            <li>Get the Report</li>
        </div>
        <div className='forestdiv'>
            <img src="https://assets.asana.biz/transform/ace1daba-48cc-4d84-8f77-b14f65bd9cff/thumbnail_gartnerlogoupdate_static?io=transform:fill,width:1120&format=webp" alt="image" />
            <p>A Leader in the 2025 Gartner Magic<br />
            Quadrant for Collaborative Work <br />
             Management three years in a row</p>
            <li>Learn more</li>
        </div>
        <div className='forestdiv'>
            <img src="https://assets.asana.biz/transform/3fe8cd2a-6a9a-4c71-96d7-acd70b2682d0/compare-monday-fy26-experts-g2?io=transform:fill,width:960&format=webp" alt="image" />
            <p>A leader in Work Management and OKR<br />
            Software with more than 12,000 user <br />
            reviews</p>
            <li>Read users reviews</li>
        </div>
      </article>
    </main>
  )
}

export default Forrester
