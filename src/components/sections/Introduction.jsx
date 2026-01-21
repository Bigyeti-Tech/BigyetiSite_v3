import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { introSlides } from '../../data/content';

const Introduction = () => {
  return (
    <div id="Intro" className="testimonial-display-section section-gap-tb-165 section-bg">
      <div className="testimonial-display-box d-flex flex-column align-items-center d-xl-block pos-relative">
        <div className="container overflow-hidden">
          <div className="row">
            <div className="col d-xl-flex justify-content-xl-end">
              <div className="section-content pos-relative">
                <span className="section-tag">Introduction</span>
                <h2 className="section-title">So, what is this?</h2>
              </div>
            </div>
          </div>

          <div className="testimonial-display-wrapper">
            <div className="row">
              <div className="col-12">
                <div className="testimonial-display-slider">
                  <Swiper
                    modules={[Navigation]}
                    slidesPerView={2}
                    loop={true}
                    navigation={{
                      nextEl: '.testimonial-display-box .button-next',
                      prevEl: '.testimonial-display-box .button-prev',
                    }}
                    breakpoints={{
                      0: {
                        slidesPerView: 1,
                      },
                      992: {
                        spaceBetween: 80,
                        slidesPerView: 2,
                      },
                      1200: {
                        spaceBetween: 100,
                      },
                      1400: {
                        spaceBetween: 150,
                      },
                      1800: {
                        spaceBetween: 175,
                      },
                    }}
                  >
                    {introSlides.map((slide, index) => (
                      <SwiperSlide key={index}>
                        <div className="testimonial-slider-single-item">
                          <div className="inner-shape inner-shape-top-right"></div>
                          <div className="content">
                            <span className="icon">"</span>
                            <p className="text">{slide}</p>
                            <div className="info"></div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="default-nav-style mt-5 mt-xl-0">
          <div className="slider-button button-prev">
            <i className="fas fa-angle-double-left"></i>
          </div>
          <div className="slider-button button-next">
            <i className="fas fa-angle-double-right"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;
