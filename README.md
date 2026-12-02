# Enterprise Agentic RAGChat

## Live Demo

[Launch Enterprise Agentic RAGChat](https://enterprise-agentic-ragchat.netlify.app)

**Status:** Active development — Work in progress.

The application is continuously updated as new
components and functionalities are implemented.

The current demonstration uses Resonance Rights Agency
(RRA), a fictional music rights and royalty management
company, as its enterprise customer support use case.

**Custom Multilingual Conversational AI & Customer Support Platform**

A proprietary conversational AI platform based on a **Modular Monolith Architecture with Serverless Deployment**, combining Retrieval-Augmented Generation (RAG), controlled agentic behavior, Voice AI and customer support management.

Designed to demonstrate an independent, lightweight alternative to enterprise conversational AI platforms.

The architecture adopts standardized interfaces and interchangeable providers to ensure extensibility and reduce vendor dependency.

## Core Features

- Multilingual RAG supporting 20 languages
- Controlled agentic retrieval and tool calling
- Web crawling and document indexing
- Knowledge-grounded responses with source citations
- Speech-to-Text (STT)
- Text-to-Speech (TTS)
- Shared Inbox
- Human Handover
- Customer and Operator interfaces
- Bidirectional customer-operator communication
- Analytics and Live Logs
- Token consumption and cost monitoring
- Performance and load testing
- Security and guardrails
- Extensible messaging channels
- Plugin architecture with interchangeable LLM and messaging providers
- Skill Management and comparative benchmarking

## Architecture

**Modular Monolith Architecture with Serverless Deployment**

The system combines:

- Modular Monolith Architecture
- Layered Architecture
- Plugin Architecture
- Serverless Deployment

Preliminary high-level architecture:

```text
Customer Interface         Operator Dashboard
        |                          |
        +------------+-------------+
                     |
                     v
            Netlify Functions
                     |
                     v
            Application Layer
                     |
    +----------------+----------------+
    |                |                |
Agentic RAG      Conversation     Observability
   Engine         Management         Layer
    |                |                |
    +-- LangGraph    +-- Shared Inbox +-- Analytics
    +-- LangChain    +-- Handover     +-- Live Logs
    +-- Retrieval    +-- Messaging    +-- Latency
    +-- Tool Calling                  +-- Token Usage
    +-- Citations                     +-- API Costs
                     |
                     v
              Plugin Manager
                     |
                     v
              Provider Layer
                     |
    +----------------+----------------+
    |                |                |
Foundation        Voice AI        Messaging
  Models          STT / TTS        Channels
    |                |                |
    +-- OpenAI       +-- STT          +-- Web Chat
    +-- Anthropic    +-- TTS          +-- Telegram

              Data Layer
                   |
    +--------------+--------------+
    |              |              |
Knowledge       Supabase         Web
  Base           Storage        Crawler
```

The detailed architecture, component interactions and data flows are documented in [System Design](docs/system-design.md) as the project evolves.

## Controlled Agentic Behavior

The system is designed to operate within predefined boundaries.

The AI can:

- Select relevant knowledge sources
- Perform additional retrieval when necessary
- Request clarification
- Identify requests requiring human assistance
- Create support tickets through tool calling
- Escalate conversations to human operators

Agentic decisions are orchestrated through LangGraph and governed by application-level policies and guardrails.

Autonomous access to sensitive business systems, financial transactions and contractual modifications is outside the scope of this project.

## Supported Languages

German, English, Italian, French, Spanish, Portuguese,
Turkish, Hebrew, Arabic, Russian, Ukrainian, Chinese,
Japanese, Korean, Hindi, Polish, Dutch, Greek, Swedish
and Romanian.

Language quality and voice support will be evaluated individually.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Backend | Node.js + TypeScript |
| Serverless Infrastructure | Netlify Functions |
| AI Orchestration | LangGraph.js |
| RAG Framework | LangChain.js |
| AI Providers | OpenAI / Anthropic (interchangeable) |
| Retrieval | Custom RAG Engine |
| Voice AI | STT / TTS APIs |
| Knowledge Base | Repository-based documents and embeddings |
| Persistent Storage | Supabase |
| Messaging Channels | Web Chat / Telegram (plugin-based) |
| Web Crawler | Custom Implementation |
| Analytics | Custom Dashboard |
| Version Control | GitHub |
| Deployment | Netlify |

## Operator Dashboard

The demonstration environment will expose:

- Conversation activity
- Retrieved documents
- Agent tool calls
- Support tickets
- Human handover events
- Bidirectional customer-operator messaging
- Response latency
- Token consumption
- Estimated API costs
- Error logs

Live Logs will reflect actual backend events rather than simulated activity.

Technical logs are exposed for evaluation purposes only.

In a production environment, operator dashboards and technical logs must be restricted to authorized personnel.

## Enterprise Design Principles

- Source code ownership
- Modular Monolith Architecture
- Layered Architecture
- Plugin Architecture
- Standardized interfaces
- Interchangeable service providers
- Extensible messaging channels
- Foundation model flexibility
- Infrastructure portability
- Controlled AI autonomy
- Knowledge-grounded responses
- Transparent operational costs
- Minimal infrastructure dependencies
- No mandatory application-level SaaS subscription

## Demonstration

The public demo will use fictional knowledge documents related to music rights and royalty management to demonstrate multilingual customer support, agentic retrieval, multichannel messaging, voice interaction and human handover.

The demonstration interface will include:

- Customer Chat
- Operator Dashboard
- Shared Inbox
- Analytics
- Live Logs
- Plugin Manager

This is an independent technical demonstration and is not affiliated with any insurance company or conversational AI vendor.

## Development Methodology

Each development module follows an iterative engineering cycle:

**Concept → Design → Build → Commit → Deploy → Experiment → Evaluate**

Architectural alternatives will be compared through experimentation, testing and performance measurements.

Development progress and architectural decisions will be documented through incremental Git commits.

Incremental Netlify deployments will enable continuous online testing and evaluation throughout development.

## Development Roadmap

### Release 1 — Core Enterprise Demo (v0.1.0)

- [x] Repository initialization
- [x] System design
- [x] Frontend and backend foundation
- [x] Initial Netlify deployment
- [x] Customer chat interface
- [x] Knowledge base
- [x] Custom RAG engine
- [x] Source citations
- [x] Controlled agentic retrieval
- [x] Agentic tool calling + Web-Augmented RAG
- [x] Multilingual Validation & Testing
- [ ] Plugin architecture
- [ ] LLM provider switching (GPT / Claude)
- [ ] Supabase integration
- [ ] Shared Inbox
- [ ] Human Handover
- [ ] Messaging plugins (Web Chat / Telegram)
- [ ] Bidirectional messaging
- [ ] Basic analytics and Live Logs
- [ ] Basic security and testing
- [ ] Core demo release

### Release 2 — Enterprise Extension (v0.2.0)

- [ ] Plugin Manager UI
- [ ] Additional provider plugins
- [ ] Speech-to-Text
- [ ] Text-to-Speech
- [ ] Web crawler
- [ ] Skill Management
- [ ] Skill Evaluation & Benchmarking
- [ ] Advanced analytics dashboard
- [ ] Advanced security and guardrails
- [ ] Load testing
- [ ] Final public demo release

## Technical Documentation

- [System Design](docs/system-design.md)

## Project Status

Under active development.

Currently in the system design and architecture definition phase.

The listed features represent the planned implementation scope, organized into two incremental releases.

## Live Demo

Coming soon.

## License

All rights reserved.

No permission is granted to reproduce, redistribute or commercially use this software without prior authorization.
