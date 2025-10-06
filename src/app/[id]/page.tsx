"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getBook } from "@/lib/api";
import EpubReader from "@/components/EpubReader";
import PdfViewer from "@/components/PdfViewer";
import AudioPlayer from "@/components/AudioPlayer";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";

interface Book {
  _id: string;
  title: string;
  author: string;
  description?: string;
  coverImageKey?: string;
  epubFile?: {
    fileKey: string;
    fileName: string;
  };
  pdfFile?: {
    fileKey: string;
    fileName: string;
  };
  audioFile?: {
    fileKey: string;
    fileName: string;
  };
  ebookType?: "doc" | "audio";
}

export default function ReaderPage() {
  const params = useParams();
  const bookId = params.id as string;

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const bookData = await getBook(bookId);
        setBook(bookData);
      } catch (err: any) {
        setError(err.message || "Failed to load book");
      } finally {
        setLoading(false);
      }
    };

    if (bookId) {
      fetchBook();
    }
  }, [bookId]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !book) {
    return <ErrorMessage message={error || "Book not found"} />;
  }

  // Determine which reader to show based on available files
  const hasEpub = !!book.epubFile?.fileKey;
  const hasPdf = !!book.pdfFile?.fileKey;
  const hasAudio = !!book.audioFile?.fileKey;

  // Show EPUB reader if available
  if (hasEpub) {
    return <EpubReader book={book} />;
  }

  // Show PDF viewer if available
  if (hasPdf) {
    return <PdfViewer book={book} />;
  }

  // Show audio player if available
  if (hasAudio) {
    return <AudioPlayer book={book} />;
  }

  return <ErrorMessage message="No readable content available for this book" />;
}
