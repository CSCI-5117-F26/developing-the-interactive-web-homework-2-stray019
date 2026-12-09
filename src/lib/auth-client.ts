import { createAuthClient } from "better-auth/svelte"
export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: "https://developing-the-interactive-web-homework-2-stray019-nqopmm1wi.vercel.app/"
})
