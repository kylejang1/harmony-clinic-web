import { BranchHome } from "@harmony/ui";
import { fetchPublicBoards, HARMONY_LOCATIONS } from "../../lib/boards";
import { toBranchEvent } from "../../lib/events";
import { gangnamPageConfig } from "./config";

export default async function GangnamPage() {
  const events = await fetchPublicBoards("EVENT", HARMONY_LOCATIONS.gangnam.id, true);

  return <BranchHome config={{ ...gangnamPageConfig, events: events.slice(0, 3).map(toBranchEvent) }} />;
}
