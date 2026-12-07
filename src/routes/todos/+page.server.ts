import type { PageServerLoad, Actions } from './$types';
import { db, EJSON } from '#lib/mongo.server';
import { ObjectId } from 'mongodb';

/* mogodb connections: https://oneuptime.com/blog/post/2026-03-31-mongodb-use-mongodb-with-sveltekit/view */

// let value = 0;
// let categories = ["urgent tasks", "non urgent tasks", "for fun"];
export const load: PageServerLoad = async ({ params }) => {
    const tasks = await db.collection('tasks').find({}).toArray();
    const categories = await db.collection('categories').find({}).toArray();
	return {
        categories: JSON.parse(JSON.stringify(categories)),
        tasks: JSON.parse(JSON.stringify(tasks)) 
	};
};

export const actions: Actions = {
    addTask: async ({ request }) => {
        const tasks = db.collection('tasks');
        const data = await request.formData();
        const task = data.get('task');
        const categoryid = data.get('categoryid');
        const result = await tasks.insertOne({
            task,
            userid: 0, // placeholder id
            categoryid: categoryid, // uncategorized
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
        const categories = db.collection('categories');
        const data = await request.formData();
        const category = data.get('category');
        const result = await categories.insertOne({
            userid: 0, // placeholder
            category,
            createdAt: new Date()
        });
        return {
            success: true,
            id: result.insertedId.toString()
        };
    }
};