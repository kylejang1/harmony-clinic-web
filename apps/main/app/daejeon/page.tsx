import { BranchHome } from "@harmony/ui";
import { fetchPublicBoards, HARMONY_LOCATIONS } from "../../lib/boards";
import { toBranchEvent, toBranchNotice } from "../../lib/events";
import { daejeonPageConfig } from "./config";

export default async function DaejeonPage() {
  const [notices, events] = await Promise.all([
    fetchPublicBoards("NOTICE", HARMONY_LOCATIONS.daejeon.id, true),
    fetchPublicBoards("EVENT", HARMONY_LOCATIONS.daejeon.id, true)
  ]);

  return (
    <BranchHome
      config={{
        ...daejeonPageConfig,
        notices: notices.slice(0, 3).map(toBranchNotice),
        events: events.slice(0, 3).map(toBranchEvent)
      }}
    />
  );
}
