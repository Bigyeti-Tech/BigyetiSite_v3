import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { services } from '../../data/content';

const Services = () => {
  return (
    <div id="Services" className="service-display-section section-gap-tb-165 pos-relative">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-content">
              <span className="section-tag">My Services</span>
              <h2 className="section-title">Skills</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="service-display-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="service-display-slider">
                <Swiper
                  modules={[Pagination]}
                  slidesPerView={3}
                  speed={1500}
                  loop={true}
                  spaceBetween={45}
                  pagination={{
                    el: '.service-display-dots .swiper-pagination',
                    clickable: true,
                  }}
                  breakpoints={{
                    320: {
                      slidesPerView: 1,
                    },
                    768: {
                      slidesPerView: 2,
                    },
                    1200: {
                      slidesPerView: 3,
                    },
                  }}
                >
                  {services.map((service, index) => (
                    <SwiperSlide key={index}>
                      <div className="service-box-single-item">
                        <div className="inner-shape inner-shape-top-right"></div>
                        <div className="icon">
                          <img
                            src={`/images/icon/${service.icon}`}
                            alt={service.title}
                          />
                        </div>
                        <h4 className="title">
                          <a href="#">{service.title}</a>
                        </h4>
                        <ul className="list-item">
                          {service.items.map((item, itemIndex) => (
                            <li key={itemIndex}>
                              <i className="fas fa-angle-double-right"></i> {item}
                            </li>
                          ))}
                        </ul>
                        <div className="inner-shape inner-shape-bottom-right"></div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
        <div className="service-display-dots">
          <div className="swiper-pagination"></div>
        </div>
      </div>
    </div>
  );
};

export default Services;
