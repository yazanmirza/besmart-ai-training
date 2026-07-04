# BeSmart AI Training Project

This repository contains the practical projects completed during the BeSmart AI Automation Training Program.

-----------------------------------------------------------------------------------------------------------------------------------------------------


## Week 1: n8n Workflows

### Workflow 1: Google Sheets to Slack Alert

This workflow monitors a Google Sheet and automatically sends a Slack notification whenever a new row is added.

### Workflow Flow

Google Sheets Trigger → Slack Message

### Tools Used

- n8n
- Google Sheets
- Slack
- GitHub

### Input Data

The Google Sheet contains the following columns:

- Name
- Email
- Status

### Example Slack Message

```text
There is new customer 

Name: Ahmed
Email: ahmed@example.com
Status: Active

### Setup Instructions:
1-Import the workflow JSON file into n8n.
2-Connect your Google Sheets account.
3-Select the required spreadsheet and sheet.
4-Configure the trigger to detect newly added rows.
5-Connect your Slack account.
6-Select the Slack channel.
7-Test the workflow.
8-Activate the workflow.

-----------------------------------------------------------------------------------------------------------------------------------------------------

### Workflow 2: Webhook to Notion Storage

This workflow receives JSON data through an n8n Webhook, organizes the incoming fields, and automatically creates a new record in a Notion database.

### Workflow Flow

Hoppscotch → Webhook Trigger → Edit Fields → Notion Database

### Tools Used

- n8n
- Hoppscotch
- Notion
- GitHub

### Input Data

The Webhook receives the following fields:

- name
- email
- message
- createdAt

### Example Notion Record

```text
Name: Ahmed
Email: ahmed@example.com
Message: Interested in AI automation
Created At: July 4, 2026

### Setup Instructions:
1-Import the workflow JSON file into n8n.
2-Create a Notion database with Name, Email, Message, and Created At properties.
3-Create a Notion integration and connect it to the database.
4-Add the Notion integration token to n8n credentials.
5-Configure the Webhook node to receive POST requests.
6-Use the Edit Fields node to organize the incoming data.
7-Connect the Notion node and select the required database.
8-Map each incoming field to the matching Notion property.
9-Send test JSON data through Hoppscotch.
10-Confirm that a new record appears in Notion.
11-Activate the workflow.

-----------------------------------------------------------------------------------------------------------------------------------------------------

### Workflow 3: Daily Cron to Email Summary

This workflow runs automatically every day, reads customer data from Google Sheets, calculates a summary, and sends the result by email through Gmail.

### Workflow Flow

Schedule Trigger → Google Sheets → Code → Gmail

### Tools Used

- n8n
- Google Sheets
- JavaScript Code Node
- Gmail
- GitHub

### Input Data

The Google Sheet contains the following columns:

- Name
- Email
- Status

### Summary Calculations

The Code node calculates:

- Total records
- Active customers
- Inactive customers

### Example Email Summary

```text
Daily Customer Summary

Total records: 4
Active customers: 3
Inactive customers: 1

### Setup Instructions

1. Connect the Schedule Trigger to run once every day.
2. Set the workflow timezone to Asia/Riyadh.
3. Connect the Google Sheets account.
4. Select the required spreadsheet and sheet.
5. Use Get Row(s) to read all customer records.
6. Use the Code node in Run Once for All Items mode.
7. Calculate total, active, and inactive customers.
8. Connect the Gmail account.
9. Enter the recipient email address.
10. Set the email subject to Daily Customer Summary.
11. Use {{ $json.summary }} as the email message.
12. Test the complete workflow.
13. Publish the workflow.
