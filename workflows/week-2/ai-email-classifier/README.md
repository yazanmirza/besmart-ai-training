# AI Email Classifier Automation

## Overview
An AI-powered email classification workflow built using n8n and Google Gemini.

The workflow automatically analyzes incoming Gmail messages, classifies them, and applies the correct Gmail label.

## Workflow Flow

Gmail Trigger
↓
AI Agent (Gemini)
↓
Code Node (JSON Parsing)
↓
Switch Node (Routing)
↓
Gmail Add Label


## Categories

- Support
- Sales
- Complaint
- Partnership
- Other


## Tools Used

- n8n
- Gmail API
- Google Gemini AI
- JavaScript Code Node


## Features

Automatic email analysis  
AI-based classification  
Priority detection  
Automatic Gmail labeling  
Workflow routing


## Example

Input:

Subject:
Cannot login to my account

Output:

Category:
Support

Priority:
High

Action:
Added Support label in Gmail
