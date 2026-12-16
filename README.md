# TaskApp (Graded Lab 8)

A React Native (Expo) and Cloud Firestore project-and-task manager using React Context for real-time state synchronization.

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?style=flat-square&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-SDK_54-000020?style=flat-square&logo=expo&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Cloud_Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Overview

Built for University of Johannesburg Development Software (Graded Lab 8), this mobile app manages projects and their associated tasks stored in Cloud Firestore. A shared React Context (`ProjectContext`) subscribes to live Firestore updates so task additions, deletions, and external project removals are reflected immediately across screens.

## Features

- **Real-Time Project Sync**: Subscribes to the Firestore `projects` collection via `onSnapshot` and automatically keeps `selectedProject` in sync when remote changes occur.
- **Projects List (`ProjectsScreen`)**: Displays each project card with its live task count and a loading indicator while initial data loads.
- **Task Management (`TasksScreen`)**: Add tasks to the selected project (`arrayUnion`) and delete tasks (`arrayRemove`) with a destructive confirmation alert.
- **Deleted-Project Guard**: Watches `checkProjectExists(selectedProject.id)` in real time; if the active project is deleted in Firestore, alerts the user and navigates back to `Projects`.
- **Empty & Unselected States**: Clear fallback states when no project is selected or a project has no tasks yet.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React Native, Expo |
| State Management | React Context API (`ProjectContext`) |
| Database | Firebase Cloud Firestore (`onSnapshot`, `updateDoc`, `arrayUnion`, `arrayRemove`) |
| Navigation Target | React Navigation (`Projects`, `TasksStack` / `Tasks`) |

## Project Structure

```text
├── App.js                      # Expo entry point (default scaffold)
├── FirebaseConfig.js           # Firebase app & Firestore initialization
├── context/
│   └── ProjectContext.js       # Real-time Firestore listener & task mutations
└── screens/
    ├── ProjectScreens.js       # ProjectsScreen — list projects & task counts
    └── TaskScreens.js          # TasksScreen — add/delete tasks & deletion guard
```

## Firestore Data Shape

Each document in the `projects` collection follows:

```json
{
  "name": "Mobile App Lab",
  "tasks": ["Set up Firestore", "Build TasksScreen"]
}
```

## Getting Started

### Prerequisites

- Node.js 18+
- [Expo Go](https://expo.dev/go) on Android or iOS
- A Firebase project with Cloud Firestore enabled

### Setup & Run

```bash
git clone https://github.com/siba18k/TaskApp_GradedLab-8.git
cd TaskApp_GradedLab-8
npm install
npm install firebase @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
```

1. Update `FirebaseConfig.js` with your own Firebase Web App configuration and create a `projects` collection in Firestore.
2. Wire `ProjectProvider` (`context/ProjectContext.js`), `ProjectsScreen`, and `TasksScreen` into `App.js` (the uploaded `App.js` currently holds the default Expo template).
3. Start Expo:

```bash
npx expo start
```

## What I Learned

- Managing live Firestore `onSnapshot` subscriptions inside a React Context provider with proper cleanup.
- Updating array fields atomically in Firestore using `arrayUnion` and `arrayRemove`.
- Handling edge cases in real-time apps, such as gracefully recovering when a currently viewed document is deleted remotely.

## Author

**Sibahle Dube** · [GitHub](https://github.com/siba18k) · [LinkedIn](https://www.linkedin.com/in/sibahle-dube-6553a8338/)
