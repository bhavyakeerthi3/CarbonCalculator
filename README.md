# Carbon Footprint Calculator

A modern Spring Boot application for calculating carbon footprints based on monthly consumption of electricity, petrol, natural gas, and waste.

## Calculation Methodology

The footprint is calculated based on monthly consumption using standard emission factors:

### Emission Factors
| Source | Factor | Unit |
| :--- | :--- | :--- |
| **Electricity** | 0.45 | kg CO2e / kWh |
| **Petrol** | 2.31 | kg CO2e / Liter |
| **Natural Gas** | 2.02 | kg CO2e / m³ |
| **Waste** | 0.52 | kg CO2e / kg |

### Formulas
**Total Monthly Emissions** (kg CO2e) =
`(Electricity × 0.45) + (Petrol × 2.31) + (Gas × 2.02) + (Waste × 0.52)`

**Tree Offset Calculation**:
Mature trees absorb approximately **21kg CO2 / year** (~1.75kg / month).
`Number of Trees = Total Monthly Emissions / 1.75`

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

## Author

**Bhavya Keerthi K** – B.Tech CSE 
This project was developed as part of my 2nd-year summer internship (May–July) at Ecogynize (formerly known as Genuine Aspirations), Bengaluru.
The application was designed and implemented as an industry-oriented solution to demonstrate full-stack development using Spring Boot, focusing on sustainability-driven software solutions and real-world carbon footprint assessment.