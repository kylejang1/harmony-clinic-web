import { BranchHome } from "@harmony/ui";
import { gangnamSite } from "../../../gangnam/content/site";

const config = {
  ...gangnamSite,
  heroImage: "/centers/gangnam.webp",
  gallery: ["/centers/gangnam.webp"]
};

export default function GangnamPage() {
  return <BranchHome config={config} />;
}
