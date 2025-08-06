#!/bin/bash

# Update and install necessary packages
sudo apt-get update && sudo apt-get install -y curl git

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Clone the repository
if [ ! -d "enterprise-app" ]; then
    git clone https://github.com/your-organization/enterprise-app.git
fi

cd enterprise-app

# Install project dependencies
npm install

# Setup environment variables
cp .env.example .env

# Run initial migrations and seed the database
./scripts/migrate.sh
./scripts/seed.sh

echo "Setup complete!"