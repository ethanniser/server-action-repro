"use client";

import { useState, useEffect } from "react";

interface SessionClientProps {
  sessionId: string;
  question: string;
}

export default function SessionClient({
  sessionId,
  question,
}: SessionClientProps) {
  const [clientState, setClientState] = useState({
    mounted: false,
    interactions: 0,
    lastClick: null as Date | null,
    clientId: "",
  });

  useEffect(() => {
    setClientState((prev) => ({
      ...prev,
      mounted: true,
      clientId: Math.random().toString(36).substring(2, 12),
    }));
  }, []);

  const handleInteraction = () => {
    setClientState((prev) => ({
      ...prev,
      interactions: prev.interactions + 1,
      lastClick: new Date(),
    }));
  };

  const triggerError = () => {
    // This could help demonstrate bundle mismatches
    try {
      // @ts-ignore - intentionally calling undefined method
      (window as any).nonExistentFunction?.call();
    } catch (error) {
      console.error("Caught error (this is expected):", error);
      alert("Error caught! Check console for details.");
    }
  };

  if (!clientState.mounted) {
    return (
      <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
        <div className="animate-pulse">
          <div className="h-4 bg-yellow-300 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-yellow-300 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
      <h3 className="text-lg font-semibold mb-4 text-yellow-700">
        🖥️ Client Component (Interactive)
      </h3>

      <div className="space-y-4 text-sm">
        <div>
          <strong>Client ID:</strong> {clientState.clientId}
        </div>
        <div>
          <strong>Session ID:</strong> {sessionId}
        </div>
        <div>
          <strong>Interactions:</strong> {clientState.interactions}
        </div>
        <div>
          <strong>Last Click:</strong>{" "}
          {clientState.lastClick
            ? clientState.lastClick.toLocaleTimeString()
            : "None"}
        </div>
        <div>
          <strong>Original Question:</strong> {question || "No question"}
        </div>
      </div>

      <div className="mt-4 space-x-2">
        <button
          onClick={handleInteraction}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded text-sm transition-colors"
        >
          Interact ({clientState.interactions})
        </button>

        <button
          onClick={triggerError}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm transition-colors"
        >
          Trigger Error
        </button>
      </div>

      <div className="mt-4 p-3 bg-yellow-100 rounded text-xs">
        <strong>Note:</strong> This client component might fail to hydrate
        properly if there's a bundle mismatch between server and client code
        versions.
      </div>
    </div>
  );
}
