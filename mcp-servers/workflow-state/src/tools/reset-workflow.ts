import { ResetWorkflowInputSchema } from '../types/schemas.js';
import { deleteProject } from '../utils/storage.js';

export const resetWorkflowSchema = {
  name: 'reset_workflow',
  description: 'Reset/clear all workflow state for a project',
  inputSchema: {
    type: 'object',
    properties: {
      projectId: {
        type: 'string',
        description: 'Unique identifier for the project to reset',
      },
    },
    required: ['projectId'],
  },
};

export async function resetWorkflow(args: unknown): Promise<string> {
  const { projectId } = ResetWorkflowInputSchema.parse(args);

  await deleteProject(projectId);

  return JSON.stringify({
    success: true,
    projectId,
    message: `Workflow state for project "${projectId}" has been reset`,
  }, null, 2);
}
