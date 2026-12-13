import { CURRENT_EVENT } from "#lib/constants.ts";
import * as z from "zod"
import { categories } from "./categories";
import nominees from "#lib/data/cla2027/nominees.json" with {type: "json"}

export const NominationsVotesSchema = z.object({
    event_id: z.literal(CURRENT_EVENT),
    categories: categories[CURRENT_EVENT]
})

export const VotingVotesSchema = z.object({
    event_id: z.literal(CURRENT_EVENT),
    categories: z.object(Object.fromEntries(
        Object.entries(nominees.category).map(([category, nominees]) => [
            category, z.literal(nominees)
        ])
    ))
})

export type NominationVotes = z.infer<typeof NominationsVotesSchema>
export type VotingVotes = z.infer<typeof VotingVotesSchema>