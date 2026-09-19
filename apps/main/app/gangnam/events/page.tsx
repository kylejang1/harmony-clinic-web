import { BranchEventsPage } from "@harmony/ui";
import { fetchPublicBoards, HARMONY_LOCATIONS } from "../../../lib/boards";
import { toBranchEvent } from "../../../lib/events";
import { gangnamPageConfig } from "../config";

export default async function Page() {
  const events = await fetchPublicBoards("EVENT", HARMONY_LOCATIONS.gangnam.id, true);

  return <BranchEventsPage config={{ ...gangnamPageConfig, events: events.map(toBranchEvent) }} />;
}
