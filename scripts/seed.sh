#!/bin/bash

# Seed the database with initial data
npx sequelize-cli db:seed:all

echo "Database seeding complete!"