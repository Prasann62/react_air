import React from 'react'
import './App.css'
import Nav from './comp/header'
import Foot from './comp/foot'
export default function contact() {
  return (
    <>
    
    <Nav></Nav>


     <section class="contact-section">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card contact-card p-4">
            <h2 class="fw-bold mb-3 text-center">Get in <span class="highlight">Touch</span></h2>
            <p class="text-muted text-center mb-4">We’d love to hear from you! Fill out the form below and our team will get back to you soon.</p>

            <form>
              <div class="mb-3">
                <label for="name" class="form-label">Full Name</label>
                <input type="text" class="form-control" id="name" placeholder="Enter your name"></input>
              </div>
              <div class="mb-3">
                <label for="email" class="form-label">Email Address</label>
                <input type="email" class="form-control" id="email" placeholder="Enter your email"></input>
              </div>
              <div class="mb-3">
                <label for="subject" class="form-label">Subject</label>
                <input type="text" class="form-control" id="subject" placeholder="Subject"></input>
              </div>
              <div class="mb-3">
                <label for="message" class="form-label">Message</label>
                <textarea class="form-control" id="message" rows="5" placeholder="Write your message here"></textarea>
              </div>
              <div class="d-grid">
                <button type="submit" class="btn btn-primary btn-lg">Send Message</button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  </section>


  
  <Foot></Foot>
    
    </>
  )
}
