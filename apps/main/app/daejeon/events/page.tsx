import { BranchEventsPage } from "@harmony/ui";
import { fetchPublicBoards, HARMONY_LOCATIONS } from "../../../lib/boards";
import { toBranchEvent } from "../../../lib/events";
import { daejeonPageConfig } from "../config";

export default async function Page() {
  const events = await fetchPublicBoards("EVENT", HARMONY_LOCATIONS.daejeon.id, true);

  return <BranchEventsPage config={{ ...daejeonPageConfig, events: events.map(toBranchEvent) }} />;
}
