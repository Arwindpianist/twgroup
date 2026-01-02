#!/bin/bash

# Create directories
mkdir -p public/images/original/logos
mkdir -p public/images/original/hero
mkdir -p public/images/original/services
mkdir -p public/images/original/icons

# Base URL
BASE_URL="https://twlogistics.com.my/wp-content/uploads/2024/09"

# Download logos
echo "Downloading logos..."
curl -L "${BASE_URL}/Asset-1transworld_goc_logo-1024x240.png" -o "public/images/original/logos/logo-main.png"
curl -L "${BASE_URL}/Asset-2transworld_goc_logo-1024x240.png" -o "public/images/original/logos/logo-alt.png"

# Download hero images
echo "Downloading hero images..."
curl -L "${BASE_URL}/1-1.jpg" -o "public/images/original/hero/hero-1.jpg"
curl -L "${BASE_URL}/2-1.jpg" -o "public/images/original/hero/hero-2.jpg"
curl -L "${BASE_URL}/Rectangle-4761-1.jpg" -o "public/images/original/hero/hero-3.jpg"
curl -L "${BASE_URL}/Rectangle-4768.jpg" -o "public/images/original/hero/hero-4.jpg"

# Download service icons
echo "Downloading service icons..."
curl -L "${BASE_URL}/warehouse-1.png" -o "public/images/original/services/warehouse.png"
curl -L "${BASE_URL}/custom-clearance-1.png" -o "public/images/original/services/customs-clearance.png"
curl -L "${BASE_URL}/team.png" -o "public/images/original/icons/team.png"
curl -L "${BASE_URL}/boxes.png" -o "public/images/original/icons/boxes.png"
curl -L "${BASE_URL}/container.png" -o "public/images/original/icons/container.png"
curl -L "${BASE_URL}/execution.png" -o "public/images/original/icons/execution.png"

echo "Download complete!"

