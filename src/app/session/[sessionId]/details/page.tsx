import { notFound } from "next/navigation";
import Link from "next/link";

interface PageProps {
  params: Promise<{ sessionId: string }>;
}

async function getSessionDetails(sessionId: string) {
  // Simulate fetching detailed session information
  await new Promise((resolve) => setTimeout(resolve, 150));

  return {
    sessionId,
    detailedLogs: [
      {
        timestamp: new Date(Date.now() - 300000).toISOString(),
        event: "Session Created",
        details: "Initial session establishment",
      },
      {
        timestamp: new Date(Date.now() - 250000).toISOString(),
        event: "User Authentication",
        details: "JWT token validated",
      },
      {
        timestamp: new Date(Date.now() - 200000).toISOString(),
        event: "Question Submitted",
        details: "User submitted question via form",
      },
      {
        timestamp: new Date(Date.now() - 150000).toISOString(),
        event: "Server Action Triggered",
        details: "handleSubmission server action called",
      },
      {
        timestamp: new Date(Date.now() - 100000).toISOString(),
        event: "Redirect Initiated",
        details: "redirect() called with dynamic URL",
      },
      {
        timestamp: new Date(Date.now() - 50000).toISOString(),
        event: "RSC Rendered",
        details: "React Server Components rendered on server",
      },
    ],
    systemInfo: {
      nodeVersion: process.version,
      platform: process.platform,
      memory: process.memoryUsage(),
      uptime: process.uptime(),
    },
    bundleInfo: {
      buildTime: new Date().toISOString(),
      version: "2.0.0", // This represents "Deployment 2"
      gitCommit: "abc123def456",
      environment: "production",
    },
  };
}

export default async function SessionDetailsPage({ params }: PageProps) {
  const { sessionId } = await params;

  if (!sessionId || sessionId.length < 5) {
    notFound();
  }

  const details = await getSessionDetails(sessionId);

  return (
    <div className="font-sans min-h-screen p-8 max-w-4xl mx-auto">
      <main className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Session Details</h1>
            <p className="text-gray-600">Deep dive into session {sessionId}</p>
          </div>
          <Link
            href={`/session/${sessionId}`}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            ← Back to Session
          </Link>
        </div>

        <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
          <h3 className="font-semibold text-orange-800">
            Bundle Version Mismatch Detection
          </h3>
          <p className="text-sm text-orange-700 mt-1">
            This page shows bundle info that might not match your client.
            Current server bundle: v{details.bundleInfo.version} (Deployment 2)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold mb-4">Session Timeline</h2>
              <div className="space-y-3">
                {details.detailedLogs.map((log, index) => (
                  <div
                    key={index}
                    className="border-l-2 border-blue-200 pl-4 pb-2"
                  >
                    <div className="text-sm font-medium text-blue-700">
                      {log.event}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-700 mt-1">
                      {log.details}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h2 className="text-xl font-semibold mb-4 text-green-700">
                Bundle Information
              </h2>
              <div className="space-y-2 text-sm">
                <div>
                  <strong>Version:</strong> {details.bundleInfo.version}
                </div>
                <div>
                  <strong>Build Time:</strong> {details.bundleInfo.buildTime}
                </div>
                <div>
                  <strong>Git Commit:</strong> {details.bundleInfo.gitCommit}
                </div>
                <div>
                  <strong>Environment:</strong> {details.bundleInfo.environment}
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-100 rounded text-xs">
                ⚠️ If your client bundle is from "Deployment 1" but this shows
                "Deployment 2", you might experience RSC payload mismatches.
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">System Information</h2>
              <div className="space-y-2 text-sm font-mono">
                <div>
                  <strong>Node:</strong> {details.systemInfo.nodeVersion}
                </div>
                <div>
                  <strong>Platform:</strong> {details.systemInfo.platform}
                </div>
                <div>
                  <strong>Uptime:</strong>{" "}
                  {Math.floor(details.systemInfo.uptime)}s
                </div>
                <div>
                  <strong>Memory Usage:</strong>
                </div>
                <div className="ml-4 space-y-1 text-xs">
                  <div>
                    RSS:{" "}
                    {Math.round(details.systemInfo.memory.rss / 1024 / 1024)}MB
                  </div>
                  <div>
                    Heap Used:{" "}
                    {Math.round(
                      details.systemInfo.memory.heapUsed / 1024 / 1024
                    )}
                    MB
                  </div>
                  <div>
                    Heap Total:{" "}
                    {Math.round(
                      details.systemInfo.memory.heapTotal / 1024 / 1024
                    )}
                    MB
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
              <h3 className="text-lg font-semibold mb-3 text-red-700">
                How to Trigger Bundle Mismatch
              </h3>
              <ol className="list-decimal list-inside text-sm text-red-700 space-y-2">
                <li>Keep your original browser tab open (with Deployment 1)</li>
                <li>Make a code change and redeploy (Deployment 2)</li>
                <li>Go back to the original tab and submit the form</li>
                <li>
                  The server action redirect will serve this page with new RSC
                  payload
                </li>
                <li>Your client will try to hydrate with the old bundle</li>
                <li>
                  Result: "Cannot read properties of undefined (reading 'call')"
                  error
                </li>
              </ol>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
