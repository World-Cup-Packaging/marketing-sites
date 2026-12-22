import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Turns preview mode off and goes back to the page as the public sees it. */
export async function GET(request: Request) {
  (await draftMode()).disable();
  const path = new URL(request.url).searchParams.get("path") ?? "/";
  // only our own pages: no "//" or "\\" tricks that lead to another site
  redirect(/^\/(?![/\\])[^\s\\]*$/.test(path) ? path : "/");
}
