# UX/UI Design Marketplace

A modular collection of UX/UI design plugins and tools for Claude, enabling a complete design workflow from user research to production-ready UI.

## Overview

This marketplace provides a comprehensive set of design tools organized around a proven UX workflow:

**Research → Personas → Journey Maps → UX Design → UI Design**

Each plugin is a specialized Claude skill focused on a specific aspect of the design process. The Workflow State MCP server enables data flow between plugins, allowing insights from one step to inform the next.

## Plugins

### Claude Skills

#### 🎨 UI-Design
Generate production-ready, distinctive UI components and interfaces that avoid generic AI aesthetics.

- Bold, context-aware design choices
- Modern CSS (Grid, Flexbox, Custom Properties)
- Thoughtful typography and color palettes
- Meaningful animations and micro-interactions
- Accessibility-first approach

**Use when**: Converting UX designs into production code

#### 🗺️ UX-Design
Create user flows and information architecture with a flow-first approach.

- User flow diagrams and decision trees
- Information architecture and navigation design
- Interaction specifications
- Mobile and desktop considerations
- Flow-before-IA methodology (with exceptions for catalogue apps)

**Use when**: Designing how users navigate through your application

#### 👤 Persona
Generate research-backed user personas to guide design decisions.

- Demographics and psychographics
- Goals, needs, and pain points
- Behavioral patterns
- Technology context
- Multiple formats (cards, empathy maps, narratives)

**Use when**: Understanding who you're designing for

#### 🛤️ User Journey Map
Create user journey maps and flow diagrams using Mermaid.js.

- Journey diagrams with emotional arcs
- Flowcharts for detailed decision paths
- Sequence diagrams for user-system interactions
- State diagrams for complex processes
- Phase-by-phase analysis

**Use when**: Visualizing the complete user experience

#### 🔬 User Research
Generate research plans, discussion guides, and analyze Dovetail insights.

- Comprehensive research planning
- Discussion guide creation
- Integration with Dovetail MCP
- Insight synthesis and analysis
- Research ethics and best practices

**Use when**: Planning studies or analyzing user research data

### MCP Servers

#### 🔄 Workflow State
Manages data flow between plugins, enabling context passing throughout the design workflow.

**Tools**:
- `save_persona` - Save persona data for downstream use
- `save_journey_map` - Store journey maps and flows
- `save_ux_design` - Save UX artifacts (flows, IA)
- `get_workflow_context` - Retrieve data from previous steps
- `reset_workflow` - Clear workflow state for a project

**Storage**: `~/.claude/workflow-state/`

## Installation

### Quick Install

Install all plugins and the workflow-state MCP server:

```bash
cd /Users/jonnywillis/Sites/claude/claude-code-tools-v1
./scripts/install-all.sh
```

### Individual Plugin Install

Install a specific plugin:

```bash
./scripts/install-plugin.sh ui-design
```

Available plugins:
- `ui-design`
- `ux-design`
- `persona`
- `user-journey-map`
- `user-research`

### Manual Installation

1. **Install Skills**:
   Copy skill `.md` files to `~/.claude/agents/`:
   ```bash
   cp plugins/*/skills/*.md ~/.claude/agents/
   ```

2. **Build MCP Server**:
   ```bash
   cd mcp-servers/workflow-state
   npm install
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

## Workflow

### Standard UX/UI Workflow

```
1. User Research (optional)
   ↓
2. Persona Creation
   ↓
3. User Journey Mapping
   ↓
4. UX Design (flows and IA)
   ↓
5. UI Design (production code)
```

### Example Usage

```plaintext
# 1. Create personas
"Create a persona for a project manager using our collaboration tool"
→ Persona skill generates research-backed persona
→ Saves to workflow-state

# 2. Map the journey
"Create a user journey map for Sarah (the PM persona) completing a project setup"
→ Journey Map skill loads persona from workflow-state
→ Generates Mermaid.js journey diagram
→ Saves to workflow-state

# 3. Design UX
"Design the user flows and IA for project creation based on Sarah's journey"
→ UX Design skill loads journey map
→ Creates detailed flow diagrams and IA
→ Saves to workflow-state

# 4. Generate UI
"Create the UI components for the project creation flow"
→ UI Design skill loads UX design
→ Generates production-ready code
→ Applies distinctive aesthetic choices
```

### Workflow Variations

**For catalogue-like apps** (e.g., documentation sites like gov.uk):
```
Persona → UX Design (IA-first) → UI Design
```

**With user research**:
```
User Research → Personas → Journey Maps → UX Design → UI Design
```

## Dependencies

### External Dependencies

- **dovetail-mcp**: Required for user-research skill
  - Location: `/Users/jonnywillis/Sites/mcp/dovetail-mcp/`
  - Install separately and configure in Claude Desktop

### Internal Dependencies

- **Node.js**: >= 22.0.0 (for workflow-state MCP server)
- **npm**: For building MCP server
- **Claude Desktop**: For running skills and MCP servers

## Project Structure

```
claude-code-tools-v1/
├── .claude-marketplace/
│   ├── manifest.json              # Plugin registry
│   ├── README.md                  # Workflow documentation
│   └── workflows/
│       └── ux-workflow.json       # Workflow definition
├── plugins/
│   ├── ui-design/                 # UI Design skill
│   ├── ux-design/                 # UX Design skill
│   ├── persona/                   # Persona skill
│   ├── user-journey-map/          # Journey Map skill
│   └── user-research/             # User Research skill
├── mcp-servers/
│   └── workflow-state/            # Workflow State MCP
├── scripts/
│   ├── install-plugin.sh          # Individual plugin installer
│   └── install-all.sh             # Complete installation
├── package.json                   # Monorepo configuration
└── README.md                      # This file
```

## Technology Stack

- **Skills**: Markdown with YAML frontmatter
- **MCP Server**: TypeScript, Node.js 22+, @modelcontextprotocol/sdk v1.16.0
- **Validation**: Zod schemas
- **Build**: TypeScript 5.8, npm workspaces
- **Storage**: JSON files in `~/.claude/workflow-state/`

## Development

### Build MCP Server

```bash
cd mcp-servers/workflow-state
npm install
npm run build
```

### Run in Development Mode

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

## Troubleshooting

### Skills not appearing in Claude

- Ensure files are in `~/.claude/agents/`
- Restart Claude Desktop
- Check file permissions

### Workflow State MCP not connecting

- Verify `claude-desktop-config.json` is correct
- Check that `dist/server.js` exists
- Look for errors in Claude Desktop logs
- Restart Claude Desktop

### Dovetail integration not working

- Ensure `dovetail-mcp` is installed and configured
- Check Dovetail API key is set
- Verify dovetail-mcp is listed in Claude Desktop config

## Contributing

This is a personal toolkit. For suggestions or issues, contact Jonny Willis.

## License

MIT License - See LICENSE file for details

## Author

Jonny Willis

## Acknowledgments

- Inspired by [Anthropic's frontend-design plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design)
- Built with the [Model Context Protocol SDK](https://github.com/modelcontextprotocol/sdk)
