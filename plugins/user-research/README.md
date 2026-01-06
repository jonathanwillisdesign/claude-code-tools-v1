# User-Research Plugin

Generate research plans, discussion guides, and analyze Dovetail insights to inform UX/UI design decisions.

## Overview

The User-Research plugin helps you conduct rigorous, ethical user research by:
- Creating comprehensive research plans
- Generating discussion guides for interviews and focus groups
- Analyzing user insights from Dovetail
- Synthesizing findings into actionable recommendations
- Supporting personas and journey maps with real data

## Installation

### Via install-all.sh
```bash
cd /path/to/claude-code-tools-v1
./scripts/install-all.sh
```

### Via install-plugin.sh
```bash
./scripts/install-plugin.sh user-research
```

### Manual
```bash
cp plugins/user-research/skills/user-research.md ~/.claude/agents/
```

## Dependencies

**Required**: `dovetail-mcp` server must be installed and configured.

### Installing dovetail-mcp

The user-research skill integrates with your existing dovetail-mcp server at:
`/Users/jonnywillis/Sites/mcp/dovetail-mcp/`

Ensure it's configured in `~/.config/claude/claude-desktop-config.json`:

```json
{
  "mcpServers": {
    "dovetail": {
      "command": "node",
      "args": ["/Users/jonnywillis/Sites/mcp/dovetail-mcp/dist/index.js"],
      "env": {
        "DOVETAIL_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

## Usage

### 1. Create a Research Plan

```
"Create a research plan to understand how project managers use collaboration tools.
We want to conduct 10-15 user interviews over 2 weeks."
```

Output:
- Research objectives and questions
- Methodology rationale
- Participant recruitment criteria
- Screener questions
- Timeline and resources
- Analysis approach
- Deliverables

### 2. Generate Discussion Guide

```
"Create a discussion guide for interviewing project managers about their collaboration tool usage.
Focus on pain points with current tools and workflow integration."
```

Output:
- Structured interview script
- Warm-up questions
- Core topic areas with probes
- Concept testing section (if applicable)
- Wrap-up questions
- Timing guidance (45-60 minutes)

### 3. Analyze Dovetail Insights

```
"Analyze insights from Dovetail project 'PM-Interviews' and identify key themes
around tool fragmentation and workflow pain points."
```

The plugin will:
1. Use dovetail-mcp to fetch insights
2. Identify patterns and themes
3. Extract user quotes
4. Synthesize findings
5. Provide actionable recommendations

### 4. Inform Persona Creation

```
"Based on the research insights from Dovetail, create personas for our project management tool."
```

The plugin will:
1. Load research data from Dovetail
2. Extract behavioral patterns
3. Feed insights to persona plugin
4. Ensure personas are research-backed

## Features

### Research Planning

Creates comprehensive plans including:
- Clear research objectives
- Appropriate methodology selection
- Participant recruitment strategy
- Interview/survey questions
- Timeline and resources
- Ethical considerations

### Discussion Guide Generation

Generates professional guides with:
- Introduction and consent script
- Warm-up questions to build rapport
- Open-ended questions for key topics
- Probing questions to go deeper
- Concept testing sections
- Appropriate timing (typically 45-60 minutes)

### Dovetail Integration

Leverages your existing dovetail-mcp:
- List available research projects
- Fetch insights by project
- Search highlights by tags
- Retrieve user quotes
- Export research data

### Insight Synthesis

Analyzes research data to:
- Identify patterns and themes
- Quantify findings (X/Y participants mentioned...)
- Extract compelling quotes
- Assess impact and severity
- Generate actionable recommendations

## Research Methods Supported

| Method | When to Use | Output |
|--------|-------------|--------|
| **User Interviews** | Understand motivations, behaviors | Deep qualitative insights |
| **Surveys** | Quantify attitudes, validate hypotheses | Statistical data |
| **Usability Testing** | Evaluate ease of use | Usability issues list |
| **Field Studies** | Understand context of use | Contextual insights |
| **Focus Groups** | Explore ideas, diverse perspectives | Group dynamics insights |
| **Diary Studies** | Track behavior over time | Longitudinal data |

The plugin helps plan any of these methods and analyze the results.

## Output Formats

### Research Plan
```markdown
# Research Plan: [Project Name]

## Background
- Project context
- Research stage
- Team and timeline

## Research Objectives
1. Primary objective
2. Secondary objectives

## Research Questions
- Specific questions to answer

## Methodology
- Method selection and rationale
- Sample size and duration
- Tools and approach

## Participant Criteria
- Screener questions
- Target participant profiles
- Recruitment approach

## Analysis Plan
- Tagging strategy
- Synthesis approach
- Validation method

## Deliverables
- Reports and presentations
- Timeline
```

### Discussion Guide
```markdown
# Discussion Guide: [Study Name]

## Introduction (5 mins)
- Welcome and rapport building
- Explain purpose
- Get consent

## Warm-up (5 mins)
- Background questions
- Context setting

