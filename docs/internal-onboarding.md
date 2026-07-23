# wOS Internal Onboarding Guide

Welcome to wOS v1, the WebOvens Client Engineering Operating System. 
This guide will teach you how to operate wOS during client engagements.

## Core Philosophy

wOS is not a project management tool; it is an **Engineering Canvas**. We use it to expose our technical architecture directly to the client, bridging the gap between business discovery and technical execution.

## The Workflow

1. **Workspace Home (`/`)**: This is where you see all active client projects, their health scores, and risk levels. 
2. **Project Command Center**: Select a project to view its command center. This provides a high-level summary of the current phase and assigned actions.
3. **Discovery**: Use this during the first client meeting to capture requirements.
4. **Canvas (The Core)**: This is where you build out the architecture.
   - Add nodes for Database, API, Auth, Front-end, etc.
   - Connect nodes to define relationships and dependencies.
   - The canvas automatically serializes to local JSON (for v1).
5. **AI Copilot**: Once the canvas has nodes, navigate to the AI Copilot. It will read the canvas and the project's discovery notes to generate architectural recommendations, identify missing requirements, and calculate health/risk scores.
6. **Client Airlock**: Once scope is approved, send the client through the Airlock. This gathers final assets and confirms kick-off readiness.

## Working with Local Data

In v1, wOS uses a local JSON database strategy for speed and agility.
All data is stored and seeded from `src/lib/db/seed.json`.
- **To reset data**: Discard changes to `seed.json`.
- **To backup data**: Commit `seed.json` to source control for the specific client project repository, or export the JSON blob.

## Adding Integrations (v2 Prep)
In v1, Integrations (GitHub, Linear, Stripe, Vercel) are visually mocked but architecturally wired via Webhooks (`/api/webhooks/[provider]`). To simulate a webhook, POST to this endpoint and check the logger output.
