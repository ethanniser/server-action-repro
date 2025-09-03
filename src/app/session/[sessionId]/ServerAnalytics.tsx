import { headers } from "next/headers";

interface ServerAnalyticsProps {
  sessionId: string;
}

async function getAnalyticsData(sessionId: string) {
  // Simulate analytics data fetching
  await new Promise((resolve) => setTimeout(resolve, 75));

  return {
    pageViews: Math.floor(Math.random() * 100) + 1,
    bounceRate: (Math.random() * 0.5 + 0.1).toFixed(2),
    avgDuration: `${Math.floor(Math.random() * 300) + 30}s`,
    uniqueVisitors: Math.floor(Math.random() * 50) + 1,
    referrers: ["google.com", "twitter.com", "direct", "linkedin.com"].slice(
      0,
      Math.floor(Math.random() * 4) + 1
    ),
  };
}

export default async function ServerAnalytics({
  sessionId,
}: ServerAnalyticsProps) {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "Unknown";
  const analytics = await getAnalyticsData(sessionId);

  return (
    <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
      <h3 className="text-lg font-semibold mb-4 text-purple-700">
        📊 Server Analytics (RSC)
      </h3>

      <div className="space-y-3 text-sm">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <strong className="text-purple-600">Page Views:</strong>
            <div className="text-lg font-semibold">{analytics.pageViews}</div>
          </div>
          <div>
            <strong className="text-purple-600">Unique Visitors:</strong>
            <div className="text-lg font-semibold">
              {analytics.uniqueVisitors}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <strong className="text-purple-600">Bounce Rate:</strong>
            <div>{analytics.bounceRate}%</div>
          </div>
          <div>
            <strong className="text-purple-600">Avg Duration:</strong>
            <div>{analytics.avgDuration}</div>
          </div>
        </div>

        <div>
          <strong className="text-purple-600">Top Referrers:</strong>
          <div className="mt-1 space-y-1">
            {analytics.referrers.map((referrer, index) => (
              <div
                key={index}
                className="text-xs bg-purple-100 px-2 py-1 rounded inline-block mr-2"
              >
                {referrer}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-purple-200">
          <div className="text-xs text-purple-600">
            <strong>User Agent:</strong>
          </div>
          <div className="text-xs font-mono bg-purple-100 p-2 rounded mt-1 break-all">
            {userAgent.substring(0, 80)}...
          </div>
        </div>

        <div className="text-xs text-purple-600">
          <strong>Session:</strong> {sessionId}
        </div>
      </div>

      <div className="mt-4 p-3 bg-purple-100 rounded text-xs">
        <strong>RSC Info:</strong> This component runs on the server and
        includes data that might not match the client's expectations if bundle
        versions differ.
      </div>
    </div>
  );
}
