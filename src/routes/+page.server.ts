import type { PageServerLoad, Actions } from './$types';
import { db, EJSON } from '#lib/mongo.server';
import { ObjectId } from 'mongodb';
import { auth } from "#lib/server/auth.ts"
import { redirect } from "@sveltejs/kit"

export async function load({ request }) {
	const session = await auth.api.getSession({
        headers: request.headers
    })
    if(session) {
        redirect(302, '/todos')
    } 
	else {
		redirect(302, '/login')
	}
}