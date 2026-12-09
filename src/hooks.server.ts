import { auth } from "#lib/server/auth.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
export async function handle({ event, resolve }) {
    const session = await auth.api.getSession({
        headers: event.request.headers
    });

    return svelteKitHandler({ event, resolve, auth, building });
}