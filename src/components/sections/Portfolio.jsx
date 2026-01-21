import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { projects } from '../../data/content';

const Portfolio = () => {
  return (
    <div id="Portfolio" className="project-display-section section-gap-tb-165">
      <div className="project-display-box">
        <div className="container">
          <div className="row">
            <div className="col-12 col-xl-12 d-block d-md-flex justify-content-between">
              <div className="section-content pos-relative">
                <span className="section-tag">Awesome Portfolio</span>
                <h2 className="section-title">My Recent Projects</h2>
              </div>

              <div className="default-nav-style mt-6 mb-6 mb-md-0">
                <div className="slider-button button-prev">
                  <i className="fas fa-angle-double-left"></i>
                </div>
                <div className="slider-button button-next">
                  <i className="fas fa-angle-double-right"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="project-display-wrapper">
          <div className="project-display-slider">
            <Swiper
              modules={[Navigation]}
              spaceBetween={50}
              effect="slide"
              speed={1500}
              navigation={{
                nextEl: '.project-display-box .button-next',
                prevEl: '.project-display-box .button-prev',
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                992: {
                  slidesPerView: 2,
                },
                1800: {
                  centeredSlides: true,
                  slidesPerView: 3,
                },
              }}
            >
              {projects.map((project, index) => (
                <SwiperSlide key={index}>
                  <div className="project-box-single-item">
                    <div className="img-box">
                      <div className="bg-overlay"></div>
                      <div className="bg-image">
                        <img
                          src={`/images/project/${project.bgImage}`}
                          alt={project.title}
                        />
                      </div>
                      <div className="image">
                        <img
                          src={`/images/project/${project.logo}`}
                          alt={project.title}
                        />
                      </div>
                    </div>
                    <div className="content">
                      <h4 className="title">
                        {project.link ? (
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            {project.title}
                          </a>
                        ) : (
                          project.title
                        )}
                      </h4>

                      <ul className="catagory-nav-item">
                        <li>
                          {project.link ? (
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                              {project.category}
                            </a>
                          ) : (
                            project.category
                          )}
                        </li>
                      </ul>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
