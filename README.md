# Tamil Braille Translator

A React Native application for translating Tamil text to Braille and vice versa.

## Features

- **User Authentication**: Login and sign up functionality
- **Image Input Methods**: 
  - Camera scanning for real-time Braille text capture
  - Image upload from device gallery
- **Translation**: Tamil text to Braille conversion and display
- **User Menu**: Profile, settings, updates, and logout options

## Screenshots

The app includes the following screens:
1. Login Screen - User authentication
2. Sign Up Screen - New user registration
3. Input Method Selection - Choose between scan or upload
4. Scan Image Screen - Camera interface for capturing Braille text
5. Upload Image Screen - Gallery interface for selecting images
6. Braille Translation Screen - Display translated text and Braille patterns
7. Menu Screen - User options and settings

## Installation

### Prerequisites

- Node.js (v14 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd tamil-braille/frontend
```

2. Install dependencies:
```bash
npm install
```

3. For Android:
```bash
npx react-native run-android
```

4. For iOS:
```bash
cd ios && pod install && cd ..
npx react-native run-ios
```

## Dependencies

- React Native 0.72.6
- React Navigation for screen navigation
- AsyncStorage for local data persistence
- React Native Image Picker for image selection
- React Native Vector Icons for UI icons
- React Native Camera for camera functionality

## Project Structure

```
src/
├── screens/           # All screen components
│   ├── LoginScreen.js
│   ├── SignUpScreen.js
│   ├── InputMethodScreen.js
│   ├── ScanImageScreen.js
│   ├── UploadImageScreen.js
│   ├── BrailleTranslationScreen.js
│   └── MenuScreen.js
├── components/        # Reusable components
├── utils/            # Utility functions
│   └── brailleUtils.js
└── ...
```

## Usage

1. **Login/Sign Up**: Create an account or login with existing credentials
2. **Choose Input Method**: Select either "Scan Image" or "Upload Image"
3. **Process Image**: 
   - For scanning: Point camera at Braille text and tap "Generate the text"
   - For upload: Select image from gallery and tap "Generate the text"
4. **View Translation**: See the translated Tamil text and Braille pattern
5. **Menu Options**: Access profile, settings, updates, or logout

## Features in Detail

### Authentication
- User registration with username, email, and password
- Login validation
- Secure storage using AsyncStorage

### Image Processing
- Camera integration for real-time image capture
- Gallery access for image selection
- Simulated OCR processing (in production, integrate with actual OCR service)

### Braille Translation
- Tamil to Braille character mapping
- Visual Braille dot pattern display
- Bi-directional translation support

### User Interface
- Clean, intuitive design matching the provided mockups
- Responsive layout for different screen sizes
- Accessibility considerations for visually impaired users

## Development Notes

This is a demonstration app with simulated functionality. In a production environment, you would need to:

1. Integrate with a real authentication backend
2. Implement actual OCR/image processing capabilities
3. Use a comprehensive Tamil-Braille translation library
4. Add proper error handling and loading states
5. Implement offline functionality
6. Add accessibility features for screen readers

## License

This project is for educational and demonstration purposes.
