# Android Studio SDK Setup Instructions

## Android Studio Installation Complete ✅

Android Studio has been installed to: `C:\Program Files\Android\Android Studio`

## Required: Complete SDK Setup

You need to launch Android Studio to complete the initial setup and install the Android SDK.

### Step 1: Launch Android Studio

**Option 1 - From Start Menu:**
- Press Windows key
- Search for "Android Studio"
- Launch the application

**Option 2 - From Command Line:**
```cmd
"C:\Program Files\Android\Android Studio\bin\studio64.exe"
```

### Step 2: Initial Setup Wizard

When you first launch Android Studio, you'll see the setup wizard:

1. **Welcome Screen**: Click "Next"
2. **Install Type**: Choose "Standard" (recommended)
3. **SDK Components Setup**: 
   - Verify the SDK location (default is fine)
   - Ensure these components are selected:
     - Android SDK
     - Android SDK Platform-Tools
     - Android SDK Build-Tools
     - Android SDK Tools
4. **Download and Install**: Click "Next" to download and install the SDK components
5. **Emulator Settings**: Choose "Standard" or skip for now
6. **Verify Settings**: Click "Finish"

### Step 3: Accept SDK Licenses

After the SDK is installed, you need to accept the licenses:

**Option 1 - Through Android Studio:**
1. Go to Tools > SDK Manager
2. In the "SDK Platforms" tab, select:
   - Android 14.0 (API 34) or higher
   - Android 13.0 (API 33)
   - Android 12.0 (API 31)
3. In the "SDK Tools" tab, ensure these are installed:
   - Android SDK Build-Tools 34.0.0 or higher
   - Android SDK Platform-Tools
   - Android Emulator
   - Intel x86 Emulator Accelerator (HAXM installer)
4. Click "Apply" to install and accept licenses

**Option 2 - Command Line (after SDK is installed):**
```cmd
cd %LOCALAPPDATA%\Android\Sdk\tools\bin
sdkmanager --licenses
```
Accept all licenses by typing `y` when prompted.

### Step 4: Set Environment Variables

After the SDK is installed, you'll need to set up environment variables. The SDK is typically installed at:

```
C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk
```

**Manual Setup (if needed):**
1. Press Windows key and search for "Environment Variables"
2. Click "Edit the system environment variables"
3. Click "Environment Variables"
4. Under "System variables", click "New":
   - Variable name: `ANDROID_HOME`
   - Variable value: `C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk`
5. Edit the `Path` variable and add:
   - `%ANDROID_HOME%\platform-tools`
   - `%ANDROID_HOME%\emulator`
   - `%ANDROID_HOME%\tools`
   - `%ANDROID_HOME%\tools\bin`

### Step 5: Verify Installation

After completing the setup, verify the installation:

```cmd
# Check if adb is available
adb version

# Check if emulator is available
emulator -version

# Check if sdkmanager is available
sdkmanager --version
```

## Alternative: Command Line SDK Installation

If you prefer to avoid the GUI setup, you can download and install the SDK command line tools:

1. Download command-line tools from: https://developer.android.com/studio#command-tools
2. Extract to a directory (e.g., `C:\android-sdk`)
3. Set environment variables manually
4. Run `sdkmanager` to install required packages

However, using the Android Studio setup wizard is **strongly recommended** as it handles all dependencies automatically.

## After Setup Complete

Once Android Studio and SDK are fully set up:

```bash
# Build the Android project
npm run android:build

# Open in Android Studio
npm run android:open

# Build release AAB
npm run android:release
```

## Troubleshooting

### Android Studio won't launch
- Ensure you have administrator privileges
- Check Windows Event Viewer for errors
- Try running as administrator

### SDK installation fails
- Check your internet connection
- Ensure sufficient disk space (10GB+ recommended)
- Try running Android Studio as administrator

### Environment variables not working
- Restart your terminal/command prompt
- Restart your computer
- Verify the paths are correct

## Estimated Setup Time

- Download SDK: 5-15 minutes (depending on internet speed)
- Installation: 5-10 minutes
- Total: 15-30 minutes

---

**Next Step**: Launch Android Studio and complete the setup wizard to install the Android SDK.
