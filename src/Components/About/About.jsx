import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'
const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className='about-img' />
        <img src={play_icon} className='play-icon' alt="" onClick={() => {
          {setPlayState(true)}
        }} />
      </div>
      <div className="about-right">
      <h3>ABOUT UNIVERSITY</h3>
      <h2>Nurturing tomorrow's Leaders Today</h2>
     
  <p>Located in the heart of Bhopal we offer a dynamic learning environment that attracts students and scholars from across the globe. Our diverse campus fosters cross-cultural collaboration and prepares graduates to thrive in an interconnected world.</p>
      <p>We are committed to pushing the boundaries of knowledge. Our faculty and students engage in cutting-edge research that addresses real-world problems, from sustainable development to artificial intelligence and public health.</p>
      </div>
      
    </div>
  )
}

export default About
