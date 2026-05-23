# Property Listing API

Backend REST API for the Propertist assignment: user auth with JWT, agent property listings, public search/filter, and property enquiries.

## Tech Stack

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT (RS256)

## Prerequisites

- Node.js 18+
- MongoDB running locally or a cloud URI

## Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Configure `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/propertist
JWT_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----"
JWT_PUBLIC_KEY="-----BEGIN RSA PUBLIC KEY-----\n...\n-----END RSA PUBLIC KEY-----"
```

4. Generate keys and print `.env`-ready values:

```bash
node scripts/generateKeys.mjs
```

**Important:** Do not paste PEM as bare multiline in `.env` — dotenv only reads the first line. Use `\n` on one line (in double quotes) or run the script above.

5. Start the server:

```bash
npm run dev
```

API base: `http://localhost:5000/v1`  
Swagger UI: `http://localhost:5000/api-docs` (all endpoints documented)

## User Roles

On signup, choose a role:

- `agent` — create, edit, and delete own property listings
- `home_seeker` — browse listings and submit enquiries (no property CRUD)

## API Endpoints

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/v1/auth/signup` | No | Register (`role`: `agent` or `home_seeker`) |
| POST | `/v1/auth/login` | No | Login, returns JWT |
| GET | `/v1/auth/me` | Bearer | Current user profile |

### Properties

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/v1/properties` | No | List all listings (`location`, `bhk`, `minPrice`, `maxPrice`) |
| GET | `/v1/properties/:id` | No | Property detail |
| GET | `/v1/properties/mine` | Agent | Agent's own listings |
| POST | `/v1/properties` | Agent | Create listing |
| PUT | `/v1/properties/:id` | Agent | Update own listing |
| DELETE | `/v1/properties/:id` | Agent | Delete own listing |

### Enquiries

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/v1/enquiries` | No | Submit enquiry for a property |
| GET | `/v1/enquiries/property/:propertyId` | Agent | List enquiries for own property |

## Postman

Import `postman/Property-Listing-API.postman_collection.json`.

Set collection variable `baseUrl` to `http://localhost:5000` and `token` after login.

## Scripts

- `npm run dev` — development with nodemon
- `npm run build` — compile TypeScript
- `npm start` — run compiled build
