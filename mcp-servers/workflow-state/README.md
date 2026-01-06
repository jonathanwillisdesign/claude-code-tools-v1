# Workflow State MCP Server

MCP server that manages workflow state and enables data flow between UX/UI design plugins.

## Overview

The Workflow State MCP server provides persistent storage for design workflow data, allowing context to flow between plugins:

**Persona → Journey Map → UX Design → UI Design**

Each plugin can save its outputs and load context from previous steps, ensuring consistency throughout the design process.

## Features

### State Management

Stores workflow data in JSON files at `~/.claude/workflow-state/[project-id].json`

Each project contains:
- Multiple personas
- Journey maps with Mermaid.js diagrams
- UX design artifacts (flows, IA)
- Links between related items

### Tools

#### `save_persona`
Save persona data for downstream use.

**Input**:
```json
{
  "projectId": "my-app",
  "personaData": {
    "name": "Sarah Chen",
    "goals": ["Efficient project coordination", "Clear team visibility"],
    "painPoints": ["Tool fragmentation", "Status reporting overhead"],
    "behaviors": ["Checks tools constantly", "Prefers keyboard shortcuts"]
  }
}
```

**Output**:
```json
{
  "success": true,
  "personaId": "persona_1234567890",
  "projectId": "my-app",
  "message": "Persona 'Sarah Chen' saved successfully"
}
```

#### `save_journey_map`
Store journey maps and flow diagrams.

**Input**:
```json
{
  "projectId": "my-app",
  "journeyMapData": {
    "title": "Project Setup Journey",
    "mermaidCode": "journey\n    title Project Setup...",
    "description": "Journey for PM setting up new project",
    "phases": [
      {
        "name": "Discovery",
        "emotionalState": 3,
        "actions": ["Search for template", "Review options"],
        "painPoints": ["Too many templates to choose from"]
      }
    ],
    "linkedPersonaId": "persona_1234567890"
  }
}
```

**Output**:
```json
{
  "success": true,
  "journeyMapId": "journey_map_1234567890",
  "projectId": "my-app",
  "message": "Journey map 'Project Setup Journey' saved successfully"
}
```

#### `save_ux_design`
Save UX design artifacts.

**Input**:
```json
{
  "projectId": "my-app",
  "uxDesignData": {
    "flows": [
      {
        "name": "Project Creation Flow",
        "description": "3-step flow: Template → Details → Confirm",
        "diagram": "flowchart TD..."
      }
    ],
    "informationArchitecture": {
      "structure": "Home → Projects → Settings",
      "navigation": ["Global nav", "Project nav", "Utility nav"]
    },
    "linkedJourneyMapId": "journey_map_1234567890"
  }
}
```

**Output**:
```json
{
  "success": true,
  "uxDesignId": "ux_design_1234567890",
  "projectId": "my-app",
  "message": "UX design saved successfully with 1 flows"
}
```

#### `get_workflow_context`
Retrieve workflow data for a project.

**Input**:
```json
{
  "projectId": "my-app",
  "step": "persona"  // Optional: "persona", "journey-map", "ux-design", "ui-design", or "all"
}
```

**Output**:
```json
{
  "success": true,
  "projectId": "my-app",
  "projectName": "my-app",
  "requestedStep": "persona",
  "steps": {
    "persona_1234567890": {
      "stepType": "persona",
      "data": { ... },
      "createdAt": "2024-01-06T...",
      "updatedAt": "2024-01-06T..."
    }
  },
  "stepCount": 1,
  "message": "Found 1 persona step(s)"
}
```

#### `reset_workflow`
Clear all workflow state for a project.

**Input**:
```json
{
  "projectId": "my-app"
}
```

**Output**:
```json
{
  "success": true,
  "projectId": "my-app",
  "message": "Workflow state for project 'my-app' has been reset"
}
```

## Installation

### Automatic (via install-all.sh)

