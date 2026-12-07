import { MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

export const EJSON = BSON.EJSON;

export const client = new MongoClient(MONGODB_URI);
attachDatabasePool(client);

export const db = client.db('hw2_db')