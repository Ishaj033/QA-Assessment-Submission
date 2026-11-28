# Android Testing - ADB Commands

## 1. Verify Connected Android Device

```bash
adb devices
```

## 2. Check Available Device Storage

```bash
adb shell df -h
```

## 3. Check Device Memory

```bash
adb shell dumpsys meminfo <package_name>
```

## 4. Capture Application Logs

```bash
adb logcat
```

## 5. Capture Crash Logs

```bash
adb logcat -d | findstr "FATAL EXCEPTION"
```

## 6. Check Background Jobs

```bash
adb shell dumpsys jobscheduler
```

## 7. Testing Notes

- Verify that survey data remains available when the device is offline.
- Verify that pending surveys sync after internet connectivity is restored.
- Check that failed sync attempts do not delete local data.
- Monitor application memory usage during video playback.
- Check application behavior under low-storage conditions.
- Verify that background sync retries after temporary network failures.

## Important Limitations

- ADB commands depend on Android version, device configuration, and application permissions.
- Inspecting a private Room database on an unrooted device generally requires a debuggable application or an authorized Android Studio debugging method.
- ADB alone does not bypass Android application sandbox restrictions.
