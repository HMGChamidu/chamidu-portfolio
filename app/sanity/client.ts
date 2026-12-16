import 'server-only';
import { createClient } from '@sanity/client';
import { sanityApiVersion, sanityDataset, sanityProjectId } from './config';

export const sanityClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: true,
  perspective: 'published',
});

export function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  return sanityClient.fetch<T>(query, params, {
    next: { revalidate: 60 },
  });
}
