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
    const userid = session?.user.id
    const tasks = await db.collection('tasks').find({userid:userid, isDone:true}).toArray();
    const categories = await db.collection('categories').find({userid:userid}).toArray();
	return {
        categories: JSON.parse(JSON.stringify(categories)),
        tasks: JSON.parse(JSON.stringify(tasks)) 
	};
};

export const actions: Actions = {
    logout: async ({ request }) => {
        await auth.api.signOut({
            headers: request.headers
        });
        redirect(302, "/login");
    }
};