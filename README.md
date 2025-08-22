# Chapter One Task Manager

A modern, intuitive mobile task management app built with React Native and Expo. Keep track of your tasks with priority levels, tags, and completion status.

## ✨ Features

### Task Management

- **Create Tasks**: Add new tasks with titles and optional descriptions
- **Priority Levels**: Organize tasks by Low, Medium, or High priority
- **Tags System**: Categorize tasks with custom tags (e.g., work, urgent, personal)
- **Task Completion**: Mark tasks as complete.
- **Task Deletion**: Remove tasks with confirmation alerts

### Data Management

- **Form Validation**: Required fields are validated before task creation
- **Persistent State**: Tasks are managed through React Context
- **Type Safety**: Built with TypeScript and Zod validation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Expo CLI installed globally: `npm install -g @expo/cli`
- iOS Simulator (for iOS development) or Android Emulator (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/itsosmx/co-task-manager.git
   cd co-task-manager
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## 🛠 Technical Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **NativeWind** for styling (Tailwind CSS for React Native)
- **Zod** for runtime type validation
- **Expo Router** for navigation
- **React Context** for state management

## 📝 Development Notes

- The app uses a provider pattern for task management
- Form validation prevents empty task creation
- Confirmation dialogs protect against accidental deletions
