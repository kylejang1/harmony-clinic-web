import { gangnamSite } from "../../../gangnam/content/site";

const spaceImages = [
  "/centers/gangnam-space-1.webp",
  "/centers/gangnam-space-2.webp",
  "/centers/gangnam-space-3.webp",
  "/centers/gangnam.webp"
];

export const gangnamPageConfig = {
  ...gangnamSite,
  heroImage: "/centers/gangnam.webp",
  spaces: gangnamSite.spaces?.map((space, index) => ({
    ...space,
    image: spaceImages[index] ?? space.image
  })),
  mapPreviewImage: "/centers/gangnam-map-preview.webp"
};
