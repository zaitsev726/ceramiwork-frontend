import Swiper from 'swiper';

export const initMarketsSlider = () => {
  return new Swiper('.projects-navigation__swiper', {
    // Optional parameters
    loop: true,
    scrollbar: {
      el: '.swiper-scrollbar',
      // draggable: true,
      snapOnRelease: true
    },
    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 'auto',
        spaceBetween: 8
      },
      550: {
        slidesPerView: 2,
        spaceBetween: 8
      },
      830: {
        slidesPerView: 3,
        spaceBetween: 20
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 20
      }
    }
  });
};

export const initDocumentSlider = () => {
  return new Swiper('.documents__swiper', {
    // Optional parameters
    loop: true,
    scrollbar: {
      el: '.swiper-scrollbar',
      draggable: true
    },
    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 'auto',
        spaceBetween: 8
      },
      530: {
        slidesPerView: 2,
        spaceBetween: 8
      },
      775: {
        slidesPerView: 3,
        spaceBetween: 8
      },
      1050: {
        slidesPerView: 4,
        spaceBetween: 8
      },
      1280: {
        slidesPerView: 5,
        spaceBetween: 8
      }
    }
  });
};

export const initOrdersSlider = () => {
  return new Swiper('.orders-role__swiper', {
    // Optional parameters
    loop: true,
    scrollbar: {
      el: '.swiper-scrollbar',
      // draggable: true,
      snapOnRelease: true
    },
    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 'auto',
        spaceBetween: 8
      },
      530: {
        slidesPerView: 2,
        spaceBetween: 8
      },
      775: {
        slidesPerView: 3,
        spaceBetween: 8
      },
      1050: {
        slidesPerView: 4,
        spaceBetween: 8
      },
      1280: {
        slidesPerView: 5,
        spaceBetween: 8
      }
    }
  });
};
