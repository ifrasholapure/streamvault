/**
 * Image URLs - Public folder paths for fast, reliable loading
 */
export const IMAGES = {
  heroBanner: '/images/hero-banner.svg',
  logo: '/images/logo.svg',
  sv:'/images/sv.jpg',
  placeholderPoster: '/images/placeholder-poster.svg',
  // Category placeholders (use genre for fallback)
  categories: {
    Action: '/images/placeholder-poster.svg',
    Drama: '/images/placeholder-poster.svg',
    Comedy: '/images/placeholder-poster.svg',
    Thriller: '/images/placeholder-poster.svg',
    Horror: '/images/placeholder-poster.svg',
    Romance: '/images/placeholder-poster.svg',
  },
};

export const getFallbackForGenre = (genre) =>
  IMAGES.categories[genre] || IMAGES.placeholderPoster;
