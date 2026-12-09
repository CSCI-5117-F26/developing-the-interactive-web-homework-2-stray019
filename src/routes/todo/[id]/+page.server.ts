import type { PageServerLoad, Actions } from './$types';
import { db, EJSON } from '#lib/mongo.server';
import { ObjectId } from 'mongodb';
import { auth } from "#lib/server/auth.ts";
import { redirect } from "@sveltejs/kit"

export const load: PageServerLoad = async ({ params, request }) => {
	const task = await db.collection('tasks').findOne({_id: new ObjectId(params.id)});
	const session = await auth.api.getSession({
	headers: request.headers
	})
	if(!session) {
		redirect(302, '/login')
	} 
	return {
		task: JSON.parse(JSON.stringify(task))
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