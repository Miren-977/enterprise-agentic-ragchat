# Enterprise Agentic RAGChat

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

## Architecture

**Modular Monolith Architecture with Serverless Deployment**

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
              Provider Layer
                     |
    +----------------+----------------+
    |                |                |
Foundation        Voice AI        Persistent
  Model           STT / TTS        Storage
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

German, English, Italian, French, Spanish, Portuguese, Albanian, Georgian, Greek, Polish, Czech, Ukrainian, Arabic, Armenian, Bengali, Chinese, Dari, Persian, Russian and Turkish.

Language quality and voice support will be evaluated individually.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Backend | Node.js + TypeScript |
| Serverless Infrastructure | Netlify Functions |
| AI Orchestration | LangGraph.js |
| RAG Framework | LangChain.js |
| AI Provider | OpenAI API |
| Retrieval | Custom RAG Engine |
| Voice AI | STT / TTS APIs |
| Knowledge Base | Repository-based documents and embeddings |
| Persistent Storage | Netlify Blobs or Supabase (to be evaluated) |
| Messaging Channel | Web Chat (extensible to external channels) |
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

The public demo will use fictional insurance-related knowledge documents to demonstrate multilingual customer support, agentic retrieval, voice interaction and human handover.

The demonstration interface will include:

- Customer Chat
- Operator Dashboard
- Shared Inbox
- Analytics
- Live Logs

This is an independent technical demonstration and is not affiliated with any insurance company or conversational AI vendor.

## Development Methodology

Each development module follows an iterative engineering cycle:

**Concept → Design → Build → Experiment → Evaluate → Commit**

Architectural alternatives will be compared through experimentation, testing and performance measurements.

Development progress and architectural decisions will be documented through incremental Git commits.

## Development Roadmap

## Development Roadmap

- [x] Repository initialization
- [ ] System design
- [ ] Frontend and backend foundation
- [ ] Initial Netlify deployment
- [ ] Customer chat interface
- [ ] Knowledge base
- [ ] Custom RAG engine
- [ ] Source citations
- [ ] Controlled agentic retrieval
- [ ] Agentic tool calling
- [ ] Multilingual processing
- [ ] Speech-to-Text
- [ ] Text-to-Speech
- [ ] Shared Inbox
- [ ] Human Handover
- [ ] Bidirectional messaging
- [ ] Analytics dashboard
- [ ] Live Logs
- [ ] Web crawler
- [ ] Security and guardrails
- [ ] Load testing
- [ ] Final public demo release

## Technical Documentation

- [System Design](docs/system-design.md)

## Project Status

Under active development.

Currently in the system design and architecture definition phase.

The listed features represent the planned implementation scope.

## Live Demo

Coming soon.

## License

All rights reserved.

No permission is granted to reproduce, redistribute or commercially use this software without prior authorization.
