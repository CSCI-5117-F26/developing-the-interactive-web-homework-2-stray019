import type { PageServerLoad, Actions } from './$types';
import { db, EJSON } from '#lib/mongo.server';
import { ObjectId } from 'mongodb';
import { auth } from "#lib/server/auth.ts"
import { redirect } from "@sveltejs/kit"

/* mogodb connections: https://oneuptime.com/blog/post/2026-03-31-mongodb-use-mongodb-with-sveltekit/view */

// let value = 0;
// let categories = ["urgent tasks", "non urgent tasks", "for fun"];
export const load: PageServerLoad = async ({ request }) => {


    const session = await auth.api.getSession({
    headers: request.headers
    })
    if(!session) {
        redirect(302, '/login')
    } 

};
