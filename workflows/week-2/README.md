# BeSmart AI Training Project

This repository contains the practical projects completed during the BeSmart AI Automation Training Program.

-----------------------------------------------------------------------------------------------------------------------------------------------------


## Week 2: AI Automation Workflows


### Workflow 1: AI Email Classifier

This workflow automatically analyzes incoming emails, classifies them using AI, assigns a category, determines priority, and adds the appropriate Gmail label.

### Workflow Flow

Gmail Trigger → AI Agent → JavaScript Code → Switch → Gmail Label

### Tools Used

- n8n
- Gmail
- Google Gemini AI
- JavaScript Code Node
- GitHub

### Input Data

The workflow receives email information including:

- Sender
- Subject
- Email content
- Message ID


### Example Gmail Label

``text
Category: Support

Priority: High

Summary:
User is unable to access their account.

Reason:
Technical account access issue requiring support assistance.
Setup Instructions:

1- Import the workflow JSON file into n8n.
2- Connect your Gmail account.
3- Configure the Gmail Trigger to receive new messages.
4- Connect Google Gemini API credentials.
5- Configure the AI Agent prompt for email classification.
6- Use the JavaScript Code node to structure the AI output.
7- Configure Switch rules for each category.
8- Create Gmail labels:

Support
Sales
Complaint
Partnership
Other
9- Connect Gmail Label nodes to each Switch output.
10- Test the workflow with sample emails.
11- Activate the workflow.

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Workflow 2: API Data Pipeline (Fetch → Transform → Database)

This workflow retrieves data from an external API, transforms the received information using JavaScript, and stores the processed data in a PostgreSQL database.

Workflow Flow

API Request → JavaScript Transform → PostgreSQL Database

Tools Used
n8n
API
JavaScript Code Node
PostgreSQL / Supabase
GitHub
Input Data

The API provides structured data including:

ID
Name
Email
Additional information fields
Data Transformation

The Code node is responsible for:

Cleaning incoming data
Selecting required fields
Changing data format
Preparing data before database insertion
Example Database Record
User ID: 1

Name:
Ahmed

Email:
ahmed@example.com

Status:
Active
Setup Instructions:

1- Import the workflow JSON file into n8n.
2- Connect the API source.
3- Configure the API request method and endpoint.
4- Test the API response data.
5- Add the JavaScript Code node for data transformation.
6- Select the required fields from the API response.
7- Create a PostgreSQL database table.
8- Connect Supabase/PostgreSQL credentials in n8n.
9- Configure the Insert Row operation.
10- Map transformed data to database columns.
11- Test the complete pipeline.
12- Verify inserted records in the database.
13- Activate the workflow.

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Workflow 3: PDF Summarization Workflow using AI

This workflow receives PDF files through an n8n form, extracts the text content, summarizes the document using AI, and sends the final summary through email.

Workflow Flow

Form Submission → Extract From File → AI Agent → Gmail

Tools Used
n8n
n8n Form Trigger
Extract From File Node
Google Gemini AI
Gmail
GitHub
Input Data

The workflow receives:

PDF File

The PDF content is extracted into:

Plain Text
AI Summarization

The AI Agent generates:

Summary
Key Points
Important Takeaways
Example Email Output
## Summary

The document explains the main concepts and objectives.

## Key Points

- Main concept 1
- Main concept 2
- Main concept 3

## Important Takeaways

- Important lesson 1
- Important lesson 2
Setup Instructions:

1- Import the workflow JSON file into n8n.
2- Create an n8n Form Trigger.
3- Add a file upload field for PDF documents.
4- Connect the Extract From File node.
5- Configure the operation as Extract From PDF.
6- Connect the AI Agent node.
7- Add the PDF summarization prompt.
8- Connect Google Gemini AI credentials.
9- Configure the Gmail node for sending results.
10- Test the workflow using a PDF file.
11- Verify the generated summary email.
12- Activate the workflow.
