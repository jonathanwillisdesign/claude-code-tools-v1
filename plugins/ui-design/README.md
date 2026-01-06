# UI-Design Plugin

Generate production-ready, distinctive UI components and interfaces that avoid generic AI aesthetics.

## Overview

The UI-Design plugin helps you create bold, production-ready user interfaces with:
- Distinctive aesthetic choices tailored to product context
- Modern, semantic HTML and CSS
- Thoughtful typography and color palettes
- Smooth animations and micro-interactions
- Accessibility-first approach (WCAG AA minimum)

## Installation

### Via install-all.sh
```bash
cd /path/to/claude-code-tools-v1
./scripts/install-all.sh
```

### Via install-plugin.sh
```bash
./scripts/install-plugin.sh ui-design
```

### Manual
```bash
cp plugins/ui-design/skills/ui-design.md ~/.claude/agents/
```

## Usage

### Basic Usage

```
"Create a dashboard for a music streaming app"
```

The plugin will:
1. Understand the context (music app = vibrant, album-driven aesthetic)
2. Choose a bold visual direction
3. Generate production-ready code with HTML, CSS, and interactions
4. Include accessibility features

### With Workflow Context

```
"Generate the UI for the project creation flow using the UX design from workflow-state"
```

The plugin will:
1. Load UX design artifacts from workflow-state
2. Reference personas for user preferences
3. Generate UI that matches the designed flows
4. Apply context-appropriate aesthetics

### Requesting Specific Styles

```
"Create a settings panel with:
- Dark mode support
- Sharp, authoritative aesthetic for enterprise SaaS
- Data-dense layout
- Keyboard-navigable"
```

## Features

### Distinctive Aesthetics

Avoids generic patterns by making bold choices:
- **Music apps**: Vibrant colors, album art-driven, fluid animations
- **Enterprise SaaS**: Sharp, data-dense, authoritative
- **Consumer products**: Approachable, colorful, friendly
- **Developer tools**: Precise, functional, monospace fonts

### Modern CSS

Uses latest CSS features:
- CSS Grid for layouts
- Flexbox for components
- Custom Properties for theming
- Modern selectors and pseudo-classes
- Container queries where appropriate

### Typography

- Distinctive typeface selection (not just system fonts)
- Clear hierarchy using weight, size, spacing
- Font pairing (display + body)
- Readable but interesting

### Color

- Bold, considered palettes beyond safe blues and grays
- Color psychology matched to product
- WCAG AA contrast minimum (4.5:1)
- Systematic application (primary, secondary, accent, semantic)

### Motion & Interaction

- Meaningful animations that guide attention
- Appropriate timing (fast but visible)
- Hover states, focus indicators, loading states
- Progressive enhancement (works without JS)

### Accessibility

- Semantic HTML (nav, main, article, etc.)
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader tested approaches
- Responsive text sizing (rem/em)

## Output Format

The plugin provides:

1. **HTML Structure** - Semantic, accessible markup
2. **CSS Styles** - Modern, responsive, with custom properties
3. **JavaScript** (if needed) - Progressive enhancement
4. **Usage Notes** - Integration instructions, dependencies
5. **Accessibility Notes** - WCAG compliance, keyboard nav, screen reader support

## Examples

### Example 1: Music App Dashboard

Input:
```
"Create a dashboard for a music streaming app showing recently played albums"
```

Output includes:
- Vibrant pink/purple gradient background
- Album grid with hover animations
- Bold display font for headings
- Smooth card transitions
- Dark theme by default

### Example 2: Enterprise Dashboard

Input:
```
"Create a security dashboard for an AI startup showing threat metrics"
```

Output includes:
- Sharp, data-dense layout
- Cyan/navy color scheme
- Monospace font for metrics
- Angular clip-path design
- Real-time data visualization

### Example 3: Settings Panel

Input:
```
"Create a settings panel with dark mode toggle"
```

Output includes:
- Clean, organized sections
- Toggle component with smooth animation
- CSS custom properties for theming
- Keyboard accessible
- Focus indicators

## Best Practices

### Do:

✓ Start with understanding the product context
✓ Make bold aesthetic choices
✓ Use modern CSS features
✓ Ensure WCAG AA accessibility minimum
✓ Test keyboard navigation
✓ Include dark mode support where appropriate
✓ Optimize for performance

### Don't:

✗ Default to rounded corners and soft shadows
✗ Use only system fonts
✗ Skip accessibility features
✗ Copy generic templates
✗ Forget mobile responsiveness
✗ Neglect animation timing
✗ Ignore loading and error states

## Framework Support

The plugin can generate code for:
- **Vanilla HTML/CSS/JS** - Maximum compatibility
- **React** - Component-based, JSX + CSS Modules
- **Vue** - Single File Components
- **Svelte** - Reactive components
- **Tailwind CSS** - Utility-first approach

Specify your preference in the prompt:
```
"Create a dashboard in React with Tailwind CSS"
```

## Integration with Workflow

### Loading UX Context

```
The plugin automatically loads UX design artifacts from workflow-state:
- User flows to understand interaction paths
- Information architecture for navigation
- Interaction specs for behavior details
```

### Loading Persona Context

```
The plugin references personas to inform:
- Device preferences (mobile vs desktop priority)
- Technical proficiency (power user vs casual)
- Aesthetic preferences (professional vs playful)
```

## Troubleshooting

### Generic Output

If output feels generic:
- Specify the product domain more clearly
- Mention the mood/emotion you want to convey
- Reference similar products for aesthetic direction
- Request specific colors or fonts

### Accessibility Issues

If accessibility seems lacking:
- Explicitly request "WCAG AA compliance"
- Ask for "keyboard navigation"
- Request "screen reader support"
- Mention specific needs (e.g., "high contrast mode")

### Too Complex

If code is over-engineered:
- Specify "simple" or "minimal"
- Mention constraints ("no build tools", "vanilla JS only")
- Request specific features only

## Dependencies

None - this plugin is standalone.

## Related Plugins

- **UX-Design**: Create flows and IA before generating UI
- **Persona**: Understand users before designing
- **User Journey Map**: Visualize experience before implementation

## Reference

Based on Anthropic's [frontend-design plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) principles.

See also: [Frontend Aesthetics Cookbook](https://github.com/anthropics/claude-cookbooks/blob/main/coding/prompting_for_frontend_aesthetics.ipynb)

## Support

For issues or questions, contact Jonny Willis.
