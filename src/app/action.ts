"use server";
import { redirect } from "next/navigation";

// Server action that redirects to a dynamic URL
export async function handleSubmission(formData: FormData) {
  const question = formData.get("question") as string;
  const sessionId = Math.random().toString(36).substring(2, 15);

  // Simulate getting a dynamic URL (this could be from a database, API call, etc.)
  const dynamicUrl = `/session/${sessionId}?question=${encodeURIComponent(
    question
  )}`;

  // This redirect will cause the RSC payload mismatch if bundles are different
  redirect(dynamicUrl);
}
