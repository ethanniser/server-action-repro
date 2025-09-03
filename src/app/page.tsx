import { redirect } from "next/navigation";

// Server action that redirects to a dynamic URL
async function handleSubmission(formData: FormData) {
  "use server";

  const question = formData.get("question") as string;
  const sessionId = Math.random().toString(36).substring(2, 15);

  // Simulate getting a dynamic URL (this could be from a database, API call, etc.)
  const dynamicUrl = `/session/${sessionId}?question=${encodeURIComponent(
    question
  )}`;

  // This redirect will cause the RSC payload mismatch if bundles are different
  redirect(dynamicUrl);
}

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 max-w-2xl mx-auto">
      <main className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">RSC Bundle Mismatch Repro</h1>
          <p className="text-gray-600 mb-8">
            This form demonstrates the issue where client bundle (Deployment 1)
            doesn't match RSC payload (Deployment 2) after a server action
            redirect.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Submit a Question</h2>
          <p className="text-sm text-gray-600 mb-4">
            This will trigger a server action that redirects to a dynamic URL
            with RSC content.
          </p>

          <form action={handleSubmission} className="space-y-4">
            <div>
              <label
                htmlFor="question"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Question:
              </label>
              <textarea
                id="question"
                name="question"
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your question here..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200"
            >
              Submit Question (Trigger Server Action)
            </button>
          </form>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <h3 className="font-semibold text-yellow-800">
            How to Reproduce the Issue:
          </h3>
          <ol className="list-decimal list-inside text-sm text-yellow-700 mt-2 space-y-1">
            <li>Keep this page open in your browser (Deployment 1)</li>
            <li>Deploy a new version of the app (Deployment 2)</li>
            <li>Submit the form above without refreshing</li>
            <li>
              The redirect will serve RSC from Deployment 2 to client from
              Deployment 1
            </li>
            <li>
              This should cause: "TypeError: Cannot read properties of undefined
              (reading 'call')"
            </li>
          </ol>
        </div>
      </main>
    </div>
  );
}
