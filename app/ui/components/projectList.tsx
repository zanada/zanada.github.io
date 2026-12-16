import PixelatedImage from './pixelatedImage';
import { PixelWindow } from "./pixelComps/pixelWindow";
import { PixelButton } from "./pixelComps/pixelButton";
import { getProjects, type Project } from '@/app/lib/projects';

/*
Consider if you want to change to Date types for more formatting options
const clients: Client[] = clients_raw.map((client) : Client => {
    return {...client, dob: new Date(client.dob) }
});
*/

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatMonthYear(date: Date | string) {
  return monthYear.format(new Date(date))
}


function ProjectEntry({project} : {project:Project}) {
  let roleline : string = "";
  let dateLine : string;

  if (project.dateEnd !== undefined)
    dateLine = ` (${formatMonthYear(project.dateStart)} - ${formatMonthYear(project.dateEnd)})`;
  else 
    dateLine = `${formatMonthYear(project.dateStart)}`;

  if (project.role !== undefined) roleline = project.role.join(", ")

	return (
    <PixelWindow 
      title={project.title}
      href={`/projects/${project.slug}`}
      top={<>
        {project.links && project.links.map(({uri}) => (
          <PixelButton key={uri}
            href={uri}
            icon="/ui/icon_code.png" 
            iconSize={9}
          />
        ))}
      </>}
      body={
        <div className='flex flex-col sm:flex-row items-start gap-4 sm:gap-8'>
          <div className='w-full shrink-0 sm:w-70'>
            <PixelatedImage className='w-full h-auto object-cover'
              //placeholder='blur'
              src={"/projects/"+project.thumbnail}
              width={1920}
              height={1080}
              alt={project.title + " Thumbnail"}
              sizes="(max-width: 768px) 100vw, 20vw"
            />
          </div>
          <div>
            <p>{dateLine}</p>
            <p>{roleline}{project.tools && ", " + project.tools}</p>
            <p>{project.description}</p>
          </div>
        </div>
      }
    />
	);
}

type ProjectListProps = {
  top?: number;
}

export default async function ProjectList({top}: ProjectListProps) {
  const projects : Project[] = await getProjects()
  const list = top ? projects.slice(0, top) : projects
	return (
		<div className="flex flex-col w-full self-center gap-8 sm:gap-4">
      {list.map(projectProp => (
        <ProjectEntry project={projectProp} key={projectProp.slug} />
      ))}
    </div>
	);
}
