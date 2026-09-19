import { BranchHome } from "@harmony/ui";
import { fetchPublicBoards, HARMONY_LOCATIONS } from "../../lib/boards";
import { toBranchEvent } from "../../lib/events";
import { daejeonPageConfig } from "./config";

export default async function DaejeonPage() {
  const events = await fetchPublicBoards("EVENT", HARMONY_LOCATIONS.daejeon.id, true);

  return <BranchHome config={{ ...daejeonPageConfig, events: events.slice(0, 3).map(toBranchEvent) }} />;
}
