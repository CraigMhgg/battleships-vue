# Battleships - Vue.js Implementation

A single-player Battleships game built with Vue 3, featuring an intelligent AI opponent, interactive ship placement and clean UI design.

## Demo

Navigate to `vue3/` directory and run:
```bash
npm install
npm run dev
```

## How to Play

### 1. Ship Placement Phase
- Drag ships from the palette onto your grid
- Right-click or use toggle to rotate (horizontal ↔ vertical)
- Click a placed ship to remove/reposition
- All ships must be placed before starting

### 2. Battle Phase
Attack the enemy fleet in two ways:
- **Click** any cell on the enemy grid to automatically enter the coordinates to the input
- **Type** coordinates (e.g. A5, J10) in the input box and press Fire

Feedback:
- **Miss** → gray cell
- **Hit** → orange cell
- **Sunk** → darker red + message

The computer fires back automatically after your turn.
First to sink all enemy ships wins!

### Key Interactions
- **Menu Button**: Returns you to the main menu
- **Instructions**: View full game rules from the menu
- **Toast Notifications**: Important events (hits, sunk ships) appear as popups
- **Reset**: Start a new game with fresh ship placements

## Project Structure

```
vue3/
├── src/
│   ├── components/
│   │   ├── Gameplay/          # Game screens (placement, battle, game over)
│   │   ├── Grid/              # Grid board and tile components
│   │   ├── Menu/              # Main menu and instructions
│   │   └── GameControls.vue   # Coordinate input system
│   ├── composables/           # Game logic (state, AI, placement, firing)
│   ├── config/                # Game constants (ships, grid size)
│   └── App.vue
└── package.json
```

## Architecture Highlights

### Separation of Concerns
- **State Management**: `useBattleshipsState` - Central game state using Vue refs
- **Game Logic**: `useBattleshipsLogic` - Hit detection, scoring, win conditions
- **AI Logic**: `useBattleshipsAI` - Computer targeting with hunt mode
- **Placement**: `usePlacement` - Ship positioning and validation
- **Components**: Pure presentation layer, delegates logic to composables

### Future-Ready Design
- Want more ships? Update `SHIP_TYPES` in `gameConfig.js`
- Want different grid size? Change `ROWS` and `COLUMNS` constants
- Want smarter AI? Enhance `useBattleshipsAI` composable
- All game rules isolated in testable composables

## Testing

Run unit tests:
```bash
cd vue3
npm run test:unit
```

**Coverage**: 8 tests across core functionality
- Ship placement validation
- Hit/miss detection
- State management
- AI targeting logic

## Technologies

- **Vue 3** (Composition API)
- **Vite** (Build tool & dev server)
- **Vitest** (Unit testing)
- **Pinia** (State management library - installed but state handled via composables)
- **ESLint + Prettier** (Code quality)

## Time Spent: 10-12 Hours

### Breakdown:
- **Initial setup** (1 hour): Project scaffolding, dependencies, folder structure
- **Setting up the grid/ships** (1 hour): Grid component, tile rendering, ship data structures
- **Getting the firing and win/lose conditions working** (2-3 hours): Core game loop, hit detection, game over logic
- **Placement logic** (2-3 hours): Drag-and-drop, validation, palette system, rotation
- **Menu support/win and lose tracking** (1-2 hours): Navigation, modals, score persistence
- **General refactoring/readability and reusability** (2-3 hours): Extracting composables, cleaning up code
- **Unit Tests** (1 hour): Core logic test coverage

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm run test:unit

# Lint code
npm run lint

# Format code
npm run format

# Build for production
npm run build

# Preview production build
npm run preview
```