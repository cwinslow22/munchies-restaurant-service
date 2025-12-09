# Munchies Restaurant Discovery App

A full-stack Next.js application built for the Eidra Work Test. It features a proxy server to interact with the external Munchies API, an in-memory caching system with TTL, and a responsive frontend following the provided Figma designs.

## Features

- **Proxy Architecture**: All external API calls are routed through `/api/proxy` to secure endpoint interactions.
- **In-Memory Caching**: Implements a 5-minute TTL cache using the global object to maintain state across hot-reloads during development.
- **Dynamic Filtering**: Category chips allow real-time filtering of restaurant results.
- **Responsive Design**: Grid layout uses auto-fit to support desktop and mobile viewports seamlessly.

## Getting Started

### Prerequisites

- Node.js >= 20.9.0 (Required for Next.js)

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Access the application: Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architectural Trade-offs

- **Framework**: Used Next.js (App Router) to consolidate the proxy and frontend into a single deployment unit, accelerating bootstrapping speed under the 2-hour constraint.
- **Caching**: Opted for a Map-based global cache over a solution like Redis for development speed and to avoid external infrastructure requirements during the test.

## Technologies Used

- **Next.js 14** - Full-stack React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **External API** - https://work-test-web-2024-eze6j4scpq-lz.a.run.app/api
