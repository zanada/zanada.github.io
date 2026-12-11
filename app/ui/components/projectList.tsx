import projectData from '../../lib/project_list.json';
import PixelatedImage from './pixelatedImage';
import { PixelWindow } from "./pixelComps/pixelWindow";
import { PixelButton } from "./pixelComps/pixelButton";

const projects : ProjectProps[] = projectData

/*
Consider if you want to change to Date types for more formatting options
const clients: Client[] = clients_raw.map((client) : Client => {
    return {...client, dob: new Date(client.dob) }
});
*/

type ProjectProps = {
  name: string;
  link?: string;
  dateStart: {month:string, year:number};
  dateEnd?: {month:string, year:number};
  madeWith?: string;
  tools?: string;
  role?: string;
  description: string;
  additionalLinks?: {uri:string, text:string}[];
  thumbnail: string;
}

function ProjectEntry({project} : {project:ProjectProps}) {
  let roleline : string = "";
  let toolLine : string = "";
  let dateLine : string;

  if (project.dateEnd !== undefined)
    dateLine = ` (${project.dateStart.month.slice(0,3)} ${project.dateStart.year} - ${project.dateEnd.month.slice(0,3)} ${project.dateEnd.year})`;
  else 
    dateLine = `${project.dateStart.month.slice(0,3)} ${project.dateStart.year}`;
    
  if (project.tools !== undefined) toolLine = project.tools;

  if (project.role !== undefined) roleline = project.role;

	return (
    <PixelWindow 
      title={project.name}
      top={<>
        {project.link &&
          <PixelButton key={project.link}
            href={project.link}
            icon="/ui/icon_code.png" 
            iconSize={9}
          />
        }
        {project.additionalLinks && project.additionalLinks.map(({uri, text}) => (
          <PixelButton key={text}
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
              alt={project.name + " Thumbnail"}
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

function sortProjects(a:ProjectProps, b:ProjectProps) {
  const dateA = new Date(`01 ${a.dateStart.month} ${a.dateStart.year}`);
  const dateB = new Date(`01 ${b.dateStart.month} ${b.dateStart.year}`);
  return dateB.getTime() - dateA.getTime();
}

type ProjectListProps = {
  top?: number;
}

export default function ProjectList({top}: ProjectListProps) {
  var list = projects.sort(sortProjects)
  if (top) list = list.slice(0, top)
	return (
		<div className="flex flex-col w-full self-center gap-8 sm:gap-4">
      {list.map(projectProp => (
        <ProjectEntry project={projectProp} key={projectProp.name} />
      ))}
    </div>
	);
}
