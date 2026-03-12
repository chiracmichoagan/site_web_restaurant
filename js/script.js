// import images as relative image path won't work with vite/vercel.
import check from '../assets/check.svg';
import star from '../assets/star.svg';
import Plats12 from '../assets/Plats-12.png';
import Plats11 from '../assets/Plats-11.png';
import Plats10 from '../assets/Plats-10.png';

import AOS from 'aos';
import 'aos/dist/aos.css';

// Init AOS animation
AOS.init({
  duration: 1000,
  offset: 100,
});

const trendingPlatss = [
  'Make Plats',
  'Nigiri Plats',
  'Oshizushi',
  'Temaki Plats',
  'Uramaki Plats',
  'Inari Plats',
];

const trendingDrinks = [
  'Oruncha',
  'Ofukucha',
  'Sakura Tea',
  'Kombu-cha',
  'Aojiru',
  'Mugicha',
];

const cards = [
  {
    imgSrc: Plats12,
    alt: 'Plats-12',
    title: 'Chezu Plats',
    rating: '4.8',
    price: '$21.00',
  },
  {
    imgSrc: Plats11,
    alt: 'Plats-11',
    title: 'Originale Plats',
    rating: '4.8',
    price: '$21.00',
    active: true,
  },
  {
    imgSrc: Plats10,
    alt: 'Plats-10',
    title: 'Ramen Legendo',
    rating: '4.8',
    price: '$21.00',
  },
];
