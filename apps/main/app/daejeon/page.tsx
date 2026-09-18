import { BranchHome } from "@harmony/ui";
import { daejeonSite } from "../../../daejeon/content/site";

const config = {
  ...daejeonSite,
  heroImage: "/centers/daejeon.webp",
  gallery: ["/centers/daejeon.webp"]
};

export default function DaejeonPage() {
  return <BranchHome config={config} />;
}
