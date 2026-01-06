import { SaveJourneyMapInputSchema, type JourneyMap } from '../types/schemas.js';
import { upsertProject, saveProject } from '../utils/storage.js';

export const saveJourneyMapSchema = {
  name: 'save_journey_map',
  description: 'Save journey map data (Mermaid.js diagrams and analysis) to workflow state',
  inputSchema: {
    type: 'object',
    properties: {
      projectId: {
        type: 'string',
        description: 'Unique identifier for the project',
      },
      journeyMapData: {
        type: 'object',
        description: 'Journey map information including Mermaid.js code and phase analysis',
        properties: {
          title: { type: 'string' },
          mermaidCode: { type: 'string' },
          description: { type: 'string' },
          phases: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                emotionalState: { type: 'number', minimum: 1, maximum: 5 },
                actions: { type: 'array', items: { type: 'string' } },
                painPoints: { type: 'array', items: { type: 'string' } },
              },
            },
          },
          linkedPersonaId: { type: 'string' },
        },
        required: ['title', 'mermaidCode'],
      },
    },
    required: ['projectId', 'journeyMapData'],
  },
};

export async function saveJourneyMap(args: unknown): Promise<string> {
  const { projectId, journeyMapData } = SaveJourneyMapInputSchema.parse(args);

  const workflow = await upsertProject(projectId);

  const now = new Date().toISOString();
  const journeyMapId = `journey_map_${Date.now()}`;

  workflow.steps[journeyMapId] = {
    stepType: 'journey-map',
    data: journeyMapData as JourneyMap,
    createdAt: now,
    updatedAt: now,
  };

  workflow.updatedAt = now;
  await saveProject(workflow);

  return JSON.stringify({
    success: true,
    journeyMapId,
    projectId,
    message: `Journey map "${journeyMapData.title}" saved successfully`,
  }, null, 2);
}
