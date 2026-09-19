import { daejeonSite } from "../../../daejeon/content/site";

const spaceImages = [
  "/centers/daejeon.webp",
  "/centers/daejeon-space-1.webp",
  "/centers/daejeon-space-2.webp",
  "/centers/daejeon-space-3.webp"
];

export const daejeonPageConfig = {
  ...daejeonSite,
  heroImage: "/centers/daejeon.webp",
  spaces: daejeonSite.spaces?.map((space, index) => ({
    ...space,
    image: spaceImages[index] ?? space.image
  })),
  mapPreviewImage: "/centers/daejeon-map-preview.webp"
};
