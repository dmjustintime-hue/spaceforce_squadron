#!/bin/bash

# Keystore Generation Script for Spaceforce Squadron
# This script generates a release keystore for signing the Android app
# IMPORTANT: Keep the generated keystore and passwords secure!

echo "Generating release keystore for Spaceforce Squadron..."

# Check if keytool is available
if ! command -v keytool &> /dev/null; then
    echo "Error: keytool not found. Please install Java JDK."
    exit 1
fi

# Generate keystore
keytool -genkey -v -keystore release.keystore -alias release \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Spaceforce Squadron, OU=Development, O=Spaceforce, L=City, ST=State, C=US" \
  -storepass YOUR_PASSWORD_HERE \
  -keypass YOUR_PASSWORD_HERE

if [ $? -eq 0 ]; then
    echo "✓ Keystore generated successfully!"
    echo "  File: release.keystore"
    echo "  Alias: release"
    echo ""
    echo "IMPORTANT SECURITY NOTES:"
    echo "1. Keep the keystore file secure and backed up"
    echo "2. Never commit the keystore to version control"
    echo "3. Remember your passwords - losing them means you can't update your app"
    echo "4. Update android/gradle.properties with your actual passwords"
    echo ""
    echo "Add release.keystore to .gitignore:"
    echo "  echo 'release.keystore' >> .gitignore"
else
    echo "✗ Failed to generate keystore"
    exit 1
fi
