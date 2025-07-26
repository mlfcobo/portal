export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen p-4">
      <h1 className="text-4xl font-bold text-red-600">Error</h1>
      <p className="mt-2 text-lg text-gray-700">
        An unexpected error occurred. Please try again later.
      </p>
    </div>
  );
}
