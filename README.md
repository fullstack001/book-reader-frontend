# Book Reader Frontend

A Next.js application for reading books in multiple formats (EPUB, PDF, and Audio).

## Features

- **EPUB Reader**: Read EPUB files with chapter navigation and text customization
- **PDF Viewer**: View PDF books with page navigation and zoom controls
- **Audio Player**: Listen to audio books with playback controls
- **No Authentication Required**: Public access to books

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- react-reader for EPUB rendering
- PDF.js for PDF viewing
- HTML5 Audio for audio playback

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set:

- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:5000/api)

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3002](http://localhost:3002) to view the application.

### Build

Build for production:

```bash
npm run build
npm start
```

## Usage

Access books by navigating to:

- `/reader/:bookId` - Opens the reader with the specified book

The reader will automatically detect the book type (EPUB, PDF, or Audio) and display the appropriate viewer.

## API Integration

The frontend connects to the word2wallet-backend API:

- `GET /api/books/public/:id` - Get book metadata
- `GET /api/books/public/:id/file` - Stream book file content

No authentication is required for these endpoints.
