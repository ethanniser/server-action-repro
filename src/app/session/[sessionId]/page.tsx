import { Suspense } from "react";
import { notFound } from "next/navigation";
import SessionClient from "./SessionClient";
import ServerAnalytics from "./ServerAnalytics";

interface PageProps {
  params: Promise<{ sessionId: string }>;
  searchParams: Promise<{ question?: string }>;
}

// Server Component that fetches session data
async function SessionData({
  sessionId,
  question,
}: {
  sessionId: string;
  question?: string;
}) {
  // Simulate async data fetching (this would be a database call in real app)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const sessionData = {
    id: sessionId,
    createdAt: new Date().toISOString(),
    question: question || "No question provided",
    status: "active",
    userId: `user_${Math.random().toString(36).substring(2, 8)}`,
    metadata: {
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      ip: "192.168.1.1",
      timestamp: Date.now(),
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h2 className="text-xl font-semibold mb-4 text-green-600">
        ✅ Session Data (Server Component)
      </h2>
      <div className="space-y-2 text-sm">
        <div>
          <strong>Session ID:</strong> {sessionData.id}
        </div>
        <div>
          <strong>Created:</strong> {sessionData.createdAt}
        </div>
        <div>
          <strong>User ID:</strong> {sessionData.userId}
        </div>
        <div>
          <strong>Status:</strong>{" "}
          <span className="text-green-600">{sessionData.status}</span>
        </div>
        <div>
          <strong>Question:</strong> {sessionData.question}
        </div>
      </div>
    </div>
  );
}

// Another Server Component with different data
async function RecommendedActions({ sessionId }: { sessionId: string }) {
  // Simulate different server-side logic
  await new Promise((resolve) => setTimeout(resolve, 50));

  const actions = [
    { id: 1, title: "Review Session History", icon: "📜" },
    { id: 2, title: "Generate Report", icon: "📊" },
    { id: 3, title: "Share Session", icon: "🔗" },
    { id: 4, title: "Archive Session", icon: "🗄️" },
  ];

  return (
    <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
      <h3 className="text-lg font-semibold mb-4 text-blue-700">
        Recommended Actions (Server Component)
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => (
          <div
            key={action.id}
            className="flex items-center space-x-2 p-2 bg-white rounded border"
          >
            <span>{action.icon}</span>
            <span className="text-sm">{action.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function SessionPage({ params, searchParams }: PageProps) {
  const { sessionId } = await params;
  const { question } = await searchParams;

  // Basic validation
  if (!sessionId || sessionId.length < 5) {
    notFound();
  }

  return (
    <div className="font-sans min-h-screen p-8 max-w-4xl mx-auto">
      <main className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Test Session Dashboard</h1>
          <p className="text-gray-600">
            This page contains RSC content that might mismatch with your client
            bundle
          </p>
        </div>

        <div className="bg-red-50 border-l-4 border-red-400 p-4">
          <h3 className="font-semibold text-red-800">
            Bundle Mismatch Scenario
          </h3>
          <p className="text-sm text-red-700 mt-1">
            If you see errors like "TypeError: Cannot read properties of
            undefined (reading 'call')", it means the RSC payload from this page
            (Deployment 2) doesn't match your client bundle (Deployment 1).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Suspense
              fallback={
                <div className="bg-gray-100 p-6 rounded-lg animate-pulse">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>
              }
            >
              <SessionData sessionId={sessionId} question={question} />
            </Suspense>

            <Suspense
              fallback={
                <div className="bg-gray-100 p-6 rounded-lg animate-pulse">
                  <div className="h-4 bg-gray-300 rounded w-2/3 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-300 rounded"></div>
                    <div className="h-3 bg-gray-300 rounded"></div>
                    <div className="h-3 bg-gray-300 rounded"></div>
                  </div>
                </div>
              }
            >
              <RecommendedActions sessionId={sessionId} />
            </Suspense>
          </div>

          <div className="space-y-4">
            <SessionClient sessionId={sessionId} question={question || ""} />
            <ServerAnalytics sessionId={sessionId} />
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold mb-2">Navigation</h3>
          <div className="space-x-4">
            <a href="/" className="text-blue-600 hover:text-blue-800 underline">
              ← Back to Home
            </a>
            <a
              href={`/session/${sessionId}/details`}
              className="text-blue-600 hover:text-blue-800 underline"
            >
              View Details →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
