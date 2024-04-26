# Use Node.js 14 as the base image
FROM node:14 AS build

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the application files
COPY . .

# Build the application
RUN npm run build

# Stage 2: Use a lightweight Node.js image for production
FROM node:14-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy the build output from the previous stage
COPY --from=build /usr/src/app/.next ./.next

# Expose the port
EXPOSE 3000

# Run the application
CMD ["npm", "start"]