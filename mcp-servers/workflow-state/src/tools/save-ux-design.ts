import { SaveUXDesignInputSchema, type UXDesign } from '../types/schemas.js';
import { upsertProject, saveProject } from '../utils/storage.js';

export const saveUXDesignSchema = {
  name: 'save_ux_design',
  description: 'Save UX design artifacts (flows, IA, interaction specs) to workflow state',
  inputSchema: {
    type: 'object',
    properties: {
      projectId: {
        type: 'string',
        description: 'Unique identifier for the project',
      },
      uxDesignData: {
        type: 'object',
        description: 'UX design information including flows and information architecture',
        properties: {
          flows: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                description: { type: 'string' },
                diagram: { type: 'string' },
              },
            },
          },
          informationArchitecture: {
            type: 'object',
            properties: {
              structure: { type: 'string' },
              navigation: { type: 'array', items: { type: 'string' } },
            },
          },
          interactionSpecs: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                interaction: { type: 'string' },
                specification: { type: 'string' },
              },
            },
          },
          linkedJourneyMapId: { type: 'string' },
        },
      },
    },
    required: ['projectId', 'uxDesignData'],
  },
};

export async function saveUXDesign(args: unknown): Promise<string> {
  const { projectId, uxDesignData } = SaveUXDesignInputSchema.parse(args);

  const workflow = await upsertProject(projectId);

  const now = new Date().toISOString();
  const uxDesignId = `ux_design_${Date.now()}`;

  workflow.steps[uxDesignId] = {
    stepType: 'ux-design',
    data: uxDesignData as UXDesign,
    createdAt: now,
    updatedAt: now,
  };

  workflow.updatedAt = now;
  await saveProject(workflow);

  const flowCount = uxDesignData.flows?.length || 0;

  return JSON.stringify({
    success: true,
    uxDesignId,
    projectId,
    message: `UX design saved successfully with ${flowCount} flows`,
  }, null, 2);
}
