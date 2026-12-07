import type { PageServerLoad, Actions } from './$types';
import { db, EJSON } from '#lib/mongo.server';

/* mogodb connections: https://oneuptime.com/blog/post/2026-03-31-mongodb-use-mongodb-with-sveltekit/view */

import { ObjectId } from 'mongodb';

export const load: PageServerLoad = async ({ params }) => {
	const task = await db.collection('tasks').findOne({_id: new ObjectId(params.id)});
    
	return {
		task: JSON.parse(JSON.stringify(task))
	};
};