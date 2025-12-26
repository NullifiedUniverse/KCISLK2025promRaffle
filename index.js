const RaffleEngine = require('./src/RaffleEngine');

// Example Usage / Test Script
const engine = new RaffleEngine();

// 1. Mock Data Loading
const mockAttendees = [
    { id: '101', name: 'Alice', email: 'alice@student.kcis' },
    { id: '102', name: 'Bob', email: 'bob@student.kcis' },
    { id: '103', name: 'Charlie', email: 'charlie@student.kcis' },
    { id: '104', name: 'Diana', email: 'diana@student.kcis' },
    { id: '105', name: 'Evan', email: 'evan@student.kcis' }
];

console.log("--- Initializing Raffle ---");
engine.loadPool(mockAttendees);

engine.setPrizes([
    { name: "Starbucks Gift Card", value: 500 },
    { name: "Cinema Tickets", value: 800 },
    { name: "Grand Prize: iPad", value: 15000 }
]);

// 2. Draw Loop
try {
    console.log("\n--- Drawing 1st Winner ---");
    const draw1 = engine.draw();
    console.log(`🎉 Winner: ${draw1.winner.name} won ${draw1.prize.name}`);
    console.log(`Remaining Pool: ${engine.getState().poolSize}`);

    console.log("\n--- Drawing 2nd Winner ---");
    const draw2 = engine.draw();
    console.log(`🎉 Winner: ${draw2.winner.name} won ${draw2.prize.name}`);
    console.log(`Remaining Pool: ${engine.getState().poolSize}`);

} catch (e) {
    console.error("Error:", e.message);
}
