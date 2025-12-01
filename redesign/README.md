# Redesign Files

Organize section-by-section redesign work here.

## Structure

```
redesign/
├── sections/          # Section-specific planning
│   ├── hero.md
│   ├── navigation.md
│   ├── footer.md
│   └── ...
├── assets/            # Images, logos, mockups
│   ├── logos/
│   ├── photos/
│   └── mockups/
└── reference/         # Inspiration, screenshots, style guides
```

## Section Files

Each section file should include:

- Current state (screenshot or description)
- Design goals
- Content requirements
- Style classes needed (tne-\*)
- Notes/questions

## Workflow

1. Plan section in `sections/[name].md`
2. Add any assets to `assets/`
3. Use webflow-developer agent to implement
4. Verify in Webflow Designer
5. Mark complete in PROJECT_STATUS.md
