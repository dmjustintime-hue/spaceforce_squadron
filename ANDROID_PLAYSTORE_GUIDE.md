# Android Play Store Deployment Guide

## Overview
This guide covers building and deploying the Spaceforce Squadron Android app to the Google Play Store in full compliance with Google's policies.

## Prerequisites

### Required Tools
- **Java JDK** (version 17 or higher)
- **Android Studio** (latest version)
- **Node.js** (version 18 or higher)
- **Google Play Developer Account** ($25 one-time fee)

### Environment Setup
```bash
# Install dependencies
npm install

# Install Capacitor CLI globally
npm install -g @capacitor/cli
```

## Build Configuration

### 1. Generate Release Keystore
**CRITICAL**: This keystore is required for signing your app. Keep it secure!

**Windows:**
```cmd
generate-keystore.bat
```

**Linux/Mac:**
```bash
chmod +x generate-keystore.sh
./generate-keystore.sh
```

**Manual Generation:**
```bash
keytool -genkey -v -keystore release.keystore -alias release \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Spaceforce Squadron, OU=Development, O=Spaceforce, L=City, ST=State, C=US"
```

**SECURITY NOTES:**
- Never commit `release.keystore` to version control
- Keep multiple backups in secure locations
- If you lose this keystore, you cannot update your app
- Store passwords in a secure password manager

### 2. Configure Signing
Update `android/gradle.properties` with your keystore credentials:

```properties
releaseStoreFile=../release.keystore
releaseStorePassword=YOUR_ACTUAL_PASSWORD
releaseKeyAlias=release
releaseKeyPassword=YOUR_ACTUAL_PASSWORD
```

**SECURITY**: Create `android/gradle.properties.local` for sensitive data and add it to `.gitignore`.

## Build Process

### Development Build
```bash
# Build web assets and sync to Android
npm run android:build

# Open in Android Studio
npm run android:open

# Or run directly on connected device
npm run android:run
```

### Release Build
```bash
# Build release APK/AAB
npm run android:release
```

