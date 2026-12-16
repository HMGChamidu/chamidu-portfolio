import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityDataset, sanityProjectId } from './config';

const imageBuilder = createImageUrlBuilder({
  projectId: sanityProjectId,
  dataset: sanityDataset,
});

export function urlFor(source: Parameters<typeof imageBuilder.image>[0]) {
  return imageBuilder.image(source);
}