## Topic 1: [Area] (15 mins)
- Main questions
- Probing questions
- Examples to explore

## Topic 2: [Area] (10 mins)
...

## Wrap-up (5 mins)
- Final thoughts
- Thank you
```

### Insight Summary
```markdown
## Insight: [Title]

**Finding**: What we observed
- Mentioned by X/Y participants
- Frequency and severity

**Evidence**:
- User quotes
- Supporting data

**Impact**:
- User impact
- Business impact

**Recommendation**:
- Specific action to address
```

## Best Practices

### Research Planning

✓ Start with clear objectives
✓ Choose appropriate methodology
✓ Define inclusion/exclusion criteria
✓ Plan for diversity in recruitment
✓ Consider ethical implications
✓ Budget adequate time for analysis

### Conducting Interviews

✓ Build rapport before diving in
✓ Ask open-ended questions
✓ Use "why" and "tell me more" probes
✓ Leave silence for thinking
✓ Be flexible, follow interesting threads
✓ Take notes on non-verbal cues

✗ Don't lead the witness
✗ Don't ask multiple questions at once
✗ Don't defend your product
✗ Don't rush through the script

### Analyzing Data

✓ Tag as you go in Dovetail
✓ Look for patterns across participants
✓ Quantify when possible (X/Y mentioned...)
✓ Use direct quotes for evidence
✓ Consider intensity and frequency
✓ Validate findings with team

## Integration with Workflow

### Informs Personas

Research insights feed directly into persona creation:
```
User Research → Real behaviors and pain points → Personas
```

### Validates Journey Maps

Use research to identify:
- Actual user paths (not assumed)
- Real emotional pain points
- Unexpected friction points
- Opportunities for delight

### Grounds UX Design

Research findings drive:
- Feature prioritization
- Flow optimization
- Content strategy
- Interaction patterns

## Example Workflow

### Discovery Research for New Feature

```
# Step 1: Create research plan
"Create a research plan to understand how users currently handle [task].
Target: 12-15 interviews with [user segment]."

# Step 2: Generate discussion guide
"Create a discussion guide for the interviews focusing on current workflow,
pain points, and unmet needs."

# Step 3: Conduct interviews
[Researcher conducts interviews, records in Dovetail]

# Step 4: Analyze insights
"Analyze insights from Dovetail project '[project-name]'.
Identify key themes around [focus area]."

# Step 5: Create personas
"Based on the research insights, create 3-4 personas for [product]."

# Step 6: Map journeys
"Create user journey maps showing how [persona] accomplishes [goal],
including pain points identified in research."
```

## Dovetail Integration Details

The plugin uses your dovetail-mcp server to:

### Access Research Data
- List all projects
- Get project details
- Fetch insights and highlights
- Search by tags
- Retrieve transcripts

### Query Example
```
"Show me all insights tagged 'pain-point' from the PM-Interviews project"
→ Uses dovetail-mcp to fetch tagged insights
→ Synthesizes into actionable findings
```

### Common Operations
- `list_projects` - See available research
- `get_insights` - Fetch specific insights
- `search_by_tag` - Find themed content
- `get_quotes` - Extract user quotes

## Research Ethics

The plugin emphasizes ethical research:

### Informed Consent
- Explain study purpose clearly
- Describe data usage
- Get explicit consent for recording
- Allow withdrawal at any time

### Privacy Protection
- Anonymize participant data
- Secure storage of recordings
- Don't share PII with stakeholders
- Follow GDPR/data protection laws

### Respectful Research
- Inclusive recruitment
- Accommodate disabilities
- Respect time commitments
- Fair compensation
- Genuine gratitude

## Troubleshooting

### Dovetail Not Connecting

1. Verify dovetail-mcp is installed:
   ```bash
   ls /Users/jonnywillis/Sites/mcp/dovetail-mcp/
   ```

2. Check Claude Desktop config includes dovetail
3. Verify DOVETAIL_API_KEY is set
4. Restart Claude Desktop

### Research Plan Too Generic

- Provide more context about the project
- Specify the research stage (discovery/validation/evaluative)
- Mention constraints (timeline, budget, access to users)
- Request specific methodology

### Discussion Guide Too Long

- Specify desired duration (e.g., "45-minute interview")
- Focus on 2-3 main topics
- Request "concise" or "focused" guide

## Related Plugins

- **Persona**: Use research insights to create data-backed personas
- **User Journey Map**: Validate journey maps with research findings
- **UX-Design**: Ground design decisions in user needs

## Example Outputs

See the skill file (`user-research.md`) for detailed examples of:
- Research plan template
- Discussion guide template
- Insight analysis format
- Research method selection guide

## Support

For issues:
1. Check dovetail-mcp is configured correctly
2. Verify DOVETAIL_API_KEY is valid
3. Ensure Claude Desktop is restarted after config changes
4. Contact Jonny Willis for plugin-specific issues

## References

- [Dovetail Documentation](https://dovetailapp.com/help/)
- Research ethics guidelines (built into plugin prompts)
- User interview best practices (included in discussion guides)
