# 🇧🇩 BD Location API — Documentation

A comprehensive REST API serving all Bangladesh administrative location data — **Divisions, Districts, Upazilas, Unions, Postcodes, and Dhaka City Corporation areas.**

All data is served from static JSON files. No database required.

---

## Table of Contents

- [Getting Started](#getting-started)
- [Base URL](#base-url)
- [Response Format](#response-format)
- [API Endpoints](#api-endpoints)
  - [Root](#root)
  - [Divisions](#divisions)
  - [Districts](#districts)
  - [Upazilas](#upazilas)
  - [Unions](#unions)
  - [Postcodes](#postcodes)
  - [Dhaka City](#dhaka-city)
  - [Search](#search)
- [Data Hierarchy](#data-hierarchy)
- [Error Handling](#error-handling)
- [Examples (cURL)](#examples-curl)
- [Examples (JavaScript / fetch)](#examples-javascript--fetch)

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm**

### Installation

```bash
cd bd-location-api
npm install
```

### Run in Development

```bash
npm run dev
```

### Run in Production

```bash
npm start
```

The server starts on `http://localhost:5000` by default. Set the `PORT` environment variable to change it.

---

## Base URL

```
http://localhost:5000/api
```

---

## Response Format

All responses follow a consistent JSON structure:

### Success Response

```json
{
  "success": true,
  "count": 8,
  "data": [...]
}
```

### Error Response

```json
{
  "success": false,
  "message": "Division with id \"99\" not found."
}
```

---

## API Endpoints

---

### Root

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/`      | API info and list of all available endpoints |

---

### Divisions

Bangladesh has **8 administrative divisions**.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/divisions` | Get all divisions |
| `GET` | `/api/divisions/:id` | Get a single division by ID |
| `GET` | `/api/divisions/:id/districts` | Get all districts under a specific division |

#### Division Object

```json
{
  "id": "3",
  "name": "Dhaka",
  "bn_name": "ঢাকা",
  "lat": "23.810332",
  "long": "90.412518"
}
```

#### Example

```
GET /api/divisions/3
GET /api/divisions/3/districts
```

---

### Districts

Bangladesh has **64 districts** across 8 divisions.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/districts` | Get all districts |
| `GET` | `/api/districts?division_id=3` | Filter districts by division |
| `GET` | `/api/districts/:id` | Get a single district by ID (includes parent division info) |
| `GET` | `/api/districts/:id/upazilas` | Get all upazilas under a specific district |

#### District Object

```json
{
  "id": "1",
  "division_id": "3",
  "name": "Dhaka",
  "bn_name": "ঢাকা",
  "lat": "23.7115253",
  "long": "90.4111451"
}
```

#### Example

```
GET /api/districts?division_id=3
GET /api/districts/1
GET /api/districts/1/upazilas
```

---

### Upazilas

Bangladesh has **512 upazilas / thanas** (sub-districts).

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/upazilas` | Get all upazilas |
| `GET` | `/api/upazilas?district_id=43` | Filter upazilas by district |
| `GET` | `/api/upazilas/:id` | Get a single upazila by ID (includes parent district info) |

#### Upazila Object

```json
{
  "id": "1",
  "district_id": "34",
  "name": "Amtali",
  "bn_name": "আমতলী"
}
```

#### Example

```
GET /api/upazilas?district_id=43
GET /api/upazilas/1
```

---

### Unions

Unions are organized by **district → upazilas → union names** (in Bengali).

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/unions` | Get all union data (grouped by district) |
| `GET` | `/api/unions?district_id=1` | Filter by district ID |
| `GET` | `/api/unions?upazila_id=1` | Filter by upazila ID |
| `GET` | `/api/unions/:districtId` | Get all upazilas + unions of a district |
| `GET` | `/api/unions/:districtId/:upazilaId` | Get union names of a specific upazila |

#### Union Data Structure

```json
{
  "id": "1",
  "name": "কুষ্টিয়া",
  "upazilas": [
    {
      "id": "1",
      "name": "কুমারখালী",
      "unions": ["কয়া", "চরসাদীপুর", "চাঁদপুর", "..."]
    }
  ]
}
```

> **Note:** Union data uses Bengali names for districts, upazilas, and union names.

#### Example

```
GET /api/unions/1
GET /api/unions/1/1
```

---

### Postcodes

Complete post office and postcode data.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/postcodes` | Get all postcodes |
| `GET` | `/api/postcodes?division_id=1` | Filter by division |
| `GET` | `/api/postcodes?district_id=34` | Filter by district |
| `GET` | `/api/postcodes?upazila=Amtali` | Filter by upazila name |
| `GET` | `/api/postcodes?division_id=1&district_id=34` | Combine multiple filters |
| `GET` | `/api/postcodes/:code` | Reverse lookup — find location by postcode |

#### Postcode Object (enriched)

```json
{
  "division_id": "1",
  "district_id": "34",
  "upazila": "Amtali",
  "postOffice": "Amtali",
  "postCode": "8710",
  "division_name": "Barishal",
  "district_name": "Barguna"
}
```

#### Example

```
GET /api/postcodes?district_id=34
GET /api/postcodes/8710
```

---

### Dhaka City

Areas under **Dhaka North** and **Dhaka South** City Corporations.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dhaka-city` | Get all Dhaka city areas |
| `GET` | `/api/dhaka-city?city_corporation=Dhaka North` | Filter by corporation |
| `GET` | `/api/dhaka-city/north` | Shortcut — Dhaka North areas only |
| `GET` | `/api/dhaka-city/south` | Shortcut — Dhaka South areas only |

#### Dhaka City Area Object

```json
{
  "division_id": "3",
  "district_id": "1",
  "city_corporation": "Dhaka North",
  "name": "Gulshan",
  "bn_name": "গুলশান"
}
```

#### Example

```
GET /api/dhaka-city/north
GET /api/dhaka-city?city_corporation=Dhaka South
```

---

### Search

Universal search across **divisions, districts, upazilas, and Dhaka city areas**. Supports both English and Bengali (বাংলা) queries.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/search?q=<query>` | Search all location types |

- Minimum query length: **2 characters**

#### Search Response

```json
{
  "success": true,
  "query": "dhaka",
  "total_results": 5,
  "results": {
    "divisions": { "count": 1, "data": [...] },
    "districts": { "count": 1, "data": [...] },
    "upazilas": { "count": 0, "data": [] },
    "dhaka_city_areas": { "count": 3, "data": [...] }
  }
}
```

#### Example

```
GET /api/search?q=dhaka
GET /api/search?q=ঢাকা
GET /api/search?q=gulshan
```

---

## Data Hierarchy

```
Bangladesh
├── Division (বিভাগ) — 8 divisions
│   ├── District (জেলা) — 64 districts
│   │   ├── Upazila (উপজেলা) — 512 upazilas/thanas
│   │   │   └── Union (ইউনিয়ন) — 4,500+ unions
│   │   └── Post Office / Postcode
│   └── City Corporation (সিটি কর্পোরেশন)
│       └── Area / Ward
```

### ID Relationships

| Entity | Parent Reference |
|--------|-----------------|
| District | `division_id` → Division `id` |
| Upazila | `district_id` → District `id` |
| Postcode | `division_id` + `district_id` |
| Dhaka City | `division_id` + `district_id` |

---

## Error Handling

| HTTP Code | Meaning |
|-----------|---------|
| `200` | Success |
| `400` | Bad Request (e.g., missing or short search query) |
| `404` | Resource not found |
| `500` | Internal Server Error |

---

## Examples (cURL)

### Get all divisions

```bash
curl http://localhost:5000/api/divisions
```

### Get districts of Dhaka division

```bash
curl http://localhost:5000/api/divisions/3/districts
```

### Get upazilas of Chattogram district

```bash
curl http://localhost:5000/api/districts/43/upazilas
```

### Find a postcode

```bash
curl http://localhost:5000/api/postcodes/1205
```

### Search in Bengali

```bash
curl "http://localhost:5000/api/search?q=সিলেট"
```

---

## Examples (JavaScript / fetch)

### Get all divisions

```javascript
const res = await fetch("http://localhost:5000/api/divisions");
const { data } = await res.json();
console.log(data); // Array of 8 divisions
```

### Cascading dropdowns (Division → District → Upazila)

```javascript
// Step 1: Load divisions
const divRes = await fetch("/api/divisions");
const { data: divisions } = await divRes.json();

// Step 2: User selects a division (e.g., id = "3" for Dhaka)
const distRes = await fetch("/api/districts?division_id=3");
const { data: districts } = await distRes.json();

// Step 3: User selects a district (e.g., id = "43" for Chattogram)
const upaRes = await fetch("/api/upazilas?district_id=43");
const { data: upazilas } = await upaRes.json();
```

### Search with Bengali text

```javascript
const res = await fetch("/api/search?q=গুলশান");
const { results } = await res.json();
console.log(results.dhaka_city_areas.data);
```

---

## Data Sources

All location data is sourced from the **Government of Bangladesh** administrative boundary definitions and is stored as static JSON files inside the `data/` directory:

| File | Content |
|------|---------|
| `bd-divisions.json` | 8 divisions with lat/long |
| `bd-districts.json` | 64 districts with parent `division_id` and lat/long |
| `bd-upazilas.json` | 512 upazilas/thanas with parent `district_id` |
| `bd-unions.json` | 4,500+ unions grouped by district → upazila |
| `bd-postcodes.json` | Post offices and postcodes with division/district references |
| `dhaka-city.json` | Dhaka North & South City Corporation area names |

---

## License

MIT

---

> **Developed By [Obaidullah Miazi](https://obaidullahmiazi.me)**
