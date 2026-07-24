RAG Policy Assistant 

A basic Retrieval-Augmented Generation (RAG) system that allows users to ask questions about company policy documents and retrieve accurate answers from PDF files.

This project demonstrates a complete RAG pipeline, including document processing, text chunking, embeddings generation, vector storage, retrieval, and answer handling.

Project Overview

This project builds a policy assistant using RAG (Retrieval-Augmented Generation).

The system processes company policy documents and allows users to ask questions. It searches the relevant information from the document and returns accurate answers.

The workflow includes:

Loading PDF documents
Extracting text from documents
Splitting text into smaller chunks
Creating text embeddings
Storing vectors in a vector database
Searching relevant information
Returning answers through an API endpoint
RAG Architecture

User Question

↓

Create Query Embedding

↓

Vector Database (LanceDB)

↓

Retrieve Relevant Chunks

↓

Context Processing

↓

Answer Generation / Fallback Logic

↓

API Response

Technologies Used
Node.js
Express.js
Google Gemini Embeddings
LanceDB Vector Database
PDF Parse
REST API
Thunder Client for API Testing
Project Structure

rag-policy-assistant/

documents/

company-policy.pdf

src/

ingest.js
chunker.js
embeddings.js
vectorDB.js
rag.js
server.js
package.json
package-lock.json
README.md
How It Works
1. PDF Loading

The system reads the company policy PDF document and extracts the text content using PDF parsing.

2. Text Chunking

The extracted text is divided into smaller chunks.

Chunking improves retrieval accuracy because the system searches smaller relevant sections instead of the entire document.

3. Embeddings Generation

Each text chunk is converted into a vector representation using Gemini Embeddings.

These vectors represent the semantic meaning of the text.

4. Vector Database Storage

The generated embeddings are stored in LanceDB.

LanceDB is used to perform similarity search and retrieve the most relevant document chunks.

5. Retrieval Process

When a user asks a question:

The question is converted into an embedding vector.
The system searches the vector database.
The most relevant chunks are retrieved.
The retrieved information is used to generate the answer.
6. Answer Handling

The system attempts to generate answers using an LLM.

If the generation model is unavailable, the system uses fallback logic to extract the answer directly from the retrieved document chunks.

This ensures the API remains functional.

API Documentation
Endpoint

POST /ask

Request Example

{
"question": "How many annual leave days do employees get?"
}

Response Example

{
"answer": "Employees are entitled to 21 days of annual leave every year.",
"source": {
"document": "company-policy.pdf"
}
}

Installation
1. Clone Repository

git clone <repository-url>

2. Install Dependencies

npm install

3. Environment Variables

Create a .env file:

GEMINI_API_KEY=your_api_key

4. Process Documents

Generate embeddings and store vectors:

node src/ingest.js

5. Start Server

Run the API:

node src/server.js

The server will run on:

http://localhost:3000

Testing

The API was tested using Thunder Client.

Test questions:

How many annual leave days do employees get?
How many sick leave days are allowed per year?
Can employees work remotely?
What are the working hours?

All test cases returned correct results.

Compliance Considerations (PDPL)

The project follows basic data protection practices:

No personal user data is stored.
API keys are stored using environment variables.
Documents should have controlled access.
Sensitive information should be protected according to data protection requirements.
Current Features

PDF document processing

Text chunking

Embedding generation

Vector database storage

Similarity search

RAG retrieval pipeline

REST API endpoint

Thunder Client testing

Fallback answer handling
