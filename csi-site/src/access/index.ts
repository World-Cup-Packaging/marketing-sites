import type { Access, FieldAccess, PayloadRequest } from "payload";

/** Admins can add and remove people. Everyone else who can sign in edits the website. */
export const isAdmin = (user: unknown): boolean => (user as { role?: string | null } | null | undefined)?.role === "admin";

export const adminOnly: Access = ({ req }) => isAdmin(req.user);
export const adminField: FieldAccess = ({ req }) => isAdmin(req.user);

export const loggedIn: Access = ({ req }) => Boolean(req.user);

/** Visitors only ever get published content. People signed in to the editor also see drafts. */
export const publishedOrSignedIn: Access = ({ req }: { req: PayloadRequest }) =>
  req.user ? true : { _status: { equals: "published" } };

export const anyone: Access = () => true;
