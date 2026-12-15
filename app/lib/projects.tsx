import projectData from './project_list.json';

export type Project = {
  name: string;
	slug: string;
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

export async function getProjects() : Promise<Project[]> {
	return projectData
}

export async function getProject(slug: string): Promise<Project|undefined> {
  return projectData.find((p) => p.slug === slug)
}