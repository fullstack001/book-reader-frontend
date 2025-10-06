"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { ReactReader } from "react-reader";
import { getBookFileUrl } from "@/lib/api";

interface Book {
  _id: string;
  title: string;
  author: string;
  description?: string;
  epubFile?: {
    fileKey: string;
    fileName: string;
  };
}

interface EpubReaderProps {
  book: Book;
}

export default function EpubReader({ book }: EpubReaderProps) {
  const [location, setLocation] = useState<string | null>(null);
  const [epubUrl, setEpubUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const renditionRef = useRef<any>(null);

  // Fetch the EPUB file and create a blob URL
  useEffect(() => {
    let blobUrl: string | null = null;

    const fetchEpub = async () => {
      try {
        setLoading(true);
        const bookUrl = getBookFileUrl(book._id, "epub");

        // Fetch the EPUB file as a blob
        const response = await fetch(bookUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch EPUB: ${response.statusText}`);
        }

        const blob = await response.blob();
        blobUrl = URL.createObjectURL(blob);
        setEpubUrl(blobUrl);
        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching EPUB:", err);
        setError(err.message || "Failed to load EPUB");
        setLoading(false);
      }
    };

    fetchEpub();

    // Cleanup blob URL on unmount
    return () => {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [book._id]);

  const handleLocationChanged = useCallback((epubcfi: string) => {
    setLocation(epubcfi);
  }, []);

  const handleRendition = useCallback((rendition: any) => {
    if (rendition) {
      renditionRef.current = rendition;

      // Apply custom styles for better reading experience
      rendition.themes.default({
        body: {
          "font-family": "Georgia, serif !important",
          "line-height": "1.6 !important",
          padding: "20px !important",
        },
      });
    }
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (loading || !epubUrl) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading ebook...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 shadow-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-white">{book.title}</h1>
              <p className="text-sm text-gray-400">by {book.author}</p>
            </div>
          </div>
        </div>
      </div>

      {/* EPUB Reader */}
      <div className="flex-1 relative">
        <div
          className="absolute inset-0"
          style={{ height: "calc(100vh - 80px)" }}
        >
          <ReactReader
            url={epubUrl}
            location={location || 0}
            locationChanged={handleLocationChanged}
            getRendition={handleRendition}
            epubOptions={{
              allowPopups: true,
              allowScriptedContent: true,
              flow: "paginated",
              manager: "continuous",
            }}
            epubInitOptions={{
              openAs: "epub",
            }}
            showToc={true}
          />
        </div>
      </div>

      {/* Download Link */}
      {epubUrl && (
        <div className="bg-gray-900 border-t border-gray-700 px-4 py-2 text-center">
          <a
            href={epubUrl}
            download={`${book.title}.epub`}
            className="text-blue-400 text-sm underline hover:text-blue-300"
          >
            Download EPUB
          </a>
        </div>
      )}
    </div>
  );
}
