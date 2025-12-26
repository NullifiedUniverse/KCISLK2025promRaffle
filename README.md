# 🎲 KCIS LK 2025 Prom Raffle Logic

This repository contains the isolated **Raffle Engine** used for the KCIS LK 2025 Prom.

It extracts the core "winner selection" and "pool management" logic from the main TicketSystem into a standalone, verifiable module.

## 🧠 Logic Overview

The `RaffleEngine` class manages:
1.  **The Pool**: A list of eligible attendees (loaded from check-in data).
2.  **The Queue**: A FIFO (First-In-First-Out) list of prizes.
3.  **The Draw**:
    *   Verifies pool is not empty.
    *   Selects a random index using `Math.random()`.
    *   Matches the winner with the next prize in queue.
    *   **Crucial:** Removes the winner from the pool to ensure no duplicate wins.

## 🚀 Usage

```javascript
const RaffleEngine = require('./src/RaffleEngine');
const engine = new RaffleEngine();

// Load Data
engine.loadPool([{id: 1, name: 'Student A'}, {id: 2, name: 'Student B'}]);
engine.setPrizes(['Gift Card', 'iPad']);

// Draw
const result = engine.draw();
console.log(result.winner, result.prize);
```

## 📦 Project Structure

*   `src/RaffleEngine.js`: The class containing the logic.
*   `index.js`: A demonstration script.

---
*Programmed by Null for KCISLK Student Council.*
