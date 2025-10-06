# React Reader Migration

## Overview

The EPUB reader has been upgraded from using `epubjs` directly to using `react-reader`, which provides a better React integration and improved user experience.

## What Changed

### Package Updates

**Removed:**

- `epubjs` - Direct epub.js library

**Added:**

- `react-reader` v2.0.14 - React wrapper for epub.js with built-in navigation

### Component Changes

The `EpubReader.tsx` component has been completely rewritten to use `react-reader`:

**Before (epubjs):**

- Manual rendering setup
- Custom pagination logic
- Manual cleanup required
- More boilerplate code

**After (react-reader):**

- Declarative React component
- Built-in navigation arrows
- Automatic cleanup
- Less code, more features

## Key Features

### 1. Built-in Navigation

- React-reader includes left/right navigation arrows
- Touch/swipe support on mobile devices
- Keyboard navigation (arrow keys)

### 2. Better State Management

- Location tracking via `epubcfi` (EPUB Canonical Fragment Identifier)
- Automatic page position saving
- Smoother page transitions

### 3. Enhanced Styling

The component now includes:

- Custom styled navigation buttons (rounded, blue theme)
- Smooth hover effects
- Better responsive design
- Improved typography (Georgia serif font)

### 4. Font Size Control

- Real-time font size adjustment (50% - 200%)
- Visual percentage display
- Immediate rendering updates

### 5. Loading States

- Custom loading view with spinner
- Better error handling
- Smoother transitions

## API Usage

### Basic Implementation

```tsx
import { ReactReader } from "react-reader";

<ReactReader
  url={bookUrl}
  location={location}
  locationChanged={locationChanged}
  epubOptions={{
    flow: "paginated",
    manager: "continuous",
  }}
  getRendition={(rendition) => {
    // Apply custom styling
    rendition.themes.fontSize(`${fontSize}%`);
  }}
/>;
```

### Key Props

| Prop              | Type             | Description                            |
| ----------------- | ---------------- | -------------------------------------- |
| `url`             | string           | URL to EPUB file                       |
| `location`        | string \| number | Current reading location (epubcfi)     |
| `locationChanged` | function         | Callback when location changes         |
| `epubOptions`     | object           | EPUB.js configuration options          |
| `getRendition`    | function         | Access to rendition object for styling |
| `loadingView`     | ReactNode        | Custom loading component               |

## Improvements Over Direct epub.js

### 1. Simplified Code

- **Before:** ~120 lines with complex useEffect logic
- **After:** ~80 lines with cleaner React patterns

### 2. Better UX

- **Navigation:** Built-in arrow buttons vs custom implementation
- **Mobile:** Touch swipe support out of the box
- **Keyboard:** Arrow key navigation included

### 3. Maintenance

- **Updates:** One package to update vs managing epub.js directly
- **Types:** Type definitions included via custom declaration file
- **Community:** Active maintenance and React-specific improvements

### 4. Performance

- **Rendering:** Optimized rendering pipeline
- **Memory:** Better cleanup and memory management
- **Transitions:** Smoother page transitions

## Customization Options

### Styling

The component supports extensive styling through:

1. **Custom CSS (globals.css):**

   ```css
   button[aria-label="previous page"],
   button[aria-label="next page"] {
     background-color: rgba(14, 165, 233, 0.9);
     /* Custom styles */
   }
   ```

2. **Theme Options:**

   ```tsx
   rendition.themes.default({
     body: {
       "font-family": "Georgia, serif !important",
       "line-height": "1.6 !important",
     },
   });
   ```

3. **Font Size:**
   ```tsx
   rendition.themes.fontSize(`${fontSize}%`);
   ```

### Layout Options

Configure reading modes via `epubOptions`:

```tsx
epubOptions={{
  flow: "paginated",      // or "scrolled"
  manager: "continuous",  // or "default"
}}
```

- **Paginated:** Page-by-page reading (default)
- **Scrolled:** Continuous scroll reading
- **Continuous manager:** Smooth transitions between pages

## Browser Support

React-reader inherits epub.js browser support:

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ iOS Safari 14+
- ✅ Chrome Android

## Mobile Experience

Enhanced mobile features:

- Touch gestures for page navigation
- Responsive layout
- Optimized font sizes
- Better tap targets on navigation arrows

## Type Definitions

Since `react-reader` doesn't have official TypeScript types, we've created a custom type declaration file at `src/types/react-reader.d.ts`:

```typescript
declare module "react-reader" {
  export interface ReactReaderProps {
    url: string;
    location?: string | number;
    locationChanged?: (epubcfi: string) => void;
    // ... more props
  }
  export const ReactReader: FC<ReactReaderProps>;
}
```

## Migration Benefits

### For Users

1. **Better navigation** - Intuitive arrow buttons
2. **Smoother experience** - Optimized transitions
3. **Mobile friendly** - Touch/swipe support
4. **Faster loading** - Optimized rendering

### For Developers

1. **Less code** - Simpler implementation
2. **Better types** - Custom type definitions
3. **Easier maintenance** - One package to update
4. **More features** - Built-in functionality

## Future Enhancements

With react-reader, we can easily add:

1. **Table of Contents (TOC)** - Built-in support via `showToc` prop
2. **Bookmarks** - Location tracking is simplified
3. **Highlights** - Text selection handling via `handleTextSelected`
4. **Search** - Integration with epub.js search features
5. **Themes** - Light/dark mode via rendition themes

## Troubleshooting

### Issue: Book not loading

**Solution:** Check network tab for CORS issues, ensure backend is serving EPUB files correctly

### Issue: Navigation buttons not appearing

**Solution:** Check that react-reader CSS is loading, verify globals.css is imported

### Issue: Font size not updating

**Solution:** Ensure `fontSize` state is triggering re-render, check `getRendition` callback

### Issue: TypeScript errors

**Solution:** Ensure `src/types/react-reader.d.ts` is included in tsconfig.json paths

## Resources

- [react-reader GitHub](https://github.com/gerhardsletten/react-reader)
- [epub.js Documentation](http://epubjs.org/documentation/0.3/)
- [EPUB CFI Specification](http://www.idpf.org/epub/linking/cfi/epub-cfi.html)

## Conclusion

The migration to react-reader provides a more robust, user-friendly, and maintainable EPUB reading experience while reducing code complexity and improving performance.
