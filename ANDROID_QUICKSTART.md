# Android Build Quick Start

## Prerequisites
1. **Install Java JDK 17+**: Download from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [Adoptium](https://adoptium.net/)
2. **Set JAVA_HOME environment variable** to your JDK installation path
3. **Install Android Studio**: Download from [developer.android.com/studio](https://developer.android.com/studio)
4. **Accept Android SDK licenses**: Open Android Studio, go to SDK Manager, and accept licenses

## Initial Setup

### 1. Generate Release Keystore (One-time)
```cmd
generate-keystore.bat
```

**IMPORTANT**: 
- Store the keystore file securely
- Remember your passwords
- Never commit to version control

### 2. Configure Signing
Edit `android/gradle.properties` and replace:
```properties
releaseStorePassword=YOUR_PASSWORD_HERE
releaseKeyPassword=YOUR_PASSWORD_HERE
```

With your actual keystore passwords.

## Building the App

### Development Build (APK for testing)
```bash
npm run android:build
```

This builds the web assets and syncs them to the Android project.

### Open in Android Studio
```bash
npm run android:open
```

Then in Android Studio:
- Build > Build Bundle(s) / APK(s) > Build APK(s)
- Or Run on connected device/emulator

### Release Build (AAB for Play Store)
```bash
npm run android:release
```

Output: `android/app/build/outputs/bundle/release/app-release.aab`

## Common Commands

```bash
# Sync web assets to Android (after code changes)
npm run android:sync

# Open Android Studio
npm run android:open

# Run on connected device
npm run android:run

# Build release AAB
npm run android:release
```

## Troubleshooting

### Java not found
```
ERROR: JAVA_HOME is not set
```
**Solution**: Install Java JDK and set JAVA_HOME environment variable

### Gradle sync fails
```bash
cd android
./gradlew clean
cd ..
npm run android:sync
```

### Build fails with signing errors
- Verify keystore file exists in project root
- Check passwords in `android/gradle.properties`
- Ensure keystore alias matches configuration

## Next Steps

1. **Test the debug build** on a physical device or emulator
2. **Customize app icons** in `android/app/src/main/res/mipmap-*` directories
3. **Update store listing** information for Play Store
4. **Create privacy policy** using the template provided
5. **Follow the full guide** in `ANDROID_PLAYSTORE_GUIDE.md`

## Play Store Submission

When ready to submit to Google Play Store:
1. Follow the complete guide in `ANDROID_PLAYSTORE_GUIDE.md`
2. Ensure all compliance requirements are met
3. Upload the AAB file to Google Play Console
4. Complete store listing and content rating
5. Submit for review

---

For detailed information, see `ANDROID_PLAYSTORE_GUIDE.md`
