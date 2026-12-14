import type { Access, PayloadRequest } from "payload";

type WithRoles = { roles?: string[] | null } | null | undefined;

/** Steve's account (and anyone else running the whole platform): sees every website. */
export const isSuperAdmin = (user: unknown): boolean => Boolean((user as WithRoles)?.roles?.includes("super-admin"));

export const superAdminOnly: Access = ({ req }) => isSuperAdmin(req.user);

export const loggedIn: Access = ({ req }) => Boolean(req.user);

/**
 * The public websites only ever see published content. Signed-in editors also see drafts.
 * (Signed-in editors are further limited to their own websites by the multi-tenant plugin.)
 */
export const publishedOrSignedIn: Access = ({ req }: { req: PayloadRequest }) =>
  req.user ? true : { _status: { equals: "published" } };

export const anyone: Access = () => true;
