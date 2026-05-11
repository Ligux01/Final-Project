# Study Night Frontend Testing Project

## Overview

This project is based on a prebuilt frontend application called **Study Night**, which is a flashcard tool for creating card sets and studying them.

The main goal of this project was not to build the app from scratch, but to improve it by setting up development tools, fixing formatting/linting issues, writing tests, and preparing the project for production. I worked with tools like **Mocha**, **Cypress**, **Gulp**, and **Parcel** to test and optimize the application.

## What I Worked On

In this project, I worked on:

- Setting up npm and project dependencies
- Configuring ESLint and Prettier
- Fixing linting and formatting issues in selected source files
- Writing unit tests for the shuffle function using Mocha and Chai
- Writing end-to-end tests using Cypress
- Testing navigation between pages
- Testing form behavior for valid and invalid input
- Using Parcel to build and optimize the project
- Using Gulp to automate build and testing tasks

## Technologies Used

- JavaScript
- HTML
- CSS
- Node.js
- npm
- Mocha
- Chai
- Cypress
- Gulp
- Parcel
- ESLint
- Prettier

## Testing

### Unit Testing

I used **Mocha** and **Chai** to test the shuffle function.

The unit test checks that the function changes the order of the items in an array without breaking the array itself.

Example test file:

```text
test/shuffle.js
```
