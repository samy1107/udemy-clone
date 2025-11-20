import React from "react";
import "../assets/carousel.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function CarouselSection() {
  const cards = [
    { title: "Generative AI", learners: "1M+" },
    { title: "IT Certifications", learners: "1.4M+" },
    { title: "Data Science", learners: "8M+" },
  ];

  return (
    <section className="carousel-section">
      <div className="left-text">
        <h2>
          Learn essential <br /> career and life skills
        </h2>
        <p>
          Udemy helps you build in-demand skills fast and advance your career
          in a changing job market.
        </p>
      </div>

      <div className="carousel-wrapper">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={3}
          navigation={{
            nextEl: ".arrow-next",
            prevEl: ".arrow-prev",
          }}
          pagination={{
            clickable: true,
          }}
        >
          {cards.map((card, index) => (
            <SwiperSlide key={index}>
              <div className="card">
                <div className="placeholder-box">Placeholder</div>
                <div className="card-info">
                  <span className="learners">{card.learners}+ learners</span>
                  <h3>{card.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Arrows */}
        <button className="arrow arrow-prev">‹</button>
        <button className="arrow arrow-next">›</button>
      </div>
    </section>
  );
}
