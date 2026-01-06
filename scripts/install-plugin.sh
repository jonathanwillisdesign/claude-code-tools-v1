#!/bin/bash

# install-plugin.sh - Install individual UX/UI design plugin
# Usage: ./install-plugin.sh <plugin-name>

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MARKETPLACE_DIR="$(dirname "$SCRIPT_DIR")"
CLAUDE_AGENTS_DIR="$HOME/.claude/agents"

# Color output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if plugin name provided
if [ -z "$1" ]; then
    echo -e "${RED}Error: Plugin name required${NC}"
    echo "Usage: $0 <plugin-name>"
    echo "Available plugins: ui-design, ux-design, persona, user-journey-map, user-research"
    exit 1
fi

PLUGIN_NAME="$1"
PLUGIN_DIR="$MARKETPLACE_DIR/plugins/$PLUGIN_NAME"

# Check if plugin exists
if [ ! -d "$PLUGIN_DIR" ]; then
    echo -e "${RED}Error: Plugin '$PLUGIN_NAME' not found${NC}"
    echo "Available plugins in $MARKETPLACE_DIR/plugins/:"
    ls -1 "$MARKETPLACE_DIR/plugins/" 2>/dev/null || echo "  (none)"
    exit 1
fi

# Create .claude/agents directory if it doesn't exist
mkdir -p "$CLAUDE_AGENTS_DIR"

# Find and copy skill markdown file
SKILL_FILE=$(find "$PLUGIN_DIR/skills" -name "*.md" -type f | head -n 1)

if [ -z "$SKILL_FILE" ]; then
    echo -e "${RED}Error: No skill file found in $PLUGIN_DIR/skills/${NC}"
    exit 1
fi

SKILL_FILENAME=$(basename "$SKILL_FILE")
TARGET_FILE="$CLAUDE_AGENTS_DIR/$SKILL_FILENAME"

# Copy skill file
echo -e "${YELLOW}Installing $PLUGIN_NAME...${NC}"
cp "$SKILL_FILE" "$TARGET_FILE"

echo -e "${GREEN}✓ Installed $PLUGIN_NAME skill${NC}"
echo "  Skill file: $TARGET_FILE"

# Check for dependencies
METADATA_FILE="$PLUGIN_DIR/.claude-plugin/metadata.json"
if [ -f "$METADATA_FILE" ] && command -v jq &> /dev/null; then
    DEPENDENCIES=$(jq -r '.dependencies[]?' "$METADATA_FILE" 2>/dev/null)
    if [ -n "$DEPENDENCIES" ]; then
        echo -e "${YELLOW}⚠ Dependencies required:${NC}"
        echo "$DEPENDENCIES" | while read -r dep; do
            echo "  - $dep"
        done
    fi
fi

echo -e "${GREEN}Installation complete!${NC}"
