# Use a lighter base image
FROM node:14-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to WORKDIR
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the application files
COPY . .

# Build the Next.js application
RUN npm run build

# Expose the port (if necessary)
EXPOSE 3000

# Command to run the application
CMD ["npm","run","start"]