**Output locations:**
- APK: `android/app/build/outputs/apk/release/app-release.apk`
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`

**Note:** Google Play requires AAB (Android App Bundle) format, not APK.

## Play Store Compliance Checklist

### ✅ Technical Requirements
- [x] **Target SDK Level**: API 36 (Android 14) - meets requirement of targeting API 33+
- [x] **Min SDK Level**: API 24 (Android 7.0) - covers 98%+ of active devices
- [x] **64-bit Architecture**: Enabled (arm64-v8a, x86_64)
- [x] **Code Shrinking**: Enabled for release builds
- [x] **Resource Shrinking**: Enabled for release builds
- [x] **Network Security**: HTTPS-only with cleartext traffic disabled
- [x] **Backup Disabled**: `android:allowBackup="false"` for security
- [x] **Screen Orientation**: Landscape-only enforced
- [x] **OpenGL ES**: Version 2.0 required and declared

### ✅ Permission Compliance
- [x] **INTERNET**: Required for game functionality
- [x] **ACCESS_NETWORK_STATE**: Required for network connectivity checks
- [x] No unnecessary permissions requested
- [x] All permissions are justified and documented

### ✅ Content Rating
**Game Content:**
- **Violence**: Sci-fi space combat (mild fantasy violence)
- **Language**: No strong language
- **Sexual Content**: None
- **Gambling**: None
- **Drugs**: None

**Suggested Rating**: E10+ (Everyone 10+) or T (Teen) depending on combat intensity

### ✅ Privacy Policy Requirements
Your app must include a privacy policy that addresses:

1. **Data Collection**
   - What data is collected (if any)
   - How data is used
   - Data retention policies

2. **Permissions**
   - Why INTERNET permission is needed
   - Why ACCESS_NETWORK_STATE is needed

3. **Data Security**
   - How user data is protected
   - Encryption methods used

4. **User Rights**
   - Data access requests
   - Data deletion requests
   - Contact information

**Template Privacy Policy:** See `PRIVACY_POLICY.md` template

### ✅ Target Audience
- **Primary**: Gamers aged 13+
- **Content**: Sci-fi space combat simulation
- **Advertisements**: None (if applicable)

### ✅ App Store Listing Requirements

#### Store Listing Information
1. **App Name**: Spaceforce Squadron
2. **Short Description** (80 chars): Epic space combat simulation game
3. **Full Description** (4000 chars max):
   ```
   Spaceforce Squadron is an immersive 3D space combat simulation game.
   Command your starship in intense battles across the galaxy.
   
   Features:
   - Realistic 3D space combat
   - Multiple ship classes and upgrades
   - Strategic gameplay mechanics
   - Touch and controller support
   
   Download now and join the Spaceforce Squadron!
   ```

4. **Screenshots**: Minimum 2, recommended 8
   - Phone screenshots (required)
   - Tablet screenshots (recommended)
   - Resolution: At least 720px (longest side)

5. **Icon**: 512x512px PNG
6. **Feature Graphic**: 1024x500px (recommended)

#### Categorization
- **Category**: Action or Simulation
- **Tags**: Space, Combat, Simulation, 3D, Sci-Fi

### ✅ App Bundle Size
- **Current Size**: ~50-100MB (depending on assets)
- **Google Play Limit**: 150MB for base AAB
- **If larger**: Use Play Asset Delivery for expansion files

## Testing Before Submission

### 1. Pre-launch Report
Run through Google Play Console's pre-launch report:
- Test on various devices
- Check for crashes
- Verify performance
- Test accessibility

### 2. Internal Testing
1. Upload AAB to Google Play Console
2. Create internal test track
3. Test with at least 5 devices
4. Verify all functionality

### 3. Closed Testing
- Expand to trusted testers
- Gather feedback
- Fix critical issues

### 4. Open Testing (Optional)
- Release to broader audience
- Monitor crash reports
- Gather usage analytics

## Submission Process

### 1. Create App Listing
1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app
3. Fill in all required store listing information
4. Upload screenshots and graphics
5. Set content rating questionnaire

### 2. Upload Release
1. Go to Release > Production (or testing track)
2. Create new release
3. Upload your AAB file
4. Add release notes
5. Review and submit

### 3. Review Process
- **Standard Review**: 1-3 days
- **Extended Review**: Up to 7 days (for apps with sensitive permissions)
- **Status updates** will be emailed to you

### 4. Common Rejection Reasons
- Incomplete or inaccurate store listing
- Missing or invalid privacy policy
- Permission misuse
- Crashes or bugs on tested devices
- Content policy violations
- Inadequate testing on different devices

## Post-Launch Maintenance

### 1. Monitoring
- Monitor crash reports in Play Console
- Track user ratings and reviews
- Analyze performance metrics
- Review ANR (Application Not Responding) reports

### 2. Updates
- Regular bug fixes
- Feature enhancements
- Security updates
- SDK updates (target SDK within 2 years of new Android release)

### 3. Compliance Ongoing
- Keep privacy policy updated
- Respond to user reviews
- Address policy changes promptly
- Maintain current target SDK level

## Security Best Practices

### 1. Code Security
- [x] Code obfuscation enabled (ProGuard/R8)
- [x] Resource shrinking enabled
- [x] No hardcoded sensitive data
- [x] Network security configured

### 2. Data Protection
- [x] HTTPS-only network traffic
- [x] No cleartext traffic allowed
- [x] Secure certificate validation
- [x] No unnecessary data collection

### 3. App Integrity
- [x] Proper signing configuration
- [x] Tamper detection (if needed)
- [x] Secure keystore management

## Troubleshooting

### Build Issues
```bash
# Clean build
cd android
./gradlew clean

# Sync project
cd ..
npx cap sync android

# Rebuild
./gradlew assembleRelease
```

### Signing Issues
- Verify keystore path in `gradle.properties`
- Check keystore password and alias
- Ensure keystore file exists and is readable

### Play Console Upload Issues
- Verify AAB file is not corrupted
- Check target SDK level (must be 33+)
- Ensure all required fields are filled
- Verify content rating is complete

## Additional Resources

- [Google Play Console](https://play.google.com/console)
- [Android App Bundles](https://developer.android.com/guide/app-bundle)
- [Play Store Policy Center](https://play.google.com/about/developer-content-policy/)
- [Target API Level Requirements](https://developer.android.com/google/play/requirements/target-api)
- [Content Rating Questionnaire](https://support.google.com/googleplay/android-developer/answer/188189)

## Support

For issues or questions:
- Check Android Studio build logs
- Review Capacitor documentation
- Consult Google Play Developer Support
- Review this guide's troubleshooting section

---

**Last Updated**: April 2026
**Target SDK**: API 36 (Android 14)
**Min SDK**: API 24 (Android 7.0)
**Compliance Status**: Ready for Play Store Submission
