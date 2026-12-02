# Backend 002 — Restaurant Menu API

A backend service that serves the menu of **The Urban Kitchen**, a fictional restaurant, as structured JSON over HTTP. A website, a mobile app or another backend service can use the response.

## Built with

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- npm
- Git

## Project structure

```
.
├── server.js           # Express app, restaurant and menu data, GET /menu endpoint
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Install dependencies

```bash
npm install
```

### Start the server

```bash
npm start
```

The server listens on port 3000 by default:

```
Server is listening on http://localhost:3000
```

To use a different port, set the `PORT` environment variable:

```bash
PORT=4000 npm start
```

### Stop the server

Press `Ctrl + C` in the terminal where the server is running.

## API

### `GET /menu`

Returns the restaurant's details and its complete menu, including items that are currently unavailable.

| | |
|---|---|
| Status | `200 OK` |
| Content-Type | `application/json; charset=utf-8` |

Requests to any other endpoint return `404 Not Found`.

### Response structure

| Property | Type | Description |
|---|---|---|
| `restaurant` | Object | Restaurant information |
| `totalItems` | Integer | Number of items in the `menu` array |
| `menu` | Array | List of menu item objects |

#### `restaurant` object

| Property | Type | Description |
|---|---|---|
| `id` | Integer | Unique restaurant identifier |
| `name` | String | Restaurant name |
| `description` | String | Short description of the restaurant |
| `currency` | String | Currency used for all prices (`INR`) |

#### Menu item object

| Property | Type | Description |
|---|---|---|
| `id` | Integer | Unique item identifier |
| `name` | String | Name of the food item |
| `description` | String | Short description of the item |
| `category` | String | `Starters`, `Main course`, `Desserts` or `Beverages` |
| `price` | Number | Price in INR |
| `isVegetarian` | Boolean | `true` if the item is vegetarian |
| `isAvailable` | Boolean | `true` if the item can currently be ordered |

### Example response

The `menu` array below is shortened to two items. The real response contains all 12.

```json
{
  "restaurant": {
    "id": 1,
    "name": "The Urban Kitchen",
    "description": "A modern Indian kitchen serving classic favourites with a contemporary twist.",
    "currency": "INR"
  },
  "totalItems": 12,
  "menu": [
    {
      "id": 1,
      "name": "Paneer Tikka",
      "description": "Cottage cheese cubes marinated in spiced yoghurt and grilled in a tandoor.",
      "category": "Starters",
      "price": 280,
      "isVegetarian": true,
      "isAvailable": true
    },
    {
      "id": 6,
      "name": "Mutton Rogan Josh",
      "description": "Kashmiri-style tender mutton curry with aromatic spices.",
      "category": "Main course",
      "price": 520,
      "isVegetarian": false,
      "isAvailable": false
    }
  ]
}
```

## Manual verification

Start the server with `npm start`, then run these commands from a second terminal.

| Check | Command | Expected result |
|---|---|---|
| Status and headers | `curl -i http://localhost:3000/menu` | `200 OK` and `Content-Type: application/json` |
| Valid JSON | `curl -s http://localhost:3000/menu \| python3 -m json.tool` | Formatted JSON with 12 menu items and no parse error |
| Consistent responses | `for i in {1..10}; do curl -s http://localhost:3000/menu \| shasum; done` | 10 identical hashes |
| Undefined endpoint | `curl -i http://localhost:3000/orders` | `404 Not Found` |
| Server stopped | Press `Ctrl + C`, then `curl -i http://localhost:3000/menu` | `Failed to connect` |
| Server restarted | `npm start`, then `curl -s http://localhost:3000/menu` | The full menu is returned again |
