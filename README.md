# Notes App — React Native

A simple location-based notes app built with React Native CLI.

Users can register, log in, create notes, save the current GPS location with each note, view notes on a map, and delete notes.

## How to Run

### Requirements

* Node.js 22+
* Java JDK 17
* Android Studio
* Xcode + CocoaPods for iOS on macOS only

### Install Dependencies

```bash
npm install
```

### Run on iOS

```bash
cd ios
pod install
cd ..
npm start
npm run ios
```

### Run on Android

Make sure Android Studio and the Android SDK are installed.

Then run:

```bash
npm start
npm run android
```

To build a debug APK:

```bash
cd android
./gradlew assembleDebug
```

APK location:

```bash
android/app/build/outputs/apk/debug/app-debug.apk
```

## Main Libraries Used

* React Navigation — app navigation
* Redux Toolkit — state management
* OP SQLite — local database storage
* React Native Maps — showing note location on a map
* React Native Geolocation Service — getting GPS location
* React Native Permissions — handling location permissions

## App Structure

```text
AuthStack
- Login
- Register

MainTabs
- Notes List
- Create Note

Note Details
- Full note info
- Map location
```

## Main Decisions

Notes are saved in SQLite so they stay available after closing the app.

Redux is used to keep the UI updated immediately after creating or deleting notes.

When the user logs in, the app loads only that user's notes from SQLite.

When creating a note, the app asks for location permission and saves the current latitude and longitude with the note.

## Known Limitations

* Passwords are saved as plain text for demo purposes only.
* If location permission is denied, the note is saved without location.
* Android was not fully tested.
* Google Maps API key may be needed for maps to work correctly on Android.
