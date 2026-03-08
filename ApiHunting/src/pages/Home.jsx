import React from 'react'

const Home = () => {
  return (
    <>
      <h1 className='text-center'>WELCOM TO ANIME WORLD</h1>
      <img src="/src/assets/animebanner2.png" alt="no image " id='img' />
      <div className="text">

          <h3>🏠 Welcome to AniVerse!</h3>
          <p>
            🌟 Discover. Watch. Love Anime.
            Step into the world of anime magic — from action-packed adventures and heartwarming slice-of-life stories to mind-bending thrillers and epic fantasy worlds. AniVerse brings you a curated collection of your favorite anime series and the latest trending titles.

            Browse thousands of shows, read episode details, explore genres, and stay updated on what's hot in the anime universe.

          </p>
        </div>
      <div className='container'>
     <div className="row p-3">
      <div className="col-12 col-sm-12 col-md-4 col-lg-4 shadow p-3">
        <div className="card p-3" id='card'>
        <h5>Basic</h5>
        <h3>$0.00/m</h3>
        <hr/>
        <p>❌No Sub-titles</p>
        <p>❌Keep on Adds</p>
        <p>One Language only</p>
        <p>❌No Download</p>
        <button className='btn btn-outline-info'>Try this</button>
        </div>
      </div>
      <div className="col-12 col-sm-12 col-md-4 col-lg-4 shadow  p-3">
      <div className="card p-3" id='card'>
        <h5>Premium</h5>
        <h3>$4.00/m</h3>
        <hr />
        <p>✅On Sub-titles</p>
        <p>❎Two Adds/Episode</p>
        <p>✅Multi Languages</p>
        <p>one divice only</p>
        <p>✅Download</p>
        <button className='btn btn-outline-info'>Get Plane</button>
      </div>
      </div>
      <div className="col-12 col-sm-12 col-md-4 col-lg-4 shadow  p-3">
      <div className="card p-3" id='card'>
        <h5>Ultra Premium</h5>
        <h3>$6.00/m</h3>
        <hr />
        <p>✅On Sub-titles</p>
        <p>✅Add Free</p>
        <p>✅Multi Languages</p>
        <p>two divices</p>
        <p>✅Download</p>
        <button className='btn btn-outline-info'>Get Plane</button>
        </div>
      </div>
     </div>

               {/* FAQ Section */}
        <div className="mt-5 text-start my-4">
          <h3 className="text-center mb-4">Frequently Asked Questions</h3>
          <div className="accordion" id="faqAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header" id="faqOne">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                  Can I switch plans later?
                </button>
              </h2>
              <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  Yes, you can upgrade or downgrade your plan at any time from your dashboard.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="faqTwo">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                  Is there a free trial for paid plans?
                </button>
              </h2>
              <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  Yes! We offer a 14-day free trial on both Standard and Premium plans. No credit card required.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="faqThree">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                  Do I need to install anything?
                </button>
              </h2>
              <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  No installations required. Everything is fully cloud-based and ready to use after signup.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="faqFour">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour">
                  Can I cancel anytime?
                </button>
              </h2>
              <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  Yes, cancel anytime from your account settings. No hidden fees or contracts.
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* FAQ'S Section End */}
      </div>
    </>
  )
}

export default Home
