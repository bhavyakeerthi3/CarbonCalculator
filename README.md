# Carbon Footprint Calculator

A modern, premium Spring Boot application for calculating carbon footprints based on monthly consumption of electricity, petrol, natural gas, and waste.

## Features
- **Premium UI**: Glassmorphic design with an animated mesh background for a high-end feel.
- **Single-Screen Experience**: Optimized layout to fit all inputs and results on one screen without scrolling.
- **Real-time Accuracy**: Calculate CO2e emissions based on standard factors.
- **Contextual Comparisons**: See your impact in terms of monthly carbon absorption by trees.

## Tech Stack
- **Backend**: Java 17, Spring Boot 3.3.2, Spring Data JPA
- **Database**: H2 (In-memory for easy local setup)
- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism), JavaScript (ES6)

## How to Run
1. Ensure you have Java 17 installed.
2. Clone the repository.
3. Run `./gradlew bootRun` in the root directory.
4. Open `http://localhost:8080` in your browser.

## Project Structure
- `src/main/java`: Spring Boot backend application.
- `src/main/resources/static`: Frontend assets (HTML, CSS, JS).
- `src/main/resources/application.properties`: Configuration for H2 database and app settings.
