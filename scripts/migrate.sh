#!/bin/bash

# Ensure database is running
sudo service postgresql start

# Run database migrations
npx sequelize-cli db:migrate

echo "Database migrations complete!"