# UX/UI Design Workflow Guide

This document provides detailed guidance on using the UX/UI Design Marketplace plugins in your design workflow.

## Design Workflow Philosophy

Our approach is **flow-first**: understand how users accomplish their goals before organizing information. This leads to more intuitive, user-centered designs.

## Standard Workflow

### Phase 1: Research & Discovery (Optional but Recommended)

**Plugin**: User Research

**When to use**:
- Starting a new product or feature
- Need to validate assumptions
- Have access to users for research
- Want data-driven design decisions

**Activities**:
- Create research plan
- Generate discussion guides
- Analyze Dovetail insights
- Synthesize findings

**Output**: Research insights, user quotes, behavioral patterns

**Saves to workflow-state**: Research findings (optional)

---

### Phase 2: Persona Creation

**Plugin**: Persona

**When to use**: Always (every design needs a target user)

**Activities**:
- Define demographics and psychographics
- Identify goals and pain points
- Document behaviors and patterns
- Create persona cards

**Input from workflow-state**: User research insights (if available)

**Output**: 3-5 personas with one primary persona

**Saves to workflow-state**: Persona data

**Time estimate**: 1-2 hours for 3 personas

---

### Phase 3: User Journey Mapping

**Plugin**: User Journey Map

**When to use**: For task-oriented and goal-driven experiences

**Activities**:
- Map user phases (Discovery → Action → Completion)
- Document emotional states at each phase
- Identify pain points and opportunities
- Create Mermaid.js diagrams

**Input from workflow-state**: Personas

**Output**: Journey maps with emotional arcs, pain points, opportunities

**Saves to workflow-state**: Journey map data

**Time estimate**: 2-3 hours per major journey

---

### Phase 4: UX Design

**Plugin**: UX Design

**When to use**: Always

**Activities**:
- Design user flows (detailed decision paths)
- Create information architecture
- Define interaction patterns
- Specify navigation

**Input from workflow-state**: Journey maps, personas

**Output**: Flow diagrams, IA structure, interaction specs

**Saves to workflow-state**: UX design artifacts

**Time estimate**: 4-8 hours depending on complexity

**Important**: Use **flow-first approach** for most apps. See exceptions below.

---

### Phase 5: UI Design

**Plugin**: UI-Design

**When to use**: Always (final step)

**Activities**:
- Choose aesthetic direction
- Generate production code
- Create component library
- Define style system

**Input from workflow-state**: UX designs, personas

**Output**: Production-ready HTML/CSS/JS code

**Time estimate**: Varies widely (2-20+ hours)

---

## Workflow Variations

### Variation 1: Catalogue Apps (IA-First)

**Examples**: Documentation sites (gov.uk), knowledge bases, reference materials

**Workflow**:
```
Persona → UX Design (IA-first) → UI Design
```

**Why different**: Users are browsing and discovering, not completing specific tasks. Information architecture is more important than task flows.

**When to use**:
- Primary user goal is "find information" not "complete task"
- Content is the product
- Navigation and search are critical features

### Variation 2: With User Research

**Workflow**:
```
User Research → Personas → Journey Maps → UX Design → UI Design
```

**When to use**:
- New product or major feature
- Redesigning existing product
- Have access to users
- Budget allows for research

### Variation 3: Quick Iteration

**Workflow**:
```
Persona → UX Design → UI Design
```

**When to use**:
- Small features or modifications
- Time-constrained
- Already have journey maps for similar flows
- Iterating on existing designs

## Using Workflow State

### Saving Data

Each plugin can save data to workflow-state for use by downstream plugins:

```
# Persona plugin auto-saves to workflow-state
"Create a persona..." → Saves persona data

# Journey Map plugin loads personas and saves its output
"Create journey map..." → Loads persona → Saves journey map

# UX Design plugin loads journey maps
"Design the flows..." → Loads journey map → Saves UX design

# UI Design plugin loads everything
"Generate UI..." → Loads UX design + persona + journey
```

### Retrieving Data

Skills automatically load relevant context from workflow-state, but you can also explicitly request it:

```
"Show me the workflow context for project-X"
→ Uses get_workflow_context tool

"Show me just the personas for project-X"
→ Uses get_workflow_context with step filter
```

