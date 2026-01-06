import { SavePersonaInputSchema, type Persona } from '../types/schemas.js';
import { upsertProject, saveProject } from '../utils/storage.js';

export const savePersonaSchema = {
  name: 'save_persona',
  description: 'Save persona data to workflow state for use in downstream design steps',
  inputSchema: {
    type: 'object',
    properties: {
      projectId: {
        type: 'string',
        description: 'Unique identifier for the project',
      },
      personaData: {
        type: 'object',
        description: 'Persona information including name, goals, pain points, etc.',
        properties: {
          name: { type: 'string' },
          age: { type: 'number' },
          occupation: { type: 'string' },
          demographics: { type: 'object' },
          goals: { type: 'array', items: { type: 'string' } },
          painPoints: { type: 'array', items: { type: 'string' } },
          behaviors: { type: 'array', items: { type: 'string' } },
          quote: { type: 'string' },
          technicalContext: { type: 'object' },
        },
        required: ['name', 'goals', 'painPoints'],
      },
    },
    required: ['projectId', 'personaData'],
  },
};

export async function savePersona(args: unknown): Promise<string> {
  const { projectId, personaData } = SavePersonaInputSchema.parse(args);

  const workflow = await upsertProject(projectId);

  const now = new Date().toISOString();
  const personaId = `persona_${Date.now()}`;

  workflow.steps[personaId] = {
    stepType: 'persona',
    data: personaData as Persona,
    createdAt: now,
    updatedAt: now,
  };

  workflow.updatedAt = now;
  await saveProject(workflow);

  return JSON.stringify({
    success: true,
    personaId,
    projectId,
    message: `Persona "${personaData.name}" saved successfully`,
  }, null, 2);
}
