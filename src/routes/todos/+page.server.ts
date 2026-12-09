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
    const tasks = await db.collection('tasks').find({userid:userid}).toArray();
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
	},
    addTask: async ({ request }) => {
        const session = await auth.api.getSession({
		headers: request.headers
	    });
        if (!session) {
		throw redirect(302, '/login');
	    }
        const tasks = db.collection('tasks');
        const data = await request.formData();
        const task = data.get('task');
        const categoryid = data.get('categoryid');
        const result = await tasks.insertOne({
            task,
            userid: session.user.id,
            categoryid: categoryid,
            isDone: false,
            timeCreated: new Date(),
            timeUpdated: new Date()
        });
        return {
            success: true,
            id: result.insertedId.toString()
        };
    },
    addCategory: async ({ request }) => {
        const session = await auth.api.getSession({
		headers: request.headers
	    });
        if (!session) {
		throw redirect(302, '/login');
	    }
        const categories = db.collection('categories');
        const data = await request.formData();
        const category = data.get('category');
        const result = await categories.insertOne({
            userid: session.user.id,
            category,
            timeCreated: new Date(),
            timeUpdated: new Date()
        });
        return {
            success: true,
            id: result.insertedId.toString()
        };
    },

    markCompleted: async ({ request }) => {
        const session = await auth.api.getSession({
		headers: request.headers
	    });
        if (!session) {
		throw redirect(302, '/login');
	    }
        const data = await request.formData();
        const taskid = data.get('taskid');
        const isDone = data.get("isDone") === "true";
        const tasks = await db.collection("tasks").updateOne({
                _id: new ObjectId(taskid as string),
			    userid: session.user.id
            },
            {
                $set: {
                    isDone,
                    timeUpdate: new Date()
                }
        });
        return {
            success: true
        };
    }
};