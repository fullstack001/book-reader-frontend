# Quick Start Guide

Get the book reader up and running in 3 simple steps!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Start the Backend

Make sure the word2wallet-backend is running on port 5000:

```bash
cd ../word2wallet-backend
npm start
```

## Step 3: Start the Book Reader

```bash
npm run dev
```

The book reader will be available at: **http://localhost:3002**

## Reading a Book

To read a book, navigate to:

```
http://localhost:3002/reader/YOUR_BOOK_ID
```

Replace `YOUR_BOOK_ID` with the actual MongoDB ObjectId of the book.

### Example

```
http://localhost:3002/reader/6123456789abcdef01234567
```

## That's It!

The reader will automatically detect if the book has:

- **EPUB** → Shows EPUB reader
- **PDF** → Shows PDF viewer
- **Audio** → Shows audio player

No authentication needed! Just share the link to let anyone read the book.

## Need Help?

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup instructions and troubleshooting.
