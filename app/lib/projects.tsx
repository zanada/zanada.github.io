import 'server-only'

import path from 'node:path'
import fs from 'node:fs/promises'
import matter from 'gray-matter';
import { marked } from 'marked';

export type Project = {
  title: string;
	slug: string;
  dateStart: string;
  dateEnd?: string;
  best: boolean;
  collaborators?: {name:string, link:string}[];
  tools?: string[];
  role?: string[];
  description: string;
  links?: {uri:string, type:string}[];
  thumbnail: string;
  images?: string[];
  content?: string;
}

const dir = path.join(process.cwd(), 'app', 'lib', 'projects')

async function readProject(file: string): Promise<Project> {
  const raw = await fs.readFile(path.join(dir, file), 'utf8')
  const { data, content } = matter(raw)
  return {
    slug: file.replace(/\.md$/, ''),
    title: data.title,
    content: await marked.parse(content),

    dateStart: new Date(data.date).toISOString(),
    dateEnd: data.dateEnd ? new Date(data.dateEnd).toISOString() : undefined,
    best: data.best,
    collaborators: data.collaborators,
    tools: data.tools,
    role: data.role,
    description: data.description,
    links: data.links,
    thumbnail: data.thumbnail,
    images: data.images
  }
}

export async function getProjects() : Promise<Project[]> {
	const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.md'))
  const projects = await Promise.all(files.map(readProject))
  return projects.sort((a, b) => b.dateStart.localeCompare(a.dateStart)) // newest first
}

export async function getProject(slug: string): Promise<Project|undefined> {
  return await readProject(slug + ".md")
}