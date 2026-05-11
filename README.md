# Plantsy

Plantsy is a React application for managing a plant store's inventory. Users can view all available plants, add new plants to the inventory, mark plants as sold out, and search for plants by name.

## Features

- **View All Plants**: Automatically loads and displays all plants from the backend on startup.
- **Add New Plants**: A form to add a new plant with its name, image URL, and price. New plants are persisted to the backend.
- **Mark as Sold Out**: Toggle the stock status of each plant.
- **Search**: Filter the displayed plants in real-time as you type in the search bar.

## Project Structure

- `PlantPage`: The main container component that manages the state for plants and search.
- `NewPlantForm`: Handles the creation of new plants.
- `PlantList`: Renders a collection of `PlantCard` components.
- `PlantCard`: Displays individual plant information and manages its own stock status.
- `Search`: A controlled component for filtering the plant list.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the backend server (on port 6001):
   ```bash
   npm run server
   ```

3. Start the React development server:
   ```bash
   npm run dev
   ```

4. Run tests:
   ```bash
   npm run test
   ```

## API Endpoints

- `GET /plants`: Retrieve all plants.
- `POST /plants`: Add a new plant.

## Demo

![Demo GIF](./demo.gif)
