import { MONGODB_URI, DB_NAME } from "$app/env/private";
import { MongoClient } from "mongodb";
import type { NominationsDocument, VotesDocument } from "./schemas/collections";

if (MONGODB_URI == undefined) {
    throw new TypeError('Missing `MONGODB_URI` in private environment variables.');
}

if (DB_NAME == undefined) {
    throw new TypeError('Missing `DB_NAME` in private environment variables.');
}

export const client = new MongoClient(MONGODB_URI);
export const db = client.db(DB_NAME);
export const nominationsCollection = db.collection<NominationsDocument>("nominations");
export const votesCollection = db.collection<VotesDocument>("votes");
export const adminCollection = db.collection("admin");
