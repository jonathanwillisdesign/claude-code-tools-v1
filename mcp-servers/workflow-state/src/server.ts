#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';

import { ensureStorageDir } from './utils/storage.js';
import { savePersona, savePersonaSchema } from './tools/save-persona.js';
import { saveJourneyMap, saveJourneyMapSchema } from './tools/save-journey-map.js';
import { saveUXDesign, saveUXDesignSchema } from './tools/save-ux-design.js';
import { getWorkflowContext, getWorkflowContextSchema } from './tools/get-workflow-context.js';
import { resetWorkflow, resetWorkflowSchema } from './tools/reset-workflow.js';

class WorkflowStateMCPServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: 'workflow-state-mcp',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
    this.setupErrorHandling();

    console.error('Workflow State MCP Server initialized');
  }

  private setupToolHandlers(): void {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          savePersonaSchema,
          saveJourneyMapSchema,
          saveUXDesignSchema,
          getWorkflowContextSchema,
          resetWorkflowSchema,
        ],
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        let result: string;

        switch (name) {
          case 'save_persona':
            result = await savePersona(args);
            break;

          case 'save_journey_map':
            result = await saveJourneyMap(args);
            break;

          case 'save_ux_design':
            result = await saveUXDesign(args);
            break;

          case 'get_workflow_context':
            result = await getWorkflowContext(args);
            break;

          case 'reset_workflow':
            result = await resetWorkflow(args);
            break;

          default:
            throw new McpError(
              ErrorCode.MethodNotFound,
              `Unknown tool: ${name}`
            );
        }

        return {
          content: [
            {
              type: 'text',
              text: result,
            },
          ],
        };
      } catch (error) {
        if (error instanceof McpError) {
          throw error;
        }

        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        throw new McpError(ErrorCode.InternalError, `Tool execution failed: ${errorMessage}`);
      }
    });
  }

  private setupErrorHandling(): void {
    this.server.onerror = (error) => {
      console.error('[MCP Error]', error);
    };

    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  async run(): Promise<void> {
    // Ensure storage directory exists
    await ensureStorageDir();

    const transport = new StdioServerTransport();
    await this.server.connect(transport);

    console.error('Workflow State MCP Server running on stdio');
  }
}

const server = new WorkflowStateMCPServer();
server.run().catch((error) => {
  console.error('Fatal error running server:', error);
  process.exit(1);
});
