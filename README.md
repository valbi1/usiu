# USIU First-Year Companion (v1)

## Project Summary

This project is a simple, lightweight "First-Year Companion" microsite for new students at USIU-Africa. It was created to provide a quick way for students to estimate some of their weekly expenses, such as transportation and snacks, during their orientation week. The primary goal is to offer a personalized and helpful tool using only basic web technologies (HTML, CSS, and vanilla JavaScript) and to be easily distributable via a Docker container.

## How to Run Locally (No Docker)

To run the application without Docker, simply open the `public/index.html` file in your web browser.

## How to Build and Run with Docker

To build and run this project using Docker, follow these steps:

1.  **Build the Docker image:**
    ```sh
    docker build -t usiu-first-year:v1 .
    ```

2.  **Run the Docker container:**
    ```sh
    docker run -p 8080:80 usiu-first-year:v1
    ```

3.  **Access the application:**
    Open your web browser and navigate to `http://localhost:8080`.

## Known Limitations & Next Steps

*   **Reliance on `prompt()`:** The current version uses the `prompt()` function for user input, which can be intrusive and is generally not recommended for modern web applications. In the next version, this should be replaced with HTML forms for a better user experience.
*   **No Data Persistence:** All calculations are lost upon reloading the page. Future versions could use `localStorage` to save user inputs and preferences.
*   **Static Data:** The cost estimates are based on user input. A more advanced version could fetch average costs from a simple API or have presets for common routes and items.
*   **Basic Theming:** The theme toggle is very simple. Future improvements could include more comprehensive styling changes and potentially an automatic theme switch based on the user's system preferences.