### Managing Projects

Each workflow is associated with a project ID. You can:

```
# Reset a project's workflow
"Reset the workflow state for project-X"
→ Clears all saved data for that project

# View all data
"Get all workflow data for project-X"
→ Returns personas, journey maps, UX designs, etc.
```

## Best Practices

### Do:

✓ **Start with research** when possible - validates assumptions
✓ **Create 3-5 personas** - covers main user segments without overwhelming
✓ **Identify a primary persona** - guides prioritization decisions
✓ **Map complete journeys** - include discovery, action, and aftermath
✓ **Document pain points** - these drive design improvements
✓ **Design flows before IA** - unless it's a catalogue app
✓ **Load context from previous steps** - ensures consistency
✓ **Test designs with users** - validate before implementing

### Don't:

✗ **Skip personas** - even quick projects need a target user
✗ **Create too many personas** - 10+ personas are unmanageable
✗ **Use demographic-driven personas** - focus on goals and behaviors
✗ **Jump straight to UI** - UX work prevents costly rework
✗ **Ignore edge cases** - error states matter
✗ **Design in a vacuum** - use workflow-state to maintain context
✗ **Over-engineer simple features** - match effort to impact

## Example: E-commerce Checkout Flow

### Step 1: Persona (if not already created)

```
"Create a persona for someone shopping for running shoes online.
Consider: busy professionals, value convenience, comparison shoppers."
```

Output: "Sarah Chen, 34, busy PM, shops on mobile during commute"

### Step 2: Journey Map

```
"Create a user journey map for Sarah completing a shoe purchase,
from initial search through receiving the product."
```

Output: Mermaid.js journey diagram showing:
- Discovery (Google search, ad click) - Neutral/Curious
- Research (browse, read reviews) - Engaged
- Purchase (checkout, payment) - Frustrated (pain point!)
- Post-purchase (confirmation, tracking, delivery) - Delighted

Key insight: Payment step shows frustration (emotional state: 2/5)

### Step 3: UX Design

```
"Design the checkout flow for shoe purchase, optimizing for Sarah's needs.
Address the payment frustration pain point identified in the journey map."
```

Output: Simplified 3-step checkout:
1. Cart review (with promo code field up front)
2. Shipping + Payment (combined, not separate)
3. Confirmation

Includes guest checkout option, saved payment methods, mobile-optimized

### Step 4: UI Design

```
"Generate the UI for the simplified checkout flow.
Make it mobile-first for Sarah who shops on her commute.
Use a clean, trustworthy aesthetic for an e-commerce brand."
```

Output: Production-ready React components:
- Mobile-optimized layout
- Large touch targets
- Clear progress indicator
- One-click payment options (Apple Pay, Google Pay)
- Distinctive but trustworthy color palette

## Common Questions

### Q: Do I always need to follow all 5 phases?

A: No. For small features or iterations, you might skip journey mapping or use existing personas. The key is understanding your users and their paths - how you get there can vary.

### Q: What if I don't have access to users for research?

A: Use the Persona plugin to create assumption-based personas, then validate them later. Document what's assumed vs. known. User Research plugin can still help create research plans for future validation.

### Q: When should I use flow-first vs. IA-first?

A: Flow-first (default): Users have specific goals (book, buy, create, schedule)
IA-first (exception): Users are browsing/discovering (docs, reference, catalogue)

### Q: Can I use these plugins without workflow-state MCP?

A: Yes, but you'll need to manually copy context between plugins. Workflow-state automates this and reduces errors.

### Q: How do I know which persona to prioritize?

A: The primary persona represents your largest or most important user segment. Design for them first, then verify other personas' needs are met.

### Q: What if user journey reveals too many pain points to fix?

A: Prioritize by:
1. Impact on conversion/completion
2. Frequency of occurrence
3. Effort to fix (quick wins first)

## Getting Help

- Check plugin README files for specific guidance
- Review skill markdown files for detailed prompting
- See main README.md for installation and troubleshooting

## Feedback

This is a living document. As you use these workflows, note what works and what doesn't. Adjust to fit your needs while maintaining the core principle: understand users before designing solutions.
