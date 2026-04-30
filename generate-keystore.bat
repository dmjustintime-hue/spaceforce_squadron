@echo off
REM Keystore Generation Script for Spaceforce Squadron (Windows)
REM This script generates a release keystore for signing the Android app
REM IMPORTANT: Keep the generated keystore and passwords secure!

echo Generating release keystore for Spaceforce Squadron...

REM Check if keytool is available
where keytool >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: keytool not found. Please install Java JDK and add it to your PATH.
    exit /b 1
)

REM Generate keystore
keytool -genkey -v -keystore release.keystore -alias release ^
  -keyalg RSA -keysize 2048 -validity 10000 ^
  -dname "CN=Spaceforce Squadron, OU=Development, O=Spaceforce, L=City, ST=State, C=US" ^
  -storepass YOUR_PASSWORD_HERE ^
  -keypass YOUR_PASSWORD_HERE

if %errorlevel% equ 0 (
    echo.
    echo ✓ Keystore generated successfully!
    echo   File: release.keystore
    echo   Alias: release
    echo.
    echo IMPORTANT SECURITY NOTES:
    echo 1. Keep the keystore file secure and backed up
    echo 2. Never commit the keystore to version control
    echo 3. Remember your passwords - losing them means you can't update your app
    echo 4. Update android/gradle.properties with your actual passwords
    echo.
    echo Add release.keystore to .gitignore:
    echo   echo release.keystore ^>^> .gitignore
) else (
    echo ✗ Failed to generate keystore
    exit /b 1
)
