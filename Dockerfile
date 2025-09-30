# Use the official Nginx image from Docker Hub
FROM nginx:alpine

# Copy the static content from the 'public' directory to the Nginx html directory
COPY . /usr/share/nginx/html

# Expose port 80 to the outside world
EXPOSE 80