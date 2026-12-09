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
	saveTask: async ({ request }) => {
		const session = await auth.api.getSession({
			headers: request.headers
		});
		if (!session) {
			redirect(302, "/login");
		}
		const data = await request.formData();
		const taskid = data.get("taskid");
		const task = data.get("task");
		const isDone = data.get("isDone") !== null;
		await db.collection("tasks").updateOne(
			{
				_id: new ObjectId(taskid as string),
				userid: session.user.id
			},
			{
				$set: {
					task,
					isDone,
					timeUpdated: new Date()
				}
			}
		);
		return {
			success: true
		};
	},
	logout: async ({ request }) => {
		await auth.api.signOut({
			headers: request.headers
		});
		redirect(302, "/login");
	}
};