export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-5xl mb-6">✅</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Application Received</h1>
        <p className="text-gray-500 text-lg">
          Our AI has reviewed your resume and you'll receive an email shortly with next steps.
        </p>
      </div>
    </main>
  );
}
