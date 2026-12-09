import React from 'react'

const Footer = () => {
  return (
    <div className='mt-5'>
        <section className="row bg-dark text-light p-4">
            <div className="col-md-4">
                <h2 className='text-white'>About Us</h2>
                <p>At SomaCart, we believe that every great learning journey begins with the right tools. We are an online shopping platform dedicated to providing students, parents, teachers and educational institutions with convenient access to quality school essentials at affordable prices.</p>
            </div>
            <div className="col-md-4">
                <h2 className='text-white'>Contact Us</h2>
                <input type="email" className="form-control"  placeholder='Enter your email'/><br />
                <textarea name="" id="" className="form-control" placeholder='Leave a message'></textarea><br />
                <button className="btn btn-danger w-100">Send Message</button>
            </div>
            <div className="col-md-4">
                <h2 className='text-white'>Stay Connected</h2>
                <a href="https://facebook.com">
                    <img src="/images/facebook.svg" alt="fb" width="100" className='m-2'/>
                </a>
                <a href="https://instagram.com">
                    <img src="/images/instagram.svg" alt="ig" width="100" className='m-2' />
                </a>
                <a href="https://x.com">
                    <img src="/images/twitter-x.svg" alt="x" width="100" className='m-2' />
                </a>
            </div>
        </section>
        <footer className='bg-white p-3 text-center text-dark'>
            <b>Developed by E.H.K 2026</b>
        </footer>
    </div>
  )
}

export default Footer