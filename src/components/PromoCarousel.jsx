import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "../assets/PromoCarousel.css";

import UdemyPromo from "./Promo";

export default function PromoCarousel() {
  return (
    <div className="promo-wrapper">
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        navigation
        modules={[Navigation]}
      >
        <SwiperSlide><UdemyPromo /></SwiperSlide>
        <SwiperSlide><UdemyPromo /></SwiperSlide>
        <SwiperSlide><UdemyPromo /></SwiperSlide>
      </Swiper>
    </div>
  );
}
