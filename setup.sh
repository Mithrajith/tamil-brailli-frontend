#!/bin/bash

# Tamil Braille Translator - Development Setup Script

echo "🚀 Setting up Tamil Braille Translator..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if React Native CLI is installed
if ! command -v react-native &> /dev/null; then
    echo "📦 Installing React Native CLI..."
    npm install -g react-native-cli
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if Android SDK is available
if [ -d "$ANDROID_HOME" ]; then
    echo "📱 Android SDK found. You can run: npm run android"
else
    echo "⚠️  Android SDK not found. Please set up Android Studio and ANDROID_HOME environment variable."
fi

# Check if iOS development is possible (macOS only)
if [[ "$OSTYPE" == "darwin"* ]]; then
    if command -v xcodebuild &> /dev/null; then
        echo "🍎 Xcode found. You can run: npm run ios"
        echo "📦 Installing iOS dependencies..."
        cd ios && pod install && cd ..
    else
        echo "⚠️  Xcode not found. Install Xcode for iOS development."
    fi
else
    echo "ℹ️  iOS development is only available on macOS."
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Available commands:"
echo "  npm start          - Start Metro bundler"
echo "  npm run android    - Run on Android device/emulator"
echo "  npm run ios        - Run on iOS device/simulator (macOS only)"
echo "  npm test           - Run tests"
echo "  npm run lint       - Run ESLint"
echo ""
echo "🎉 Happy coding!"
