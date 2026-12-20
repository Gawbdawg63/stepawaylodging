import { brand } from "@/lib/content";

/** Where card images and photos are served from: the live site in production
    (Meta has to be able to fetch them), this server when running locally. */
export const assetOrigin = (req: Request) => (process.env.NODE_ENV === "production" ? `https://${brand.domain}` : new URL(req.url).origin);
