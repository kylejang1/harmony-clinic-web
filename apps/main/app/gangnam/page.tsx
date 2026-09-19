import { BranchHome } from "@harmony/ui";
import { fetchPublicBoards, HARMONY_LOCATIONS } from "../../lib/boards";
import { toBranchEvent, toBranchNotice } from "../../lib/events";
import { gangnamPageConfig } from "./config";

export default async function GangnamPage() {
  const [notices, events] = await Promise.all([
    fetchPublicBoards("NOTICE", HARMONY_LOCATIONS.gangnam.id, true),
    fetchPublicBoards("EVENT", HARMONY_LOCATIONS.gangnam.id, true)
  ]);

  return (
    <BranchHome
      config={{
        ...gangnamPageConfig,
        notices: notices.slice(0, 3).map(toBranchNotice),
        events: events.slice(0, 3).map(toBranchEvent)
      }}
    />
  );
}
