import React from 'react'
import './css/Contact.css'
import vid from './aspects/video.mp4'
const Contact = () => {
  return (
    <div>
      <form className='contact' >
        <label>Contact Us</label><br/>
        <label>Name</label><br/>
        <input type='text' placeholder='Name' /><br/>
        <label>Email</label><br/>
        <input type='email' placeholder='Email' /><br/>
        <label>Message</label><br/>
        <textarea placeholder='Message'></textarea><br/>
        <button type='submit' className='color'>Submit</button>
      </form>
      <div className='video'>
      <video src={vid} autoPlay></video>
      </div>
    </div>
  )
}

export default Contact