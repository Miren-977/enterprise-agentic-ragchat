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

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Backend | Node.js + TypeScript |
| Serverless Infrastructure | Netlify Functions |
| AI Orchestration | LangGraph.js |
| RAG Framework | LangChain.js |
| AI Provider | OpenAI API |
| **Knowledge Base** | Repository-based documents and embeddings |
| **Persistent Storage** | Netlify Blobs or Supabase (to be evaluated) |
| Version Control | GitHub |
| Deployment | Netlify | 
| Messaging Channel | Web Chat (extensible to external channels) |

## 3. System Architecture

To be defined.

## 4. Data Flow

To be defined.

## 5. Repository Structure

To be defined.

## 6. Implementation Strategy

The platform will be built from scratch to ensure full
understanding of architectural decisions, component
interactions and implementation choices.

## 7. Architecture Decision Records

Architectural decisions will be documented and evaluated through experimentation, testing and performance measurements.
