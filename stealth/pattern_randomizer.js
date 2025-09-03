class PatternRandomizer {
    constructor() {
        this.tradeSizes = [];
        this.tradeTimings = [];
    }

    // Randomize trade amount within +/- 2% to avoid pattern recognition
    randomizeTradeSize(baseAmount) {
        const fluctuation = 0.02; // 2%
        const randomFactor = 1 + (Math.random() * 2 * fluctuation - fluctuation);
        const randomizedAmount = baseAmount * randomFactor;
        // Round to odd decimal places to appear human
        return Math.round(randomizedAmount * 100) / 100;
    }

    // Randomize delay between trades (e.g., between 1ms and 5 seconds)
    getRandomDelay() {
        const minDelay = 1; // 1 millisecond
        const maxDelay = 5000; // 5 seconds
        return Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    }

    // Randomize DEX routing path
    randomizeRouting(paths) {
        if (paths.length === 0) return [];
        const randomIndex = Math.floor(Math.random() * paths.length);
        return paths[randomIndex];
    }

    // Add noise to trading patterns
    addBehavioralNoise(tradeStrategy) {
        const noisedStrategy = { ...tradeStrategy };
        noisedStrategy.amount = this.randomizeTradeSize(tradeStrategy.amount);
        noisedStrategy.delay = this.getRandomDelay();
        noisedStrategy.path = this.randomizeRouting(tradeStrategy.possiblePaths || [tradeStrategy.path]);
        return noisedStrategy;
    }
}

module.exports = PatternRandomizer;
