# Home Page Images

Add images here for use on the home page.

## Folder structure

- **hero/** – Hero banner / featured images (e.g. `hero-banner.jpg`)
- **categories/** – Category icons or thumbnails (Action, Drama, Comedy, etc.)

## Usage in React

Import images from assets:

```jsx
// Using @assets alias (from src/)
import heroBanner from '@assets/images/hero/hero-banner.jpg';

<img src={heroBanner} alt="Hero" />
```

Or use relative path:

```jsx
import heroBanner from '../assets/images/hero/hero-banner.jpg';
```

## Recommended sizes

- Hero banner: 1920×1080 or 2560×1440 (16:9)
- Category thumbnails: 400×600 (2:3 poster ratio)
- Logos/icons: 200×200 or SVG
