import { connection } from 'next/server';
import HomeClient from './components/HomeClient';
import { getProjects } from './sanity/projects';

export default async function HomePage() {
  await connection();
  const projects = await getProjects();

  return <HomeClient projects={projects} />;
}
