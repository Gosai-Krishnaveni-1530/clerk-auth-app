# React Native Authentication App with Clerk

This is a React Native mobile application built with Expo that implements real user authentication using Clerk, along with a basic app navigation flow.

## Features

- **Real Authentication**: Uses Clerk (Expo SDK) for login and signup functionality
- **Protected Routes**: Unauthenticated users cannot access protected screens
- **Clean UI**: Intentional and clean user interface design
- **Navigation**: React Navigation for seamless screen transitions
- **User Profile**: Display user details and logout functionality

## Tech Stack

- React Native
- Expo
- Clerk Authentication
- Expo Router (for navigation)

## Setup Instructions

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- A Clerk account (https://clerk.com)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd demo_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Clerk**

   a. Create a new application at [Clerk Dashboard](https://dashboard.clerk.com)

   b. Copy your publishable key from the Clerk dashboard

   c. Create a `.env` file in the root directory:
   ```
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
   ```

   d. Configure Clerk for your app:
      - Add your app domains
      - Configure sign-up/sign-in options
      - Set up email verification

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run on device/emulator**
   - For Android: `npx expo start --android`
   - For iOS: `npx expo start --ios`
   - For web: `npx expo start --web`

## App Flow

1. **Authentication**: Users must sign up or sign in using real credentials
2. **Email Verification**: New users verify their email during sign-up
3. **Home Screen**: After successful login, users land on a welcoming home screen
4. **Profile Screen**: Users can view their details and logout

## Project Structure

```
app/
├── _layout.tsx          # Root layout with ClerkProvider
├── auth/
│   ├── _layout.tsx      # Auth stack layout
│   ├── sign-in.tsx      # Sign-in screen
│   ├── sign-up.tsx      # Sign-up screen
│   └── verify-email.tsx # Email verification screen
└── (tabs)/
    ├── _layout.tsx      # Protected tabs layout
    ├── index.tsx        # Home screen
    └── profile.tsx      # Profile screen
```

## Key Implementation Details

- **Authentication Protection**: Uses `SignedIn`/`SignedOut` components to control access
- **Navigation**: Expo Router with stack navigation for auth and tab navigation for main app
- **User Data**: Fetches user details from Clerk using `useUser` hook
- **Session Management**: Proper logout functionality that ends the session

## Testing Authentication

### Simplified Testing (No Email Verification Required)

Since email verification is disabled, testing is much simpler:

1. **Create an account** using any email and password
2. **Sign in** with the same credentials
3. **Test navigation** between Home and Profile screens
4. **Test logout** functionality

### For Development Testing:
- Use any email format (real or fake)
- No need to check emails or verification codes
- Accounts are created instantly upon sign-up
- Sign-in works immediately after account creation

### Development Mode

In Clerk's development environment, you can also:
- Use the "Sign in with email code" option in the Clerk dashboard for testing
- Check browser developer tools for any Clerk-related logs
- Use services like [Mailtrap](https://mailtrap.io) or [Ethereal Email](https://ethereal.email) for testing emails

## Troubleshooting

- Ensure your `.env` file is properly configured with the Clerk publishable key
- Check that your Clerk application is configured for the correct platforms (iOS, Android, Web)
- Verify email verification is enabled in your Clerk dashboard
- **Multi-Factor Authentication**: If you encounter "needs_second_factor" status, MFA is enabled in your Clerk dashboard. The app handles this by prompting for an email verification code during sign-in.
- **Expo Go Issues**: Some features may not work perfectly in Expo Go. For full functionality, build a development build or use a physical device.

## Learn More

- [Clerk Documentation](https://docs.clerk.com)
- [Expo Documentation](https://docs.expo.dev)
- [React Navigation](https://reactnavigation.org)
