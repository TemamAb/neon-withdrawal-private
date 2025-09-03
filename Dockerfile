# Use Node 22 (Hardhat requires >=22.10.0)
FROM node:22.10.0

# Set working directory
WORKDIR /app

# Install dependencies first (better caching)
COPY package*.json ./
RUN npm install

# Copy the rest of the project
COPY . .

# Rebuild in case native deps are needed
RUN npm rebuild

# Default command (optional)
CMD [ "npx", "hardhat", "--version" ]
