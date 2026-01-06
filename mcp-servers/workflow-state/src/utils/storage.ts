import fs from 'fs/promises';
import path from 'path';
import { homedir } from 'os';
import type { ProjectWorkflow } from '../types/schemas.js';

const STORAGE_DIR = path.join(homedir(), '.claude', 'workflow-state');

/**
 * Ensure the storage directory exists
 */
export async function ensureStorageDir(): Promise<void> {
  try {
    await fs.mkdir(STORAGE_DIR, { recursive: true });
  } catch (error) {
    console.error('Failed to create storage directory:', error);
    throw new Error('Failed to initialize storage');
  }
}

/**
 * Get the file path for a project's workflow
 */
function getProjectFilePath(projectId: string): string {
  // Sanitize project ID for use in filename
  const sanitized = projectId.replace(/[^a-z0-9_-]/gi, '_');
  return path.join(STORAGE_DIR, `${sanitized}.json`);
}

/**
 * Load a project's workflow from storage
 */
export async function loadProject(projectId: string): Promise<ProjectWorkflow | null> {
  try {
    const filePath = getProjectFilePath(projectId);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as ProjectWorkflow;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      // File doesn't exist yet
      return null;
    }
    console.error(`Failed to load project ${projectId}:`, error);
    throw new Error(`Failed to load project: ${projectId}`);
  }
}

/**
 * Save a project's workflow to storage
 */
export async function saveProject(workflow: ProjectWorkflow): Promise<void> {
  try {
    await ensureStorageDir();
    const filePath = getProjectFilePath(workflow.projectId);
    const data = JSON.stringify(workflow, null, 2);
    await fs.writeFile(filePath, data, 'utf-8');
  } catch (error) {
    console.error(`Failed to save project ${workflow.projectId}:`, error);
    throw new Error(`Failed to save project: ${workflow.projectId}`);
  }
}

/**
 * Delete a project's workflow from storage
 */
export async function deleteProject(projectId: string): Promise<void> {
  try {
    const filePath = getProjectFilePath(projectId);
    await fs.unlink(filePath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      // File doesn't exist, that's okay
      return;
    }
    console.error(`Failed to delete project ${projectId}:`, error);
    throw new Error(`Failed to delete project: ${projectId}`);
  }
}

/**
 * List all project IDs
 */
export async function listProjects(): Promise<string[]> {
  try {
    await ensureStorageDir();
    const files = await fs.readdir(STORAGE_DIR);
    return files
      .filter(f => f.endsWith('.json'))
      .map(f => f.replace('.json', ''));
  } catch (error) {
    console.error('Failed to list projects:', error);
    return [];
  }
}

/**
 * Create or update a project workflow
 */
export async function upsertProject(
  projectId: string,
  projectName?: string
): Promise<ProjectWorkflow> {
  const existing = await loadProject(projectId);

  if (existing) {
    existing.updatedAt = new Date().toISOString();
    if (projectName) {
      existing.projectName = projectName;
    }
    return existing;
  }

  // Create new project
  const workflow: ProjectWorkflow = {
    projectId,
    projectName: projectName || projectId,
    steps: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await saveProject(workflow);
  return workflow;
}
