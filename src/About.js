import React from 'react'
import './App.css'
import Nav from './comp/header'
import Foot from './comp/foot'
export default function about() {
  return (
    <> 
    
    <Nav></Nav>
  
  <div class="container">
    <div class="hero mt-4">
      <h1>Welcome to MyWebsite</h1>
      <p class="lead">We create simple and modern web solutions for you.</p>
      <a href="about.html" class="btn btn-light btn-lg">Learn More</a>
    </div>
  </div>

  
  <section class="py-5">
    <div class="container text-center">
      <h2 class="fw-bold mb-3">Who We Are</h2>
      <p class="text-muted">
        At <strong>MyWebsite</strong>, we are passionate about building websites and applications 
        that are user-friendly, reliable, and modern. Our goal is to help individuals 
        and businesses grow with the power of technology.
      </p>
    </div>
  </section>

  
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="fw-bold text-center mb-4">Our Services</h2>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card info-card p-3 text-center">
            <h5 class="fw-bold">Web Development</h5>
            <p class="text-muted">We design and build fast, responsive websites that work on all devices.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card info-card p-3 text-center">
            <h5 class="fw-bold">App Solutions</h5>
            <p class="text-muted">Mobile-friendly solutions to help you stay connected with your customers.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card info-card p-3 text-center">
            <h5 class="fw-bold">Support</h5>
            <p class="text-muted">We provide reliable support to keep your projects running smoothly.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  
  <section class="cta-section container my-5">
    <h2 class="fw-bold">Let’s Build Something Great!</h2>
    <p class="text-muted">Get in touch with us today and start your digital journey.</p>
    <a href="contact.html" class="btn btn-primary btn-lg">Contact Us</a>
  </section>

  <Foot></Foot>
 
  </>
  )
}
