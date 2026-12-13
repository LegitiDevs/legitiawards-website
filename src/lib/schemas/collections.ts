import type { NominationVotes, VotingVotes } from "./voting"

export type NominationsDocument = NominationVotes & {
  hashed_ip: string,
  submitted_at: Date
}

export type SerializedNominationsDocument = NominationVotes & {
  _id: string,
  hashed_ip: string,
  submitted_at: string
}

export type VotesDocument = VotingVotes & {
  hashed_ip: string,
  submitted_at: Date
}