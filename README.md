## QA Automation Assignment – API Testing

This project contains API automation tests implemented using Playwright with JavaScript.

The APIs are automated based on the assignment requirements using the Reqres API.

## API Setup Details

A new project and collection named 'users' were created in Reqres.  
During project creation, an API key was generated and used for authenticating all API requests in this automation.

## Endpoints Used

Create User (POST):
https://reqres.in/api/collections/users/records

Get User (GET):
https://reqres.in/api/collections/users/records/{id}

Update User (PUT):
https://reqres.in/api/collections/users/records/{id}

## API Key Note

The API key has a limit of 250 requests per day.  
If the limit is exceeded, the API returns a 429 (Too Many Requests) error.  
Please wait for the limit to reset before re-running the tests.

## Test Scenario

1. Create a user
2. Validate the response http status code
3. Fetch and store created userId
4. Get the created user details 
5. validate the created user details
6. Update the user's name
7. Validate the updated response

## Tech Stack

- Playwright
- JavaScript
- Node.js

## How to Run the Tests

Ensure the following are installed on your system:
- Node.js (v16 or later)
- Git

Run the following commands in your terminal:

1. Clone the repository:

```bash
git clone https://github.com/Dharan5547/api-automation-dharineesh.git
cd api-automation-dharineesh
```

2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

4. Run the tests:

```bash
npx playwright test
```