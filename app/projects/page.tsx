import { artData } from "../lib/art-imports"
import ProjectList from "../ui/components/projectList"

export default function Page() {
  return (
    <main className="w-full flex max-w-3xl flex-col gap-4  sm:flex-col">
      <h1 className="text-center tracking-tight text-foreground dark:text-secondary-100">
        Projects
      </h1>
      <ProjectList/>
    </main>
  )
}