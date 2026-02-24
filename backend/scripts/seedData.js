/**
 * Seed script - Sample movies and admin user
 * Run: node scripts/seedData.js (from backend folder)
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Movie from '../models/Movie.js';
import Profile from '../models/Profile.js';

dotenv.config();

// Local poster images in frontend/public/images/movies/
const img = (name) => `/images/movies/${name}`;

const sampleMovies = [
  {
    title: 'Venom 3',
    description: 'Tom Hardy returns as Eddie Brock and Venom in the third installment. The symbiote and host face their greatest threat yet.',
    type: 'movie',
    poster: img('venom3.png'),
    thumbnail: img('venom3.png'),
    banner: img('venom3.png'),
    trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Action', 'Sci-Fi'],
    year: 2025,
    rating: 8.2,
    duration: 120,
    cast: ['Tom Hardy'],
    director: 'Kelly Marcel',
    isTrending: true,
    isNewRelease: true,
    isFeatured: true,
    minSubscriptionPlan: 'basic',
    adultContent: false
  },
  {
    title: 'Avengers: Age of Ultron',
    description: 'When Tony Stark tries to jumpstart a dormant peacekeeping program, things go awry and Earth\'s Mightiest Heroes must stop the villainous Ultron.',
    type: 'movie',
    poster: img('avengers-ultron.png'),
    thumbnail: img('avengers-ultron.png'),
    banner: img('avengers-ultron.png'),
    trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Action', 'Sci-Fi'],
    year: 2015,
    rating: 7.3,
    duration: 141,
    cast: ['Robert Downey Jr.', 'Chris Hemsworth', 'Mark Ruffalo', 'Chris Evans', 'Scarlett Johansson'],
    director: 'Joss Whedon',
    isTrending: true,
    isNewRelease: false,
    isFeatured: true,
    minSubscriptionPlan: 'standard',
    adultContent: false
  },
  {
    title: 'Until Dawn',
    description: 'Eight friends trapped on a remote mountain retreat must survive until dawn. A thrilling horror experience where every choice matters.',
    type: 'movie',
    poster: img('until-dawn.png'),
    thumbnail: img('until-dawn.png'),
    banner: img('until-dawn.png'),
    trailerUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Horror', 'Thriller'],
    year: 2015,
    rating: 8.0,
    duration: 90,
    cast: ['Rami Malek', 'Hayden Panettiere'],
    director: 'Supermassive Games',
    isTrending: true,
    isNewRelease: false,
    isFeatured: false,
    minSubscriptionPlan: 'basic',
    adultContent: false
  },
  {
    title: 'Sonu Ke Titu Ki Sweety',
    description: 'When Titu decides to marry Sweety, his best friend Sonu is convinced she is not the right girl. A hilarious battle of wits ensues.',
    type: 'movie',
    poster: img('sonu-ke-titu-ki-sweety.png'),
    thumbnail: img('sonu-ke-titu-ki-sweety.png'),
    banner: img('sonu-ke-titu-ki-sweety.png'),
    trailerUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Comedy', 'Romance'],
    year: 2018,
    rating: 7.5,
    duration: 139,
    cast: ['Kartik Aaryan', 'Nushrratt Bharuccha', 'Sunny Singh'],
    director: 'Luv Ranjan',
    isTrending: false,
    isNewRelease: false,
    isFeatured: false,
    minSubscriptionPlan: 'free',
    adultContent: false
  },
  {
    title: 'Stree 2',
    description: 'The horror-comedy sequel returns. When a mysterious entity terrorizes the town, our heroes must uncover the truth behind the legend.',
    type: 'movie',
    poster: img('stree2.png'),
    thumbnail: img('stree2.png'),
    banner: img('stree2.png'),
    trailerUrl: 'https://www.youtube.com/embed/DzfpyUB60YY',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Horror', 'Comedy'],
    year: 2024,
    rating: 7.8,
    duration: 135,
    cast: ['Shraddha Kapoor', 'Rajkummar Rao', 'Pankaj Tripathi'],
    director: 'Amar Kaushik',
    isTrending: true,
    isNewRelease: true,
    isFeatured: true,
    minSubscriptionPlan: 'basic',
    adultContent: false
  },
  {
    title: 'The Adam Project',
    description: 'A time-traveling pilot teams up with his younger self and his late father to come to terms with his past while saving the future.',
    type: 'movie',
    poster: img('adam-project.png'),
    thumbnail: img('adam-project.png'),
    banner: img('adam-project.png'),
    trailerUrl: 'https://www.youtube.com/embed/0pdqf4P9MB8',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Sci-Fi', 'Action', 'Drama'],
    year: 2022,
    rating: 6.7,
    duration: 106,
    cast: ['Ryan Reynolds', 'Walker Scobell', 'Mark Ruffalo'],
    director: 'Shawn Levy',
    isTrending: false,
    isNewRelease: false,
    isFeatured: false,
    minSubscriptionPlan: 'basic',
    adultContent: false
  },
  {
    title: 'Khichdi The Movie',
    description: 'The Prajapati family returns in this hilarious comedy. Chaos ensues when the eccentric family faces their biggest adventure yet.',
    type: 'movie',
    poster: img('khichdi.png'),
    thumbnail: img('khichdi.png'),
    banner: img('khichdi.png'),
    trailerUrl: 'https://www.youtube.com/embed/LHOtME2DL4g',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Comedy'],
    year: 2010,
    rating: 7.2,
    duration: 115,
    cast: ['Supriya Pathak', 'Rajeev Mehta', 'Anang Desai'],
    director: 'Aatish Kapadia',
    isTrending: false,
    isNewRelease: false,
    isFeatured: false,
    minSubscriptionPlan: 'free',
    adultContent: false
  },
  {
    title: 'Jailer',
    description: 'A retired jailer goes on a manhunt to find his son\'s killers. But the road leads him to a familiar, albeit a bit darker place.',
    type: 'movie',
    poster: img('jailer.png'),
    thumbnail: img('jailer.png'),
    banner: img('jailer.png'),
    trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Action', 'Thriller', 'Drama'],
    year: 2023,
    rating: 7.8,
    duration: 169,
    cast: ['Rajinikanth', 'Mohanlal', 'Shiva Rajkumar'],
    director: 'Nelson Dilipkumar',
    isTrending: true,
    isNewRelease: false,
    isFeatured: true,
    minSubscriptionPlan: 'standard',
    adultContent: false
  },
  {
    title: 'Saiyaara',
    description: 'A romantic drama about love, longing, and the journey of two souls finding each other against the backdrop of breathtaking landscapes.',
    type: 'movie',
    poster: img('saiyaara.png'),
    thumbnail: img('saiyaara.png'),
    banner: img('saiyaara.png'),
    trailerUrl: 'https://www.youtube.com/embed/0pdqf4P9MB8',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Romance', 'Drama'],
    year: 2018,
    rating: 6.5,
    duration: 118,
    cast: ['Arjun Kapoor', 'Parineeti Chopra'],
    director: 'Mohit Suri',
    isTrending: false,
    isNewRelease: false,
    isFeatured: false,
    minSubscriptionPlan: 'basic',
    adultContent: false
  },
  {
    title: 'Humshakals',
    description: 'Three friends find themselves in a mental asylum where they meet their lookalikes. A chaotic comedy of mistaken identities.',
    type: 'movie',
    poster: img('humshakals.png'),
    thumbnail: img('humshakals.png'),
    banner: img('humshakals.png'),
    trailerUrl: 'https://www.youtube.com/embed/LHOtME2DL4g',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Comedy'],
    year: 2014,
    rating: 4.5,
    duration: 159,
    cast: ['Saif Ali Khan', 'Riteish Deshmukh', 'Ram Kapoor'],
    director: 'Sajid Khan',
    isTrending: false,
    isNewRelease: false,
    isFeatured: false,
    minSubscriptionPlan: 'free',
    adultContent: false
  },
  {
    title: 'Now You See Me Now You Don\'t',
    description: 'The Four Horsemen return for another mind-bending heist. The illusionists must pull off their most daring trick yet.',
    type: 'movie',
    poster: img('now-you-see-me.png'),
    thumbnail: img('now-you-see-me.png'),
    banner: img('now-you-see-me.png'),
    trailerUrl: 'https://www.youtube.com/embed/4OtM9j2lcUA',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Thriller', 'Drama'],
    year: 2024,
    rating: 7.0,
    duration: 129,
    cast: ['Jesse Eisenberg', 'Isla Fisher', 'Dave Franco', 'Daniel Radcliffe'],
    director: 'Ruben Fleischer',
    isTrending: true,
    isNewRelease: true,
    isFeatured: false,
    minSubscriptionPlan: 'standard',
    adultContent: false
  },
  {
    title: 'Ballerina',
    description: 'From the world of John Wick. A young female assassin seeks vengeance against the people who killed her family.',
    type: 'movie',
    poster: img('ballerina.png'),
    thumbnail: img('ballerina.png'),
    banner: img('ballerina.png'),
    trailerUrl: 'https://www.youtube.com/embed/0pdqf4P9MB8',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    genre: ['Action', 'Thriller'],
    year: 2025,
    rating: 7.5,
    duration: 106,
    cast: ['Ana de Armas', 'Keanu Reeves', 'Ian McShane'],
    director: 'Len Wiseman',
    isTrending: true,
    isNewRelease: true,
    isFeatured: true,
    minSubscriptionPlan: 'premium',
    adultContent: false
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ott_platform');
    console.log('MongoDB connected');

    // Create admin user (password: admin123)
    const adminExists = await User.findOne({ email: 'admin@ott.com' });
    if (!adminExists) {
      const admin = await User.create({
        email: 'admin@ott.com',
        password: 'admin123',
        role: 'admin'
      });
      await Profile.create({ user: admin._id, name: 'Admin', avatar: 'avatar1' });
      console.log('Admin created: admin@ott.com / admin123');
    }

    // Create sample user (password: user123)
    const userExists = await User.findOne({ email: 'user@test.com' });
    if (!userExists) {
      const user = await User.create({
        email: 'user@test.com',
        password: 'user123',
        role: 'user',
        subscriptionPlan: 'basic',
        subscriptionStatus: 'active'
      });
      await Profile.create({ user: user._id, name: 'Main', avatar: 'avatar1' });
      await Profile.create({ user: user._id, name: 'Kids', avatar: 'avatar2', isKidsProfile: true });
      console.log('User created: user@test.com / user123');
    }

    // Clear existing movies and seed with new posters
    await Movie.deleteMany({});
    await Movie.insertMany(sampleMovies);
    console.log(`${sampleMovies.length} movies seeded with your poster images`);

    console.log('Seed completed!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
