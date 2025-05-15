<img src="public/favicon.svg" alt="favicon" width="150"/>

# Krisefikser Frontend  

## Description
Krisefikser is a web application developed by Team 8 as part of the Systemutvikling 2 class. It is designed for desktop and mobile that helps users prepare for crises, from natural disasters to nuclear fallout. It provides guidance on how to prepare for, handle, and recover from emergencies, and includes a map showing current events and key locations. Registered users can create a household, join emergency groups, and share locations with members to improve collective preparedness.

**Team 8:**
- Charlotte Corapi
- Edvard Berdal Eek 
- Elise Gjestad
- Hans Lawrence Pettersen 
- Helene Kjerstad
- Viktor Udnæs
- Ylva Johanne Björnerstedt

## Setup Instructions

### 1. Setup backend

The frontend requires a running backend to work.
See: [backend readme](https://gitlab.stud.idi.ntnu.no/idatt2106_2025_08/backend) for instructions.

### 2. Prerequisites 
- To run the application, you need to have Node.js and npm installed on your machine. You can download them from [Node.js](https://nodejs.org/).
- The application supports both dark and light mode, automatically adapting to the user's browser preferences.
- The application uses location services. These require using either [Google Chrome](https://www.google.com/chrome/) or [Firefox](https://www.mozilla.org/en-US/firefox/new/)


### 3. Clone repository
#### SSH:
    git clone git@gitlab.stud.idi.ntnu.no:idatt2106_2025_08/frontend.git

#### HTTPS:
    git clone https://gitlab.stud.idi.ntnu.no/idatt2106_2025_08/frontend.git

### 4. Run the application
- Navigate to the correct directory:
```bash
cd frontend
```

- Install dependencies:
```bash
npm install
```

- Run as developer on localhost:
```bash
npm run dev
```


The application is now available at [http://localhost:5173/](http://localhost:5173/)

## Testing
The project relies on Vite for unit tests, and Cypress for E2E testing. 
### Unit testing
- Run the unit tests using the command:
```bash
npm run test:unit
```

### E2E testing
The E2E tests require that the backend is running, along with a localhost instance:
- Launch a backend instance:
```bash 
mvn spring-boot:run
```

- Launch a localhost instance:
```bash 
npm run dev
```

- Run e2e tests using the command:
```bash
npm run test:e2e
```

- Alternatively, the e2e tests can be run with Cypress UI:
```bash
npm run test:e2e:dev
```


### Test users
The following test users are available for testing the application.

The different roles given to the user give different access to the application.
- User: Access to the application.
- Admin: Access to edit the map, as well as the features open to the User role.

An owner of a household has access to edit the household, add and remove members and other users, as well as edit the emergency storage of the household and create and edit emergency groups.

| Role  | Email                    | Password   | Owner of household |
|-------|--------------------------|------------|--------------------|
| Admin | greghouse@example.com    | Password1# | Yes                |
| Admin | lisacuddy@example.com    | Password1# | No                 |
| User  | jameswilson@example.com  | Password1# | No                 |
| User  | ericforeman@example.com  | Password1# | Yes                |
| User  | lawkutner@example.com    | Password1# | No                 |

For test admin accounts without real email addresses, a universal key can be used for two-factor authentication:

**6dd374d7-198a-40d5-b363-2c999d747169**

This key can also be used to register new users without requiring email verification.

## Repositories
- [Backend](https://gitlab.stud.idi.ntnu.no/idatt2106_2025_08/backend)
- [Frontend](https://gitlab.stud.idi.ntnu.no/idatt2106_2025_08/frontend)

## Documentation
- Javadoc can be accessed at gitlab pages [here](https://backend-830a89.pages.stud.idi.ntnu.no/javadocs/apidocs/index.html). 
- Frontend test coverage report can be accessed at gitlab pages [here](https://frontend-7928a9.pages.stud.idi.ntnu.no/coverage/index.html).
- The API documentation is generated using Swagger and can be accessed at http://localhost:8080/swagger-ui/index.html when the application is running.