```bash
cd /path/to/claude-code-tools-v1
./scripts/install-all.sh
```

### Manual

1. **Install dependencies**:
   ```bash
   cd mcp-servers/workflow-state
   npm install
   ```

2. **Build**:
   ```bash
   npm run build
   ```

3. **Configure Claude Desktop**:
   Add to `~/.config/claude/claude-desktop-config.json`:
   ```json
   {
     "mcpServers": {
       "workflow-state": {
         "command": "node",
         "args": ["/Users/jonnywillis/Sites/claude/claude-code-tools-v1/mcp-servers/workflow-state/dist/server.js"]
       }
     }
   }
   ```

4. **Restart Claude Desktop**

## Development

### Build
```bash
npm run build
```

### Development Mode
```bash
npm run dev
```

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
npm run lint:fix
```

### Testing
```bash
npm test
npm run test:watch
```

### Inspector (Debug MCP)
```bash
npm run inspector
```

## Storage

### Location
`~/.claude/workflow-state/`

### Format
Each project is stored as a JSON file:
- Filename: `[project-id].json` (sanitized)
- Format: See `src/types/schemas.ts` for schema

### Example Storage
```json
{
  "projectId": "my-app",
  "projectName": "My App",
  "steps": {
    "persona_1234567890": {
      "stepType": "persona",
      "data": {
        "name": "Sarah Chen",
        "goals": ["..."],
        "painPoints": ["..."]
      },
      "createdAt": "2024-01-06T10:00:00.000Z",
      "updatedAt": "2024-01-06T10:00:00.000Z"
    },
    "journey_map_1234567891": {
      "stepType": "journey-map",
      "data": {
        "title": "Project Setup",
        "mermaidCode": "...",
        "linkedPersonaId": "persona_1234567890"
      },
      "createdAt": "2024-01-06T10:15:00.000Z",
      "updatedAt": "2024-01-06T10:15:00.000Z"
    }
  },
  "createdAt": "2024-01-06T10:00:00.000Z",
  "updatedAt": "2024-01-06T10:15:00.000Z"
}
```

## Architecture

```
src/
├── server.ts           # MCP server entry point
├── types/
│   └── schemas.ts      # Zod validation schemas
├── tools/
│   ├── save-persona.ts
│   ├── save-journey-map.ts
│   ├── save-ux-design.ts
│   ├── get-workflow-context.ts
│   └── reset-workflow.ts
└── utils/
    └── storage.ts      # File-based storage layer
```

## Technology

- **TypeScript** 5.8
- **Node.js** >= 22.0.0
- **MCP SDK** @modelcontextprotocol/sdk ^1.16.0
- **Validation** Zod ^3.23.8

## Error Handling

The server returns MCP-compliant errors:

- **MethodNotFound**: Unknown tool requested
- **InternalError**: Storage or validation errors
- **InvalidParams**: Invalid input (caught by Zod validation)

## Troubleshooting

### Server not connecting

1. Check Claude Desktop config path is correct
2. Verify `dist/server.js` exists (run `npm run build`)
3. Check Node.js version (>= 22.0.0)
4. Look for errors in Claude Desktop logs
5. Restart Claude Desktop

### Data not persisting

1. Check `~/.claude/workflow-state/` directory exists
2. Verify write permissions
3. Check for errors in server logs (`console.error` output)

### Invalid data errors

1. Check input matches schema (see `src/types/schemas.ts`)
2. Ensure required fields are provided
3. Verify data types match schema

## Used By

This MCP server is used by the following plugins:
- **Persona** - Saves persona data
- **User Journey Map** - Saves journey maps, loads personas
- **UX Design** - Saves UX artifacts, loads journey maps
- **UI Design** - Loads all previous context

## Support

For issues:
1. Check installation steps
2. Verify Claude Desktop configuration
3. Look for errors in logs
4. Contact Jonny Willis

## License

MIT
