const production = process.env.NODE_ENV === "production";
const prefix = production ? "__Host-" : "";
export const sessionCookie = prefix + "okurmen-session";
export const challengeCookie = prefix + "okurmen-challenge";
export const cookieOptions = (maxAge: number) => ({
  path: "/", secure: production, httpOnly: true, sameSite: "strict" as const, maxAge,
});
