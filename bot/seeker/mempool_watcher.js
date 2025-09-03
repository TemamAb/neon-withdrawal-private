const { Web3 } = require('web3');
const { ALCHEMY_MAINNET_URL } = process.env;
const web3 = new Web3(ALCHEMY_MAINNET_URL);

class MempoolWatcher {
    constructor() {
        this.subscription = null;
    }

    async startWatching() {
        try {
            this.subscription = await web3.eth.subscribe('pendingTransactions');
            console.log("í´ [The Eye] Watching Mempool...");

            this.subscription.on('data', async (txHash) => {
                try {
                    const tx = await web3.eth.getTransaction(txHash);
                    if (tx && tx.to) {
                        // Analyze transaction for potential arbitrage triggers
                        this.analyzeTransaction(tx);
                    }
                } catch (error) {
                    console.error("Error fetching tx:", error);
                }
            });

        } catch (error) {
            console.error("Mempool subscription error:", error);
        }
    }

    analyzeTransaction(tx) {
        // Placeholder: Logic to analyze transaction for potential arbitrage opportunities
        // This would decode input data, check for large swaps on specific DEXs, etc.
        console.log(`í³Š Analyzing TX: ${tx.hash}`);
        // Forward interesting transactions to The Captain
        // process.send({ type: 'new_tx', data: tx });
    }

    stopWatching() {
        if (this.subscription) {
            this.subscription.unsubscribe();
            console.log("Mempool watching stopped.");
        }
    }
}

module.exports = MempoolWatcher;
