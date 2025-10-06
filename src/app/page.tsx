export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Book Reader</h1>
        <p className="text-gray-600 mb-8">
          Read books in EPUB, PDF, and Audio formats
        </p>
        <p className="text-sm text-gray-500">
          To read a book, navigate to{" "}
          <code className="bg-gray-200 px-2 py-1 rounded">/reader/:bookId</code>
        </p>
      </div>
    </div>
  );
}
