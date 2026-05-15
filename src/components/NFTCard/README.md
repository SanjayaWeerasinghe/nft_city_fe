# NFT Card Component 🎨

A modern, responsive, and premium NFT card component for your NFT marketplace built with React.

![NFT Card Preview](https://img.shields.io/badge/Status-Ready-success)
![React](https://img.shields.io/badge/React-18+-blue)
![Responsive](https://img.shields.io/badge/Responsive-Yes-green)

## ✨ Features

- 🎨 **Modern & Premium Design** - Clean, minimalist aesthetic inspired by OpenSea and Magic Eden
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🌓 **Dark Mode Support** - Automatic dark mode detection with manual override support
- ⚡ **Smooth Animations** - Hover effects, transitions, and micro-interactions
- 🔍 **Image Loading States** - Beautiful loading animations with skeleton screens
- 🎬 **Video Support** - Handles both image and video NFTs seamlessly
- ♿ **Accessible** - WCAG compliant with keyboard navigation and screen reader support
- 🎭 **Glassmorphism** - Optional glass effect for premium look
- 🚀 **Performance Optimized** - Lazy loading images, optimized animations

## 📦 Installation

The component is already created in your project at:
```
/src/components/NFTCard/
├── NFTCard.jsx
├── NFTCard.css
├── NFTCardExample.jsx
└── README.md
```

## 🚀 Quick Start

### Basic Usage

```jsx
import NFTCard from './components/NFTCard/NFTCard';

function MyMarketplace() {
  const nftItem = {
    _id: "69120e3ab0fb3d90090e787e",
    title: "Cosmic Dreams",
    description: "A beautiful digital artwork...",
    price: 20,
    royalties: 10,
    resource_url: "image.png",
    resource_type: "png",
    user_name: "rabazz",
    owner_details: { user_name: "rabazz" },
    timestamps: { created_At: "2025-11-10T16:09:30.784Z" },
    active_order: { price: 20 }
  };

  return <NFTCard item={nftItem} />;
}
```

### Grid Layout

```jsx
import NFTCard from './components/NFTCard/NFTCard';
import './components/NFTCard/NFTCard.css';

function NFTGallery({ nfts }) {
  return (
    <div className="nft-card-grid">
      {nfts.map(nft => (
        <NFTCard key={nft._id} item={nft} />
      ))}
    </div>
  );
}
```

## 📋 Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `item` | Object | Yes | NFT item object from your backend |

### Item Object Structure

```typescript
{
  _id: string;              // Unique identifier (required)
  title: string;            // NFT title (required)
  description?: string;     // NFT description (optional)
  price?: number;           // NFT price (optional)
  royalties?: number;       // Royalty percentage (optional)
  resource_url: string;     // Image/video filename (required)
  resource_type: string;    // File type: png, jpg, mp4, etc. (required)
  user_name?: string;       // Creator username (optional)
  owner_details?: {         // Owner information (optional)
    user_name: string;
  };
  timestamps?: {            // Timestamp info (optional)
    created_At: string;
  };
  active_order?: {          // Active order info (optional)
    price: number;
  };
}
```

## 🎨 Design Features

### Card Elements

1. **Image/Video Display**
   - 1:1 aspect ratio
   - Gradient background during loading
   - Smooth fade-in animation
   - Hover zoom effect

2. **Blockchain Badge**
   - Top-left corner
   - Shows "Substrate" (hardcoded as requested)
   - Animated pulse effect

3. **Royalties Badge**
   - Top-right corner
   - Only shows if royalties exist
   - Gradient background

4. **Content Section**
   - NFT title (truncated if too long)
   - Owner/creator name with icon
   - Description (2-line clamp)
   - Price with ETH icon
   - Minted date with calendar icon

5. **Hover Overlay**
   - Blur effect
   - "View Details" button
   - Smooth fade-in

6. **Action Button**
   - "See Details" with arrow icon
   - Gradient background
   - Shimmer effect on hover

### Animations

- **Card Hover**: Lifts up with scale effect and enhanced shadow
- **Image Hover**: Slight zoom-in effect
- **Button Hover**: Scale up with enhanced shadow
- **Loading**: Gradient shimmer and spinner
- **Badge Hover**: Slight scale increase

## 🌓 Dark Mode

The component supports three methods of dark mode:

### 1. Automatic Detection (Recommended)
```css
@media (prefers-color-scheme: dark) {
  /* Automatically applied */
}
```

### 2. Class-based
```jsx
// Add class to body element
document.body.classList.add('dark-mode');
```

### 3. Data Attribute
```jsx
// Add data attribute to html or body
document.documentElement.setAttribute('data-theme', 'dark');
```

## 🎭 Advanced Customization

### Glassmorphism Effect

Add the `glass` class to the card for a glassmorphism effect:

```jsx
// Modify NFTCard.jsx component
<div className="nft-card-inner glass">
  {/* ... */}
</div>
```

### Custom Grid Layout

```css
/* Your custom CSS */
.custom-nft-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  padding: 20px;
}

/* Mobile */
@media (max-width: 768px) {
  .custom-nft-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }
}

/* Small mobile */
@media (max-width: 480px) {
  .custom-nft-grid {
    grid-template-columns: 1fr;
  }
}
```

### Color Customization

Override CSS variables or modify `NFTCard.css`:

```css
/* Add to your global CSS or NFTCard.css */
.nft-card-inner {
  /* Change gradient colors */
  background: linear-gradient(145deg, #yourColor1 0%, #yourColor2 100%);
}

.nft-card-details-btn {
  /* Change button colors */
  background: linear-gradient(135deg, #yourColor1 0%, #yourColor2 100%);
}
```

## 📱 Responsive Breakpoints

| Breakpoint | Max Width | Layout |
|------------|-----------|--------|
| Desktop | > 768px | Multi-column grid |
| Tablet | ≤ 768px | 2-3 columns |
| Mobile | ≤ 480px | Single column |

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support with visible focus states
- **Screen Readers**: Semantic HTML with proper ARIA labels
- **Reduced Motion**: Respects `prefers-reduced-motion` user preference
- **Color Contrast**: WCAG AA compliant color ratios
- **Focus Indicators**: Clear focus outlines for all interactive elements

## 🔧 Integration with Existing Code

### Replace NFTItem with NFTCard

```jsx
// Before (NFTItem.jsx)
import NFTItem from './components/Layouts/NFTItem/NFTItem';

<div className="top_earning">
  {items.map(item => (
    <NFTItem key={item._id} item={item} />
  ))}
</div>

// After (NFTCard.jsx)
import NFTCard from './components/NFTCard/NFTCard';

<div className="nft-card-grid">
  {items.map(item => (
    <NFTCard key={item._id} item={item} />
  ))}
</div>
```

### Update Home Component

```jsx
// Home.jsx
import NFTCard from '../NFTCard/NFTCard';
import '../NFTCard/NFTCard.css';

function Home() {
  const [nfts, setNfts] = useState([]);

  // Your existing fetch logic...

  return (
    <div className="home-container">
      <h1>Featured NFTs</h1>
      <div className="nft-card-grid">
        {nfts.map(nft => (
          <NFTCard key={nft._id} item={nft} />
        ))}
      </div>
    </div>
  );
}
```

## 🎯 Performance Tips

1. **Image Optimization**: Use optimized images (WebP format recommended)
2. **Lazy Loading**: Images load only when entering viewport (built-in)
3. **Skeleton Loading**: Smooth loading states prevent layout shift
4. **CSS Animations**: Hardware-accelerated CSS transforms
5. **Memoization**: Consider wrapping in `React.memo()` for large lists

```jsx
import React, { memo } from 'react';

const NFTCard = memo(({ item }) => {
  // ... component code
});

export default NFTCard;
```

## 🐛 Troubleshooting

### Images Not Loading

1. Check `REACT_APP_IMAGE_URL` environment variable
2. Verify `resource_url` in item object
3. Check CORS settings on image server

```jsx
// .env file
REACT_APP_IMAGE_URL=http://localhost:4001
REACT_APP_LISTING_SERVICE=http://localhost:4001
```

### Styling Issues

1. Ensure `NFTCard.css` is imported
2. Check for conflicting global CSS
3. Verify no CSS specificity conflicts

### Grid Layout Issues

1. Use `.nft-card-grid` class for default layout
2. Ensure parent container has proper width
3. Check responsive breakpoints

## 📚 Examples

See `NFTCardExample.jsx` for complete implementation examples including:
- Single card display
- Grid layouts
- API integration
- Custom layouts
- Dark mode examples

## 🎨 Design Inspiration

This component is inspired by leading NFT marketplaces:
- OpenSea
- Magic Eden
- Rarible
- Foundation

## 📄 License

Part of your NFT Marketplace project.

## 🤝 Contributing

Feel free to customize and extend this component for your specific needs!

---

**Need Help?** Check the example file or refer to the inline comments in the component code.

**Enjoy building your NFT marketplace! 🚀**

