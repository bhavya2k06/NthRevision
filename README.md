# NthRevision

A full-stack competitive programming platform that enables users to generate personalized Codeforces virtual contests, evaluate their performance using a Virtual Rating System, organize revision sheets, and save problems directly from Codeforces through a Chrome Extension.


[Live Demo](https://nth-revision.onrender.com)

---

# Overview

NthRevision is built to simplify competitive programming practice by combining contest generation, performance tracking, and revision into a single platform.

Instead of relying on spreadsheets, bookmarks, and notes, users can practice, analyze their performance, and organize important problems in one place.

The platform provides a complete workflow for competitive programmers—from generating a contest to reviewing performance and maintaining revision sheets.

---

# Features

## Virtual Contest Generation

Users can generate personalized Codeforces contests by selecting:

- Contest Name
- Number of Problems
- Rating Range
- Problem Tags
- Contest Duration

Problems are randomly selected from a locally maintained Codeforces problem repository.

---

## Local Problem Repository

Instead of fetching the complete Codeforces problemset every time, the application maintains a local MongoDB repository.

The repository:

- Fetches the complete Codeforces problemset on first use.
- Stores problems locally inside MongoDB.
- Automatically refreshes every 24 hours.
- Generates future contests entirely from the local database.

This significantly reduces unnecessary API requests and improves contest generation speed.

---

## Contest Lifecycle

Each contest follows the complete lifecycle:

- Generate Contest
- Start Contest
- Running Contest
- Automatic Contest Completion
- Contest Evaluation
- Contest Review

The running contest page includes:

- Countdown Timer
- Problem Ratings
- Direct Codeforces Links
- Solved Status
- Resume Support

Problem names remain hidden until the contest starts.

---

## Contest Evaluation

When a contest ends:

- User submissions are fetched using the Codeforces `user.status` API.
- Only accepted submissions made after the contest start time are considered.
- Solved problems are detected automatically.
- Contest statistics are generated.
- Virtual Rating is updated.

Submission matching is optimized using a hash map keyed by `contestId-index`, reducing complexity from **O(P × S)** to **O(P + S)**.

---

## Virtual Rating System

Each completed contest updates:

- Virtual Rating
- Highest Virtual Rating
- Rating Change
- Virtual Performance Rating (VPR)

Users can monitor their improvement through a rating progression graph.

---

## Contest History

Every completed contest is stored permanently.

Each contest displays:

- Problems Solved
- Average Solved Rating
- Rating Change
- Virtual Performance Rating
- Contest Duration
- Completion Date

Users can also open a detailed review page for every contest.

---

## Contest Review

The review page contains:

- Complete Problem List
- Ratings
- Tags
- Solved Status
- Direct Codeforces Links
- Contest Statistics

This helps users analyze their performance after every contest.

---

## Revision Sheets

Revision Sheets allow users to organize important problems.

Each sheet stores:

- Problem Title
- URL
- Platform
- Tags
- Personal Hint

Users can:

- Create Sheets
- Search Problems
- Edit Hints
- Delete Problems
- Add Problems Manually

---

## Chrome Extension

NthRevision includes a Chrome Extension for Codeforces.

While browsing Codeforces, users can save any problem with one click.

The extension automatically extracts:

- Contest ID
- Problem Index
- Problem Title
- Problem URL

and stores the problem inside a selected Revision Sheet.

---

## User Profile

Every profile displays:

- Username
- Verified Codeforces Handle
- Virtual Rating
- Highest Virtual Rating
- Problems Solved
- Contests Played
- Rating Progression Graph

---



# Contest Generation Flow

```text
User
 │
 ▼
Generate Contest
 │
 ▼
Check Local Problem Repository
 │
 ├── Repository Older Than 24 Hours?
 │
 ├── Yes
 │      │
 │      ▼
 │ Refresh Repository
 │
 └── No
 │
 ▼
Filter Problems
(Rating + Tags)
 │
 ▼
Random Sampling
 │
 ▼
Contest Generated
```

---

# Contest Evaluation Flow

```text
Contest Ends
      │
      ▼
Fetch User Submissions
(Codeforces API)
      │
      ▼
Filter Accepted Submissions
      │
      ▼
Hash Map
(contestId-index)
      │
      ▼
Compare Contest Problems
      │
      ▼
Update Solved Status
      │
      ▼
Calculate VPR
      │
      ▼
Update User Rating
      │
      ▼
Store Contest History
```

---

# Tech Stack

## Frontend

- EJS
- Tailwind CSS
- JavaScript
- Chart.js

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JWT
- bcryptjs
- HTTP-only Cookies

## External APIs

- Codeforces API

## Browser

- Chrome Extension API

---

# Project Structure

```text
NthRevision
│
├── controllers
├── middleware
├── models
├── public
├── routes
├── services
├── views
├── extension
├── server.js
├── package.json
└── README.md
```

---

# Database Collections

### User

Stores:

- Username
- Email
- Password
- Codeforces Handle
- Virtual Rating
- Highest Virtual Rating

### Contest

Stores:

- Contest Information
- Problems
- Status
- Start Time
- End Time
- Contest Statistics

### Problem

Stores the cached Codeforces problem repository:

- Contest ID
- Problem Index
- Rating
- Tags
- URL

### CacheInfo

Stores:

- Last Repository Refresh Time

### RevisionSheet

Stores:

- Revision Sheets
- Saved Problems
- Personal Hints

---

# Installation

Clone the repository

```bash
git clone https://github.com/<your-username>/NthRevision.git
```

Move into the project

```bash
cd NthRevision
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=3000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET
```

Run the application

```bash
npm start
```

or

```bash
npm run dev
```

---

# Chrome Extension Setup

1. Open `chrome://extensions`
2. Enable **Developer Mode**
3. Click **Load Unpacked**
4. Select the `extension` folder

---

# Future Improvements

- LeetCode Integration
- AtCoder Integration
- AI Generated Hints
- Contest Recommendations
- Leaderboards
- Dark Mode
- Prevent Previously Assigned Problems
- Team Contests

---

# Author

**Bhavya Rastogi**

B.Tech Computer Science Engineering

Delhi Technological University
