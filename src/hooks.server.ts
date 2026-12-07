import { auth } from "#lib/auth.js"; // SvelteKit 2: "$lib/auth"
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env"; // SvelteKit 2: "$app/environment"
export async function handle({ event, resolve }) {
    const session = await auth.api.getSession({
        headers: event.request.headers
    });

    return svelteKitHandler({ event, resolve, auth, building });
}