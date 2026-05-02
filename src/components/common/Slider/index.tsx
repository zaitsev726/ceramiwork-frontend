import { FC, useState, useEffect, ReactElement } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';

export const Slider: FC<{
  sliderAction: (tab: string) => void;
  slides: {
    label: string;
    value?: string | number;
    additional?: string;
    element?: ReactElement;
    breakpointsCount?: number;
    ignoreAdditional?: boolean;
  }[];
  customClass: string;
  initialValue?: number;
}> = ({ sliderAction, slides, customClass, initialValue = 0 }) => {
  const [selected, setSelect] = useState(initialValue);

  const selTab = (index: number) => {
    if (
      slides[index]?.additional &&
      (slides[index]?.ignoreAdditional === undefined || slides[index]?.ignoreAdditional === false)
    ) {
      return;
    }
    setSelect(index);
    sliderAction(slides[index]?.value);
  };

  return (
    <Swiper
      loop={true}
      scrollbar={{
        hide: true
      }}
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 16
        },
        500: {
          slidesPerView: 2,
          spaceBetween: 16
        },
        744: {
          slidesPerView: 3,
          spaceBetween: 16
        },
        1000: {
          slidesPerView: slides.length > 4 ? 4 : slides.length,
          spaceBetween: 8
        },
        1280: {
          slidesPerView: slides.length > 5 ? 5 : slides.length,
          spaceBetween: 16
        },
        1400: {
          slidesPerView: slides.length > 5 ? 5 : slides.length,
          spaceBetween: 24
        },
        1900: {
          slidesPerView: slides.length > 6 ? 6 : slides.length,
          spaceBetween: 24
        }
      }}
      modules={[Scrollbar]}
      className={`${customClass}__swiper ${customClass}-swiper`}>
      <div className={`${customClass}-swiper__wrapper swiper-wrapper`}>
        {slides.map((tab, key) => {
          return (
            <SwiperSlide
              key={key}
              onClick={() => {
                selTab(key);
              }}
              className={
                key === selected
                  ? `slide-selected ${customClass}-swiper__slide ${customClass}-swiper-slide`
                  : `${customClass}-swiper__slide ${customClass}-swiper-slide`
              }>
              <div className={`slide-text ${customClass}-swiper-slide__text`}>
                <span className={`slide-text__name ${customClass}-swiper-slide__name`}>
                  {tab.label}
                </span>
                {tab?.additional && (
                  <span className={`slide-text__soon ${customClass}-swiper-slide__soon`}>
                    {tab?.additional}
                  </span>
                )}
              </div>
              <div
                className={
                  key === selected
                    ? `slide-img slide-img--active ${customClass}-swiper-slide__img ${customClass}-swiper-slide__img--active`
                    : `slide-img ${customClass}-swiper-slide__img`
                }>
                {tab.element ? tab.element : <></>}
              </div>
            </SwiperSlide>
          );
        })}
      </div>
    </Swiper>
  );
};
