/**
 * Core Raffle Logic Engine
 * Isolated for KCISLK 2025 Prom
 */
class RaffleEngine {
    constructor() {
        this.state = {
            pool: [],      // Eligible candidates
            prizes: [],    // Queue of prizes
            winners: [],   // History of winners
            currentDraw: null
        };
    }

    /**
     * Load eligible attendees into the pool.
     * @param {Array<{id, name, email}>} attendees 
     */
    loadPool(attendees) {
        // Validation: Ensure unique IDs
        const unique = new Map();
        attendees.forEach(a => {
            if (a.email && a.id) {
                unique.set(a.id, a);
            }
        });
        
        this.state.pool = Array.from(unique.values());
        console.log(`Loaded ${this.state.pool.length} eligible candidates.`);
        return this.state.pool.length;
    }

    /**
     * Add prizes to the queue.
     * @param {Array<string|{name, image}>} prizes 
     */
    setPrizes(prizes) {
        if (!Array.isArray(prizes)) throw new Error("Prizes must be an array");
        this.state.prizes = prizes;
        console.log(`Queue updated. ${prizes.length} prizes pending.`);
    }

    /**
     * Execute the draw logic.
     * Picks a random winner from the pool, assigns the next prize,
     * and removes the winner from the pool to prevent duplicates.
     */
    draw() {
        if (this.state.pool.length === 0) {
            throw new Error("Pool is empty. Cannot draw.");
        }
        if (this.state.prizes.length === 0) {
            throw new Error("No prizes left in queue.");
        }

        // 1. Select Random Index (The "Logic")
        // Using Math.random() is sufficient for this context.
        const winnerIndex = Math.floor(Math.random() * this.state.pool.length);
        const winner = this.state.pool[winnerIndex];

        // 2. Pop the next prize
        const prize = this.state.prizes.shift();

        // 3. Remove winner from pool
        this.state.pool.splice(winnerIndex, 1);

        // 4. Record result
        const result = {
            winner: winner,
            prize: prize,
            timestamp: new Date()
        };
        
        this.state.winners.push(result);
        this.state.currentDraw = result;

        return result;
    }

    getState() {
        return {
            poolSize: this.state.pool.length,
            prizesLeft: this.state.prizes.length,
            lastWinner: this.state.currentDraw
        };
    }
}

module.exports = RaffleEngine;
