import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Turns on preview mode (unpublished changes from the editor) for this browser,
 * then opens the page. The editor's Preview and Live Preview buttons link here.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const secret = process.env.PREVIEW_SECRET;
  if (!secret || url.searchParams.get("secret") !== secret) {
    return new Response("This preview link isn't valid.", { status: 401 });
  }
  const path = url.searchParams.get("path") ?? "/";
  // Only pages on this website, never another site.
  const safe = path.startsWith("/") && !path.startsWith("//") ? path : "/";
  (await draftMode()).enable();
  redirect(safe);
}
