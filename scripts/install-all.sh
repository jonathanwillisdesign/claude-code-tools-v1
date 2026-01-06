#!/bin/bash

# install-all.sh - Install all UX/UI design plugins and MCP servers
# Usage: ./install-all.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MARKETPLACE_DIR="$(dirname "$SCRIPT_DIR")"
CLAUDE_AGENTS_DIR="$HOME/.claude/agents"
CLAUDE_CONFIG_DIR="$HOME/.config/claude"
CLAUDE_CONFIG_FILE="$CLAUDE_CONFIG_DIR/claude-desktop-config.json"

# Color output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}UX/UI Marketplace Installation${NC}"
echo -e "${BLUE}================================${NC}"
echo ""

# Create directories
echo -e "${YELLOW}Creating directories...${NC}"
mkdir -p "$CLAUDE_AGENTS_DIR"
mkdir -p "$CLAUDE_CONFIG_DIR"

# Install skills
echo ""
echo -e "${YELLOW}Installing skills...${NC}"
PLUGINS=("ui-design" "ux-design" "persona" "user-journey-map" "user-research")

for plugin in "${PLUGINS[@]}"; do
    SKILL_FILE=$(find "$MARKETPLACE_DIR/plugins/$plugin/skills" -name "*.md" -type f | head -n 1)
    if [ -n "$SKILL_FILE" ]; then
        SKILL_FILENAME=$(basename "$SKILL_FILE")
        cp "$SKILL_FILE" "$CLAUDE_AGENTS_DIR/$SKILL_FILENAME"
        echo -e "${GREEN}✓${NC} Installed $plugin"
    else
        echo -e "${RED}✗${NC} Skill not found for $plugin"
    fi
done

# Build Workflow State MCP server
echo ""
echo -e "${YELLOW}Building Workflow State MCP server...${NC}"
cd "$MARKETPLACE_DIR/mcp-servers/workflow-state"

if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm not found. Please install Node.js and npm.${NC}"
    exit 1
fi

npm install
npm run build

if [ -f "dist/server.js" ]; then
    echo -e "${GREEN}✓${NC} Built workflow-state MCP server"
else
    echo -e "${RED}✗${NC} Failed to build workflow-state MCP server"
    exit 1
fi

# Configure Claude Desktop
echo ""
echo -e "${YELLOW}Configuring Claude Desktop...${NC}"

WORKFLOW_STATE_PATH="$MARKETPLACE_DIR/mcp-servers/workflow-state/dist/server.js"

# Check if config file exists
if [ ! -f "$CLAUDE_CONFIG_FILE" ]; then
    echo -e "${YELLOW}Creating new Claude Desktop config...${NC}"
    cat > "$CLAUDE_CONFIG_FILE" <<EOF
{
  "mcpServers": {
    "workflow-state": {
      "command": "node",
      "args": ["$WORKFLOW_STATE_PATH"]
    }
  }
}
EOF
    echo -e "${GREEN}✓${NC} Created $CLAUDE_CONFIG_FILE"
else
    echo -e "${YELLOW}⚠${NC} Claude Desktop config already exists at: $CLAUDE_CONFIG_FILE"
    echo ""
    echo "Add the following to your mcpServers section:"
    echo ""
    echo -e "${BLUE}\"workflow-state\": {${NC}"
    echo -e "${BLUE}  \"command\": \"node\",${NC}"
    echo -e "${BLUE}  \"args\": [\"$WORKFLOW_STATE_PATH\"]${NC}"
    echo -e "${BLUE}}${NC}"
    echo ""
fi

# Summary
echo ""
echo -e "${BLUE}================================${NC}"
echo -e "${GREEN}Installation Complete!${NC}"
echo -e "${BLUE}================================${NC}"
echo ""
echo "Installed Skills:"
for plugin in "${PLUGINS[@]}"; do
    echo "  • $plugin"
done
echo ""
echo "MCP Servers:"
echo "  • workflow-state"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Restart Claude Desktop to load the new configuration"
echo "2. Check that workflow-state MCP server is connected"
echo "3. Start using the UX/UI design skills!"
echo ""
echo -e "${YELLOW}Dependencies:${NC}"
echo "• user-research skill requires dovetail-mcp (install separately)"
echo ""
echo "For more information, see: $MARKETPLACE_DIR/README.md"
