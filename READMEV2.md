# GetFitMate App

## Table of Contents
- [Technologies Required](#technologies-required)
- [Getting Started](#getting-started)
  - [Clone the Repository](#clone-the-repository)
  - [Install Dependencies](#install-dependencies)
  - [Set Up Firebase](#set-up-firebase)
  - [Set Up SendGrid](#set-up-sendgrid)
- [Running the App](#running-the-app)


## Technologies Required

- **Node.js**: [Download and Install Node.js](https://nodejs.org/)
- **Java Development Kit (JDK)**: [Download and Install JDK](https://www.oracle.com/java/technologies/javase-jdk11-downloads.html) or use [AdoptOpenJDK](https://adoptopenjdk.net/)
- **Android Studio**: [Download and Install Android Studio](https://developer.android.com/studio)
- **Visual Studio Code (VSCode)**: [Download and Install VSCode](https://code.visualstudio.com/)
- **Firebase**: [Create a Firebase Project](https://firebase.google.com/)
- **SendGrid**: [Create a SendGrid Account](https://sendgrid.com/)

- **Ensure tht JAVA_HOME and ANDROID_HOME PATH variables are correctly set up.**

## Getting Started

### Clone the Repository

1. Open your terminal.
2. Clone the repository:
   ```sh
   git clone https://github.com/newcastleuniversity-computing/CSC2033_Team23_23-24
    ```
3. Navigate to the project directory:
   ```sh
   cd CSC2033_Team23_23-24
   ```
### Install Dependencies
1. Install the project dependencies by running this command in the project's root directory: 
   ```sh
   npm install
   ```
### Setup Firebase
1. - Go to the [Firebase](https://console.firebase.google.com/u/0/) Console.
   - Click on "Add project" and follow the steps to create your project.
2. Add an Android App to Your Firebase Project:
   - In the Firebase console, select your project.
   - Click on the Android icon to add a new Android app.
   - Register your app with the package name (e.g., com.myreactnativeapp). // replace
   - Download the google-services.json file provided by Firebase.
3. Add the google-services.json File to Your Project:
   - Move the google-services.json file to the android/app directory in your project.
4. Configure Firebase in Your Project:
   - If not already present, add the following lines in the respective files mentioned.
      - Open android/build.gradle and add the following classpath:
        ``` groovy
        classpath 'com.google.gms:google-services:4.3.10'
        ```
      - Open android/app/build.gradle and add the following line at the bottom of the file:
        ``` groovy
        apply plugin: 'com.google.gms.google-services'
        ```

### Set Up SendGrid
1. Create a SendGrid Account:
   - Go to the [SendGrid Website](https://sendgrid.com/en-us) and create an account.
2. Create a verified sender: 
   - In the SendGrid dashboard, navigate to "Settings" > "Sender Authentication".
   - Follow the steps to verify a sender identity.
3. Generate an API Key:
   - In the SendGrid dashboard, navigate to "Settings" > "API Keys".
   - Click on "Create API Key" and provide a name for your key.
   - Select "Full Access" and click "Create & View".
   - Copy the API key generated.
4. Configure SendGrid in your project:
   - Open sendEmail.js and update it with your SendGrid API key:
        ``` js
        const SENDGRID_API_KEY = 'YOUR_SENDGRID_API_KEY';
        const SENDGRID_API_URL = 'https://api.sendgrid.com/v3/mail/send';
        ```
   - Replace 'your_verified_sender_email@example.com' with your verified sender email in the same file.

## Running the app
1. Open Android Studio and launch the emulator
   - Click on > "more actions" > Virtual Device Manager
   - Click on the "+" icon at the top and select "Pixel 8"
   - Click "next" and select the System Image version "UpsideDownCake" with API lever 34 
   - Click "next" and then click "finish"
2. Navigate back to the virtual device manager and boot the device "Pixel 8"
3. Go to terminal and navigate to your project's root directory
4. Run the following command: 
        ``` sh
        npx react-native doctor
        ```
   - If all tests pass, you are ready to run the app. If not, make sure you have followed all the steps appropriately and        installed the required versions for the technologies.
5. Run the following command on your terminal to build and run the app on the emulator phone. 
        ``` sh
        npx react-native start
        ```


   

