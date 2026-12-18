import { getProject, getProjects } from "@/app/lib/projects"

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}


export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)

  return (
    <main className="w-full flex max-w-3xl flex-col gap-4  sm:flex-col">
      <h1>{project?.title}</h1>
      <p>{project?.description}</p>
      {project?.content && <div dangerouslySetInnerHTML={{ __html: project.content }} />}
    </main>
  )
}