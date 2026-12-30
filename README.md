# AI Engineering and System Design Interactive Courses

This repository contains two interactive learning applications:

- **AI Engineering** — 20 concepts for building AI-powered products.
- **System Design** — 30 system design blueprints for designing scalable systems.

Both applications share the same interactive engine, UI components, routing, quiz, search, progress, and diagram playback behavior. Each course loads its own lessons, modules, diagrams, translations, and original-source references.

## Skills needed to become an AI Engineer

An AI Engineer needs to combine three areas of knowledge:

### 1. AI knowledge

Understand the models and techniques used to build AI-powered products:

- Model types: LLMs, embeddings, rerankers, vision, speech, and multimodal models.
- Tokens, context windows, temperature, prompts, structured outputs, and model limitations.
- Evaluation using metrics, test sets, human evaluation, and hallucination monitoring.
- Data preparation, fine-tuning when appropriate, RAG, vector search, retrieval, and ranking.
- Cost, latency, throughput, model routing, fallbacks, and trade-offs between large and small models.

### 2. Agent knowledge

Understand how AI systems execute multi-step work:

- Agent loops: perception → reasoning → tool use → observation.
- Connecting agents to APIs, databases, search, code execution, and external tools.
- Short-term and long-term memory, planning, state, and context management.
- Tool calling, structured actions, retries, human-in-the-loop workflows, and guardrails.
- Reliability, recovery from tool failures, infinite loops, and long-horizon tasks.

### 3. System Design knowledge

Turn an AI prototype into a reliable production system:

- APIs, queues, caches, databases, object storage, search indexes, and observability.
- Inference, retrieval, orchestration, and background-job paths.
- Scalability, availability, reliability, latency, throughput, and cost.
- Load balancing, rate limiting, retries, timeouts, circuit breakers, idempotency, and graceful degradation.
- Authentication, authorization, data privacy, prompt injection, tool permissions, and audit logs.

These areas are complementary: **AI knowledge** helps choose and operate models effectively, **Agent knowledge** helps models perform complex tasks, and **System Design knowledge** makes the complete solution secure, stable, observable, and scalable in production.

## Supported languages

Both applications support:

- Vietnamese (`vi`) — default
- English (`en`)
- Japanese (`ja`)

## Features

- Interactive SVG diagrams with step-by-step playback.
- Keyboard navigation with arrow keys, `Space` for autoplay, and `Ctrl+K` / `Cmd+K` for search.
- Scenario toggles for important failure states and recovered states.
- Course maps, quizzes, explanations, resources, and original-source references.
- Local progress storage with separate namespaces for each course.
- Light and dark themes.

## Application entries

- `index.html` — AI Engineering application.
- `system-design.html` — System Design application.

The course-specific source is organized under `src/courses/`:

- `src/courses/ai-engineering/`
- `src/courses/system-design/`

## Run locally

Install dependencies:

```bash
npm install
```

Run the AI Engineering application:

```bash
npm run dev
```

Then open:

```text
http://localhost:5173/
```

Run the System Design application:

```bash
npm run dev:system-design
```

This opens:

```text
http://localhost:5173/system-design.html
```

To run both entry points in one Vite server, start `npm run dev`, then open:

- AI Engineering: `http://localhost:5173/`
- System Design: `http://localhost:5173/system-design.html`

## Build for production

```bash
npm run build
npm run preview
```

The production build includes both application entries.

## Course content

### AI Engineering — 20 concepts

The AI Engineering application uses lessons based on [@Av1dlive's original concepts](https://x.com/Av1dlive/status/2136905265006141468).

### System Design — 30 blueprints

The System Design application is based on [@Avishekk_'s 30 system design blueprints](https://x.com/Avishekk_/status/2137572310735589844):

- 6 topics × 5 blueprints.
- Each blueprint uses five interactive stages: requirements and capacity math → write path → read path → bottlenecks → scaling approach.
- Bottleneck and scaled states can be compared directly in the diagram.

Course-specific lessons and diagrams are stored under `src/courses/system-design/`; the shared application engine is under `src/components/`, `src/hooks/`, and `src/course/`.

> This is an unofficial interactive learning project based on the referenced third-party educational content.
