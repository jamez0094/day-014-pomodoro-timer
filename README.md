# Pomodoro Timer

This project is a simple yet effective Pomodoro Timer application built with React and styled using Tailwind CSS. It helps users practice time management by breaking down work into focused intervals, traditionally 25 minutes in length, separated by short breaks.

## Features

-   **Pomodoro Mode**: Work for a focused period (default 25 minutes).
-   **Short Break Mode**: Take a short pause (default 5 minutes).
-   **Long Break Mode**: Take a longer break after several Pomodoro sessions (default 15 minutes).
-   **Start/Pause/Reset Controls**: Full control over the timer's operation.
-   **Customizable Durations**: Adjust the length of Pomodoro, Short Break, and Long Break sessions through a settings modal.
-   **Responsive Design**: Built with Tailwind CSS for a clean and adaptable user interface.
-   **Persistence**: Your custom settings are saved locally in the browser.

## Tech Stack

-   **Frontend**: React.js
-   **Styling**: Tailwind CSS
-   **Language**: JavaScript

## Installation

To get this project up and running on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd pomodoro-timer
    ```
    (Replace `<repository-url>` with the actual URL if this were a real repo, but for this context, it's illustrative.)

2.  **Install dependencies:**
    ```bash
    npm install
    # or if you prefer yarn
    # yarn install
    ```

## Running the Application

After installation, you can run the application in development mode:

```bash
npm start
# or
# yarn start
```

This will open the application in your browser, usually at `http://localhost:3000`.

## Usage

-   **Select Mode**: Click on "Pomodoro", "Short Break", or "Long Break" to switch between the different timer modes.
-   **Start/Pause**: Click the "Start" button to begin the timer for the selected mode. It will change to "Pause" while the timer is running.
-   **Reset**: Click the "Reset" button to reset the current timer mode back to its initial duration.
-   **Settings**: Click the gear icon to open the settings modal. Here you can adjust the durations for Pomodoro, Short Break, and Long Break sessions. Your changes will be saved automatically for future use.

Enjoy your focused work sessions!
