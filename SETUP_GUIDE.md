# Book Reader Setup Guide

This guide will help you set up and run the book reader application.

## Prerequisites

- Node.js 18+ installed
- The word2wallet-backend should be running on `http://localhost:5000`

## Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   The `.env.local` file should already be created with:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

   If the backend is running on a different port or domain, update this value accordingly.

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:3002`

### Production Build

```bash
npm run build
npm start
```

## Backend Configuration

The backend needs to have public endpoints enabled. The following routes have been added to support the book reader:

### Public API Endpoints (No Authentication Required)

1. **Get Book Details:**

   ```
   GET /api/books/public/:id
   ```

   Returns book metadata including title, author, description, and available file types.

2. **Stream Book File:**

   ```
   GET /api/books/public/:id/file/:fileType
   ```

   Where `:fileType` can be `epub`, `pdf`, or `audio`

   This endpoint streams the book file with support for range requests (important for audio streaming).

3. **Get Book Cover:**
   ```
   GET /api/books/:id/cover
   ```
   Returns the book cover image.

## Usage

### Accessing a Book

Navigate to:

```
http://localhost:3002/reader/:bookId
```

Replace `:bookId` with the actual MongoDB ID of the book you want to read.

### Supported Book Types

1. **EPUB Books**

   - Interactive reading experience with page navigation
   - Font size adjustment
   - Chapter navigation
   - Responsive layout

2. **PDF Books**

   - Page-by-page viewing
   - Zoom controls
   - Navigation between pages
   - Responsive scaling

3. **Audio Books**
   - Full audio player with playback controls
   - Skip forward/backward (15 seconds)
   - Variable playback speed (0.5x to 2x)
   - Volume control
   - Progress tracking

### Reader Features

#### EPUB Reader

- **Navigation:** Use "Previous" and "Next" buttons to navigate pages
- **Font Size:** Click "A-" to decrease or "A+" to increase font size
- **Progress:** Shows current page and total pages

#### PDF Viewer

- **Navigation:** Use "Previous" and "Next" buttons to navigate pages
- **Zoom:** Click "-" to zoom out or "+" to zoom in
- **Page Counter:** Shows current page out of total pages

#### Audio Player

- **Play/Pause:** Click the center button to play or pause
- **Skip:** Click the left arrow to skip backward 15s, right arrow to skip forward 15s
- **Speed Control:** Choose from 0.5x, 0.75x, 1x, 1.25x, 1.5x, or 2x playback speed
- **Volume:** Use the slider at the bottom to adjust volume
- **Progress:** Drag the progress bar to seek to a specific position

## Testing

To test the application:

1. Ensure the backend is running with at least one book uploaded
2. Get a book ID from the backend database
3. Navigate to `http://localhost:3002/reader/[bookId]`
4. The appropriate reader should load based on the available file types

### Example Test Flow

```bash
# 1. Start the backend (in another terminal)
cd ../word2wallet-backend
npm start

# 2. Start the book reader frontend
cd ../book-reader-frontend
npm run dev

# 3. Open browser and navigate to:
http://localhost:3002/reader/YOUR_BOOK_ID_HERE
```

## Troubleshooting

### Book Not Loading

**Problem:** Book not found or loading error

**Solutions:**

1. Verify the book ID is correct
2. Check that the backend is running and accessible
3. Verify the book has at least one file (EPUB, PDF, or audio)
4. Check browser console for detailed error messages

### File Not Playing/Displaying

**Problem:** EPUB/PDF/Audio not displaying or playing

**Solutions:**

1. Verify the book has the specific file type uploaded
2. Check that the file exists in the backend's `uploads` directory
3. Ensure CORS is properly configured in the backend
4. Check browser console for network errors

### EPUB Not Rendering

**Problem:** EPUB shows loading spinner indefinitely

**Solutions:**

1. Verify the EPUB file is valid and not corrupted
2. Check browser console for JavaScript errors
3. Try a different EPUB file
4. Ensure the backend is serving the file with correct MIME type

### PDF Not Displaying

**Problem:** PDF shows blank pages or loading errors

**Solutions:**

1. Ensure PDF.js worker is loading correctly
2. Check network tab in browser dev tools for 404 errors
3. Verify the PDF file is not password protected
4. Clear browser cache and reload

### Audio Not Playing

**Problem:** Audio player shows but doesn't play

**Solutions:**

1. Check audio file format is supported (MP3, M4A, AAC, WAV)
2. Verify browser supports the audio format
3. Check that backend is streaming with range request support
4. Try a different browser

### CORS Errors

**Problem:** CORS policy blocking requests

**Solutions:**

1. Verify backend CORS configuration allows your frontend origin
2. Check that backend is returning proper CORS headers
3. For development, ensure `Access-Control-Allow-Origin: *` is set

## File Structure

```
book-reader-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx             # Home page
│   │   ├── globals.css          # Global styles
│   │   └── reader/
│   │       └── [id]/
│   │           └── page.tsx     # Book reader page
│   ├── components/
│   │   ├── EpubReader.tsx       # EPUB reader component
│   │   ├── PdfViewer.tsx        # PDF viewer component
│   │   ├── AudioPlayer.tsx      # Audio player component
│   │   ├── LoadingSpinner.tsx   # Loading indicator
│   │   └── ErrorMessage.tsx     # Error display
│   └── lib/
│       └── api.ts               # API utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Environment Variables

| Variable              | Description          | Default                     |
| --------------------- | -------------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Supported (with responsive design)

## Performance Tips

1. **Large Files:** For large EPUB or PDF files, initial loading may take time
2. **Audio Streaming:** Audio files use range requests for efficient streaming
3. **Caching:** The app uses browser caching for better performance
4. **Optimization:** Run `npm run build` for production optimized build

## Security Notes

- No authentication is required for this reader app
- Books are accessed via public endpoints
- Make sure to control access at the backend level if needed
- Consider implementing rate limiting for production use

## Next Steps

1. Consider adding bookmarks/reading progress tracking
2. Add full-text search within books
3. Implement reading statistics
4. Add social sharing features
5. Support for more book formats (MOBI, AZW, etc.)
