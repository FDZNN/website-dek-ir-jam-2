# Birthday Surprise for Irr 🎂

A beautiful, interactive birthday surprise web experience with scrapbook aesthetic, music player, and photo gallery.

## 🎨 Features

- **Preloader**: Loads all assets with progress indicator
- **Timeline Flow**: 8-section birthday experience (T1-T8)
  - T1: Birthday announcement with YES/NO interaction
  - T2: Music player activation
  - T3-T8: Scrolling phase with CD animation, messages, gallery, and scrapbook
- **Music Player**: Persistent audio with swipe controls (swipe left to hide, right to show)
- **Photo Gallery**: 36 photos with lightbox view and swipe navigation
- **PWA Support**: Installable with offline fallback
- **Mobile-First**: Optimized for 9:16 portrait, max-width 450px
- **Animations**: Framer Motion transitions, CD spin, polaroid effects

## 🚀 Quick Start

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Create Distribution ZIP
```bash
# After building, create birthday-surprise-ir_final.zip containing:
# - /dist folder (or static export)
# - /assets folder
# - README.md
# - MISSING_ASSET_LOG.txt
```

## 📁 Asset Structure

```
/public
  /assets
    /audio               ← Audio files (the-only-exception.mp3)
    /fonts               ← Custom fonts
    /images
      /main              ← Timeline 1-8 images
      /scrapbook         ← Scrapbook photos
      /timeline-6-7      ← Gallery photos (up to 36)
      /backgrounds
        /ombak           ← T1 background
        /t3-t8           ← T3-T8 background
    /icons               ← PWA icons (192x192, 512x512)
  /manifest.webmanifest  ← PWA manifest
  /sw.js                 ← Service worker
```

## 🎯 User Journey

1. **Preloader** (0-100%) - All assets loaded, YES button disabled until complete
2. **Timeline 1** - "It's Irr's Birthday!!" - Click YES to continue
3. **Timeline 2** - "Music Time!" - Click PLAY to start audio and reveal scrolling phase
4. **Timeline 3** - CD with spinning animation (controlled by audio play state)
5. **Timeline 4** - "Click for an attraction" - Click PLAY to reveal T5
6. **Timeline 5** - Birthday message (W-MIX: EN + ID)
7. **Timeline 6 & 7** - Photo gallery (36 photos, 2-column grid)
8. **Timeline 8** - Scrapbook finale with paper texture and decorations

## 🎵 Music Player

- Fixed bottom position during scrolling phase
- Swipe gestures: left to hide, right to show
- Controls: Play/Pause, seek bar, time display
- Persistent audio across sections
- CD cover animation tied to play state

## 🖼️ Gallery Features

- 2-column grid (mobile)
- Polaroid-style frames with hover effects
- Lightbox view with swipe/keyboard navigation
- Lazy loading for performance
- Falls back to /assets/images/main if <36 photos

## 📱 PWA Installation

### Android
1. Visit the site in Chrome/Edge
2. Tap menu (⋮) → "Add to Home screen" or "Install app"
3. Confirm installation

### iOS
1. Visit the site in Safari
2. Tap Share button (□↑)
3. Scroll and tap "Add to Home Screen"
4. Name the app and tap "Add"

## 🧪 QA Checklist

- [ ] Preloader completes and YES button becomes enabled at 100%
- [ ] T1 YES button navigates to T2
- [ ] T2 PLAY starts audio and reveals scrolling phase
- [ ] Audio persists during scroll (doesn't restart)
- [ ] T4 PLAY reveals T5 and scrolls to it
- [ ] Gallery images open lightbox on click
- [ ] Lightbox supports swipe/arrow navigation
- [ ] Music UI swipe gestures work (hide/show)
- [ ] CD spins when audio is playing, pauses when stopped
- [ ] All animations are smooth (Framer Motion)
- [ ] PWA manifest and service worker registered
- [ ] Responsive design works on mobile (9:16)

## 🎨 Design System

**Colors:**
- Primary: `#5778b1` (muted teal)
- Background: Soft cream/beige (`hsl(35 25% 96%)`)
- Paper texture overlay
- Washi tape decorations

**Fonts:**
- Headers: Pacifico (handwriting style)
- Body: Quicksand (clean sans-serif)

**Aesthetic:**
- Scrapbook/memory book theme
- Polaroid photo frames
- Paper textures and shadows
- Soft pastels and gentle animations

## 🐛 Troubleshooting

### Audio doesn't play
- Ensure user interaction (click/tap) before calling `play()`
- Check browser autoplay policies
- Verify audio file path

### Assets not loading
- Check `/public/assets` folder structure
- Verify file paths match asset mapping
- Check browser console for 404 errors

### PWA not installing
- Ensure HTTPS (or localhost for dev)
- Check manifest.webmanifest is accessible
- Verify service worker registration

## 📝 Missing Asset Log

If any assets from the ZIP files are missing or failed to load, they are documented in `MISSING_ASSET_LOG.txt` with fallback strategies.

## 🛠️ Technologies

- **Framework**: React 18 + Vite
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **PWA**: Custom Service Worker
- **Audio**: HTML5 Audio API
- **State Management**: React Context

## 📦 Build Output

- `/dist` - Production build
- Optimized assets
- Service worker for offline support
- PWA manifest

## 🚀 Deployment

The static build in `/dist` can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

Simply upload the contents of `/dist` folder.

---

**Made with 💕 for Irr's Birthday**

*Swipe the music player • Tap photos to view full size*
