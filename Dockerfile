# Use the official Node.js image as the base image
FROM node:14-alpine as build

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the remaining source code to the working directory
COPY . .

# Build the React app for production
RUN npm run build

# Use Nginx as the production server
FROM nginx:alpine

# Remove the default nginx configuration file
RUN rm -rf /etc/nginx/conf.d/default.conf

# Copy custom NGINX configuration for handling client-side routing
COPY nginx.conf /etc/nginx/conf.d/

# Copy the build output from the build stage to the NGINX HTML directory
COPY --from=build /usr/src/app/build /usr/share/nginx/html

# Expose port 80 to the outside world
EXPOSE 80

# Start NGINX server
CMD ["nginx", "-g", "daemon off;"]
