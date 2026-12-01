import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import { db } from '../lib/db';
import { validateName } from '../lib/project.mjs';
import { revalidatePath } from 'next/cache';
export const dynamic = 'force-dynamic';

async function createProject(formData) {
  'use server';
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');
  const name = validateName(formData.get('name'));
  await db.project.create({data:{ownerId:userId,name}});
  revalidatePath('/');
}

async function deleteProject(formData) {
  'use server';
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');
  const id = formData.get('id');
  if (typeof id !== 'string' || !id) throw new Error('Invalid project');
  await db.project.deleteMany({where:{id,ownerId:userId}});
  revalidatePath('/');
}

export default async function Page() {
  const {userId} = await auth();
  const projects = userId ? await db.project.findMany({where:{ownerId:userId},orderBy:{createdAt:'desc'},take:100}) : [];
  return <main><header><h1>Project workspace</h1><SignedIn><UserButton/></SignedIn></header>
  <SignedOut><p>Sign in to manage your private projects.</p><SignInButton mode="modal"><button>Sign in</button></SignInButton></SignedOut>
  <SignedIn><form action={createProject}><label htmlFor="name">Project name</label><input id="name" name="name" required maxLength={100}/><button>Create project</button></form>
  <h2>Your projects</h2>{projects.length===0 && <p>No projects yet.</p>}
  <ul>{projects.map(p=><li key={p.id}><span>{p.name}</span><form action={deleteProject}><input type="hidden" name="id" value={p.id}/><button>Delete</button></form></li>)}</ul></SignedIn></main>;
}
