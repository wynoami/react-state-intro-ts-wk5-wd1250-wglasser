🎅 **My project write-up: [Santa's Workshop](./SANTAS_WORKSHOP.md)**

# React State Introduction

## Getting Started

- Run `npm install` to install dependencies
- Run `npm run dev` to start the dev server
- Open `http://localhost:5173` in a browser
- Install [React Developer Tools](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi): this browser extension makes inspecting react components easier.


### Important Files/Folders

- `index.html`: This is the html file that appears when the dev server starts up.
- `src`: All typescript/tsx code goes in this directory
- `src/assets`: Any static assets such as images that are loaded through the typescript files goes here.
- `src/app.tsx`: The is the main app component for the entire app.

### Important Commands

- `npm run dev`: Starts dev server with Hot Module Reloading on port 5173. Anytime a file changes, the changes will automatocally be reflected in the browser
- `npm run lint`: Run the lint checker with eslint to check for known linting issues
- `npm run format`: Run prettier to automatically reformat files

# Project Overview

This is a basic introduction to state management in react utilizing react’s built in state management methods.

You will be building a school course directory. By the end of the project, the course directory should be able to load courses from an API. The tables should be searchable, sortable, and support pagination. Users should have the ability to enroll and drop courses.

**See the Live Demo link in Blackboard for a look at the final product!**

# Instructions

You will be using Typescript, not Javascript for this assignment. 

### Step 1 - Set up
- Run `npm install` to install dependencies
- Run `npm run dev` to start the dev server
- Open `http://localhost:5173` in a browser
- Read through the README and familiarize yourself with the files in starter code.
- Inspect the app in the browser with the react developer tools.

### Step 2 - Fetch Data with API
* In `src/SchoolCatalog.tsx`, load data from the API.
* Fetch data from `/api/courses.json` (Data must be loaded using [fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API))
* Utilize the `useEffect` hook and `fetch` to fetch data when the component first renders.
* Render a row in the table for each object returned
  * All table row data should be populated from the API using fetch and the useEffect hook.
  * Note: Your data will look slightly different from the demo site provided. The demo site shows a "Total Clock Hours" column, this has been replaced with "Prerequisites".

### Step 3 - Filtering
* Typing in the search input field should filter the table rows to only show rows that contain the text in the search field. 
* Filtering should happen in real time as the user types and should not require pressing a button or enter.
* Filter value should only be compared to Course Number and Course Name column values. You do not need to filter by any of the other column values.
* The filtering should be case insensitive.
* You will need to utilize the `useState` hook to keep track of the search input value and the update which rows render in the table based on that value.
  
### Step 4 - Sorting
* Make the table in `src/SchoolCatalog.tsx` sortable.
* Clicking the column heading should sort the rows by that column in ascending order.
* Clicking the same column a second time should change the ordering to descending order.
* You will need to utilize state hooks to keep track of which column the data is sorted by and the sort direction.
  
### Step 5 - Pagination
* Limit the data shown in the table to 5 rows at a time
* Clicking the Next button should change the table to show the next 5 results.
* Clicking the Previous button should change the table to show the previous 5 results.
* Disable the next button if on the first page of results.
* Disable the previous button if on the last page of results.
* You will need to utilize the state hook to keep track of which page you are on.
  
### Step 6 - Enroll/Drop Course

**Enroll in Course:**
* Create a context provider in the App component that tracks enrolled courses.
* When a user clicks the enroll button, that course should be added to the enrolled courses in the context.
* Enrolled courses shoulds show in the class schedule table

**Drop Course:**
* When a user clicks the drop button, that course should be removed from the enrolled courses in the context.
* The course should no longer appear in the class schedule table

**Course Count:**
* The course count in the header should reflect the correct number of courses in the class schedule table.
  
### Step 7 - Deploy Application

* Deploy application to netlify
* Optional: change site name to:  "atlas-react-state-\[FIRST-INITIAL]\[LAST-NAME]"
* Copy the url and paste it into the input field in Blackboard.
* App should be accessible from url provided and meets all project requirements.

# Submission

Check in your code to GitHub and submit the live link to Blackboard! Be sure to check that all features work on the Netlify app before submitting! Hint: turn off your dev server when checking the Netlify link!
