# System Design

**Project:** Enterprise Agentic RAGChat  
**Version:** 0.1  
**Status:** In progress

## 1. Architecture Objective

Design an enterprise conversational AI platform based on a
**Modular Monolith Architecture with Serverless Deployment**,
combining custom RAG, controlled agentic workflows and
human interaction.

The architecture adopts standardized interfaces and
interchangeable providers to ensure extensibility and
reduce vendor dependency.

The system combines:

- Modular Monolith Architecture
- Layered Architecture
- Plugin Architecture
- Serverless Deployment

## 2. Technology Stack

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

## 3. System Architecture

The system is organized into five logical layers.

### 3.1 Presentation Layer

- Customer Chat
- Operator Dashboard
- Shared Inbox Interface
- Analytics Dashboard
- Live Logs Interface
- Plugin Manager Interface

### 3.2 API Layer

- Netlify Functions
- API endpoints
- Incoming messaging webhooks
- Request validation
- Response handling

### 3.3 Application Layer

- Agentic Orchestrator
- Custom RAG Engine
- Multilingual Processing
- Conversation Management
- Human Handover
- Tool Calling
- Voice AI
- Plugin Manager
- Skill Manager

### 3.4 Data Layer

- Knowledge Base
- Document Indexing
- Embedding Storage
- Web Crawler
- Supabase Integration

Supabase provides persistent storage for conversations,
messages, support tickets and operational data.

### 3.5 Provider Layer

External services are integrated through standardized
interfaces and provider-specific implementations.

### 3.6 Plugin Architecture

The Plugin Manager handles plugin registration,
configuration, loading and execution.

| Plugin Category | Example Implementations |
|---|---|
| Messaging Channels | Web Chat, Telegram, WhatsApp |
| LLM Providers | OpenAI, Anthropic |
| Embedding Providers | OpenAI, Cohere |
| Speech-to-Text | Whisper, Deepgram |
| Text-to-Speech | OpenAI, ElevenLabs |
| Retrieval Providers | Local Vector Search, Qdrant |
| Agentic Tools | CRM, Web Search, External APIs |
| Knowledge Sources | Website, PDF, CSV, API |

Release 1 will implement interchangeable LLM providers
and messaging channel plugins.

Additional plugins will be introduced incrementally.

Supabase remains the designated persistent storage
provider and is not interchangeable.

### 3.7 Cross-Cutting Components

**Observability**

- Analytics
- Live Logs
- Token consumption
- API cost monitoring
- Response latency
- Error tracking

**Security**

- Access control
- Request validation
- Rate limiting
- AI guardrails
- Secure credential management

**Testing and Evaluation**

- Unit testing
- Integration testing
- RAG evaluation
- Plugin testing
- Load testing
- Comparative benchmarking with and without skills

## 4. Data Flow

### 4.1 Customer Interaction

```text
Customer (Web Chat / Telegram)
              |
              v
         API Layer
              |
              v
    Conversation Management
              |
              v
     Agentic Orchestrator
              |
              v
         RAG Engine
              |
              v
       Knowledge Base
              |
              v
     Retrieved Context
              |
              v
       LLM Interface
              |
              v
     Selected LLM Plugin
              |
              v
    Response with Citations
              |
              v
    Conversation Management
              |
              v
      Messaging Channel
              |
              v
           Customer
```

The orchestrator can perform additional retrieval,
request clarification, execute approved tools or
initiate human handover when necessary.

### 4.2 Human Handover

```text
Customer Request
       |
       v
Agentic Orchestrator
       |
       v
Human Handover
       |
       v
Conversation Management
       |
       v
Shared Inbox
       |
       v
Human Operator
       |
       v
Messaging Channel
       |
       v
Customer
```

During human handover, automated AI responses are
suspended for the affected conversation.

### 4.3 Plugin Execution

```text
Application Module
        |
        v
Standardized Interface
        |
        v
Plugin Manager
        |
        v
Selected Plugin
        |
        v
External Provider API
```

Provider selection is configuration-driven.

New providers can be introduced without modifying
the core application logic.

### 4.4 Knowledge Ingestion

```text
Knowledge Sources
        |
        v
Document Processing
        |
        v
Text Chunking
        |
        v
Embedding Generation
        |
        v
Knowledge Base / Index
        |
        v
Retrieval Engine
```

### 4.5 Persistence and Observability

Conversation events and operational data are
persisted through the Data Layer.

Application and provider events generate real
logs and metrics for the Operator Dashboard.

## 5. Repository Structure

Proposed initial repository structure:

```text
enterprise-agentic-ragchat/
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- hooks/
|   |   |-- types/
|
|-- backend/
|   |-- src/
|   |   |-- application/
|   |   |   |-- orchestration/
|   |   |   |-- rag/
|   |   |   |-- conversations/
|   |   |   |-- multilingual/
|   |   |   |-- voice/
|   |   |   |-- tools/
|   |   |   |-- skills/
|   |   |
|   |   |-- data/
|   |   |   |-- knowledge/
|   |   |   |-- storage/
|   |   |   |-- crawler/
|   |   |
|   |   |-- plugins/
|   |   |   |-- registry/
|   |   |   |-- interfaces/
|   |   |   |-- llm/
|   |   |   |-- embeddings/
|   |   |   |-- messaging/
|   |   |   |-- stt/
|   |   |   |-- tts/
|   |   |   |-- retrieval/
|   |   |   |-- tools/
|   |   |   |-- knowledge/
|   |   |
|   |   |-- observability/
|   |   |-- security/
|   |   |-- config/
|
|-- netlify/
|   |-- functions/
|
|-- knowledge-base/
|   |-- documents/
|   |-- chunks/
|   |-- embeddings/
|
|-- tests/
|   |-- unit/
|   |-- integration/
|   |-- evaluation/
|   |-- load/
|
|-- docs/
|   |-- system-design.md
|   |-- adr/
|
|-- netlify.toml
|-- package.json
|-- .env.example
|-- .gitignore
|-- README.md
```

Directories and files will be introduced incrementally
as their corresponding modules are implemented.

## 6. Implementation Strategy

The platform will be built from scratch to ensure full
understanding of architectural decisions, component
interactions and implementation choices.

Development follows an iterative engineering cycle:

**Concept → Design → Build → Commit → Deploy → Experiment → Evaluate**

Incremental Netlify deployments will enable continuous
online testing throughout development.

Implementation is divided into two releases:

### Release 1 — Core Enterprise Demo (v0.1.0)

- Frontend and backend foundation
- Custom multilingual RAG
- Source citations
- Controlled agentic workflows
- Agentic tool calling
- Interchangeable LLM plugins
- Web Chat and Telegram messaging plugins
- Supabase integration
- Shared Inbox
- Human Handover
- Bidirectional messaging
- Basic analytics and Live Logs
- Basic security and testing

### Release 2 — Enterprise Extension (v0.2.0)

- Plugin Manager Interface
- Additional provider plugins
- Speech-to-Text
- Text-to-Speech
- Web Crawler
- Skill Management
- Skill Evaluation and Benchmarking
- Advanced analytics
- Advanced security and guardrails
- Load testing

## 7. Architecture Decision Records

Architectural decisions will be documented and evaluated
through experimentation, testing and performance measurements.

Architecture Decision Records (ADRs) will be maintained
in the docs/adr/ directory.

The System Design will evolve incrementally based on
implementation experience and evaluation results.
