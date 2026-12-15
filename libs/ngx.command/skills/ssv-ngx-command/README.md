# ssv-ngx-command Skill

Angular command pattern implementation skill for `@ssv/ngx.command` library.

## About

This skill provides best practices and patterns for implementing the command pattern in Angular applications using the `@ssv/ngx.command` library. It covers:

- Command creation with factory functions
- Directive usage for automatic control management
- Parameter handling (array wrapping)
- Collection patterns with isolated execution state
- Form integration
- Advanced patterns (CommandRef, per-item validation, CommandInput type)

## Installation

The skill ships inside the `@ssv/ngx.command` npm package (`skills/ssv-ngx-command/`) and is authored in
`libs/ngx.command/skills/ssv-ngx-command/` of the `ssv.ngx` repository (linked into `.agents/skills/` for
agents working in this repo).

To link it into your agents on every install, add a `prepare` script to your project:

```json
{ "scripts": { "prepare": "skills sync -y" }, "devDependencies": { "skills": "^1.11.0" } }
```

Or once, from Git: `npx skills add sketch7/ssv.ngx --skill ssv-ngx-command`.

## Structure

```
ssv-ngx-command/
├── SKILL.md                           # Core patterns (<200 lines)
├── README.md                          # This file
└── references/
    └── advanced-patterns.md           # CommandRef, per-item validation
```

## When to Use

This skill triggers on:
- Button state management during async operations
- Action execution with loading indicators
- Form submission handling
- Disabling controls during execution
- Command pattern implementation
- Collection operations (loops with actions)

## Key Concepts

### Factory Functions
Always use `command()` factory - never construct a `Command` (it is a type). Requires injection context.

### Array Parameter Wrapping
**Critical**: Single array arguments must be double-wrapped: `[[items]]`

### Isolated Execution State
Use command creator syntax in loops for per-item `isExecuting` tracking.

### Signal-Based
State is signals: `isExecuting()`, `canExecute()`, `disabledReasons()` (always call them). Observable `canExecute` still supported.

## Quick Examples

### Basic Command
```typescript
readonly saveCmd = command(() => this.save$(), this.isValid);
```

### Directive
```html
<button [ssvCommand]="saveCmd">Save</button>
```

### Collection
```html
@for (item of items; track item.id) {
  <button [ssvCommand]="{host: this, execute: delete$, params: [item]}">
    Delete
  </button>
}
```

## Progressive Disclosure

The skill follows progressive disclosure:
1. **SKILL.md** - Essential patterns for 90% of use cases
2. **references/** - Advanced patterns loaded as needed

## Reference

- **Library**: [@ssv/ngx.command](https://github.com/sketch7/ssv.ngx/tree/main/libs/ngx.command)
- **Examples**: [test-app](https://github.com/sketch7/ssv.ngx/tree/main/apps/test-app/src/app/command)
- **Tests**: [command.spec.ts](https://github.com/sketch7/ssv.ngx/blob/main/libs/ngx.command/src/command.spec.ts)

## Contributing

When updating this skill:
1. Keep SKILL.md under 200 lines
2. Move complex patterns to references/
3. Test examples with actual library code
4. Follow Angular 21+ conventions
5. Include anti-patterns section
