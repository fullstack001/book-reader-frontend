import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface Book {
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

/**
 * Get book by ID (public endpoint, no auth required)
 */
export const getBook = async (bookId: string): Promise<Book> => {
  try {
    const response = await api.get(`/books/public/${bookId}`);
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching book:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch book");
  }
};

/**
 * Get book file URL (public endpoint, no auth required)
 */
export const getBookFileUrl = (
  bookId: string,
  fileType: "epub" | "pdf" | "audio"
): string => {
  return `${API_URL}/books/public/${bookId}/file/${fileType}`;
};

/**
 * Get book cover URL
 */
export const getBookCoverUrl = (coverImageKey: string): string => {
  return `${API_URL}/books/cover/${coverImageKey}`;
};
