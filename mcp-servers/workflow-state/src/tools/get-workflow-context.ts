import { GetWorkflowContextInputSchema } from '../types/schemas.js';
import { loadProject } from '../utils/storage.js';

export const getWorkflowContextSchema = {
  name: 'get_workflow_context',
  description: 'Retrieve workflow context for a project to access data from previous design steps',
  inputSchema: {
    type: 'object',
    properties: {
      projectId: {
        type: 'string',
        description: 'Unique identifier for the project',
      },
      step: {
        type: 'string',
        enum: ['persona', 'journey-map', 'ux-design', 'ui-design', 'all'],
        description: 'Specific step to retrieve, or "all" for complete workflow',
      },
    },
    required: ['projectId'],
  },
};

export async function getWorkflowContext(args: unknown): Promise<string> {
  const { projectId, step } = GetWorkflowContextInputSchema.parse(args);

  const workflow = await loadProject(projectId);

  if (!workflow) {
    return JSON.stringify({
      success: false,
      message: `No workflow found for project: ${projectId}`,
      context: null,
    }, null, 2);
  }

  // If no step specified or 'all', return everything
  if (!step || step === 'all') {
    return JSON.stringify({
      success: true,
      projectId,
      projectName: workflow.projectName,
      createdAt: workflow.createdAt,
      updatedAt: workflow.updatedAt,
      steps: workflow.steps,
      stepCount: Object.keys(workflow.steps).length,
    }, null, 2);
  }

  // Filter by step type
  const filteredSteps = Object.entries(workflow.steps)
    .filter(([_, stepData]) => stepData.stepType === step)
    .reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {} as typeof workflow.steps);

  const stepCount = Object.keys(filteredSteps).length;

  return JSON.stringify({
    success: true,
    projectId,
    projectName: workflow.projectName,
    requestedStep: step,
    steps: filteredSteps,
    stepCount,
    message: stepCount === 0
      ? `No ${step} data found in workflow`
      : `Found ${stepCount} ${step} step(s)`,
  }, null, 2);
}
