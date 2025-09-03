class ProxyRotator {
    constructor() {
        this.proxyList = [
            'https://proxy-node-1.neon-network.com',
            'https://proxy-node-2.neon-network.com',
            'https://proxy-node-3.neon-network.com'
        ];
        this.currentProxyIndex = 0;
        this.rotationCount = 0;
    }

    getNextProxy() {
        const proxy = this.proxyList[this.currentProxyIndex];
        this.currentProxyIndex = (this.currentProxyIndex + 1) % this.proxyList.length;
        this.rotationCount++;
        
        // Rotate proxies every 10 requests or randomly
        if (this.rotationCount >= 10 || Math.random() < 0.2) {
            this.currentProxyIndex = Math.floor(Math.random() * this.proxyList.length);
            this.rotationCount = 0;
        }
        
        return proxy;
    }

    async makeStealthRequest(url, options = {}) {
        const proxy = this.getNextProxy();
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        try {
            const response = await fetch(proxy, {
                ...options,
                signal: controller.signal,
                headers: {
                    ...options.headers,
                    'X-Forwarded-For': this.generateRandomIP(), // Spoof IP
                    'User-Agent': this.getRandomUserAgent() // Spoof User-Agent
                }
            });
            clearTimeout(timeout);
            return response;
        } catch (error) {
            clearTimeout(timeout);
            throw new Error(`Proxy request failed: ${error.message}`);
        }
    }

    generateRandomIP() {
        return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    }

    getRandomUserAgent() {
        const userAgents = [
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
            'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
            'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15'
        ];
        return userAgents[Math.floor(Math.random() * userAgents.length)];
    }
}

module.exports = ProxyRotator;
