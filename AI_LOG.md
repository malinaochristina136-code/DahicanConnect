# DahicanConnect - AI Usage Log

## Entry 01 - Project Initialization

Date: December 14, 2026
Member: TINA
Activity: Activity 1
AI Tool: ChatGPT

### Prompt
Help me initialize the DahicanConnect project
and configure the development environment.

### AI Assistance
Provided instructions for checking Node.js, npm,
Git, creating folders, and configuring .gitignore.

### Problem Encountered
PowerShell blocked the npm.ps1 script.
Git also returned a repository error because
the terminal was in the wrong directory.

### Solution
Used Command Prompt for npm and navigated
to the correct project directory.

### Verification
Successfully executed git status inside
C:\DahicanConnect.

### Learning
Learned how to initialize a Git repository,
navigate directories, and exclude sensitive
files using .gitignore.

## Entry - Dynamic Package Listing and Details

**Member:** Tina

**AI Tool:** ChatGPT

**Purpose:**
Develop the package listing and individual
package details interface using vanilla JavaScript.

**AI Assistance:**
ChatGPT suggested HTML, CSS, ES6 modules,
dynamic rendering, search, and category filtering.

**Learning:**
I learned how JavaScript modules share data
between files and how array methods can
generate and filter website content.

**Verification:**
[Record actual testing results and any
modifications made after reviewing the code.]

**Verification:**

Tested the package listing page using Live Server.
All four sample packages were displayed correctly.
Category filtering, search functionality, and package
details navigation were tested successfully.

The page was also checked for mobile responsiveness.
The beginner surfing image was replaced with a more
appropriate image to improve visual presentation.


---

## Activity 2 - Reservation Module Development

**Date:** December 15, 2026
**Contributor:** Erica Nicole Canales
**AI Tool:** ChatGPT
**Branch:** feature/erica-reservations

### Task

Develop a responsive reservation interface for
DahicanConnect with client-side validation,
dynamic package selection, and automatic
price calculation.

### Prompt

Help develop a reservation module using HTML,
CSS, and vanilla JavaScript. Implement ES6
modules, pure functions, form validation,
dynamic booking summaries, and Philippine
currency and date formatting.

### AI Assistance

ChatGPT provided guidance and sample code for:

- Responsive reservation form design.
- Dynamic package selection using URL parameters.
- Automatic calculation of reservation costs.
- Validation of customer information.
- Validation of participant count and schedule.
- Currency formatting using Intl.NumberFormat.
- Date formatting using Intl.DateTimeFormat.
- GitHub branch synchronization.
- Troubleshooting a blank reservation page.

### Implementation

The reservation module includes the following files:

- public/reservation.html
- public/css/reservation.css
- public/js/reservation.js

The module imports package information from
data.js and updates the booking summary
whenever the customer changes the selected
package or reservation details.

### Problem Encountered

The reservation page initially displayed a
blank screen because the local project files
were not properly synchronized with the
remote GitHub branch.

Untracked local reservation files were also
identified during troubleshooting.

### Solution

The local files were temporarily backed up
using Git stash. The latest changes were
then retrieved from the remote feature branch.

After synchronization, the reservation page
displayed correctly through Live Server.

### Testing and Verification

The following tests were reported as passed:

- Automatic package selection.
- Dynamic package image display.
- Philippine currency formatting.
- Reservation page layout.
- Automatic total price calculation.
- Successful form validation.
- Invalid email and contact number validation.
- Past date validation.
- Participant limit validation.
- Mobile responsiveness.

### Learning

This activity demonstrates how HTML, CSS,
and JavaScript work together to create an
interactive reservation module.

It also demonstrates the importance of pure
functions, input validation, ES6 modules,
DOM manipulation, and proper Git branch
management during collaborative development.

### Limitations

The reservation module currently performs
client-side validation only. Reservation
records are not yet permanently stored in
a database, and actual service availability
is not yet verified by a backend server.

### Result

The reservation interface was successfully
displayed and the reported functionality
tests passed. The module is ready for
integration into the main branch after review.


## Activity 3 — MVC Architecture

**Contributor:** Reynand Argallon
**AI Tool:** ChatGPT

### AI Interaction — MVC Architecture Planning

**Prompt:**
How can we restructure DahicanConnect using the
Model-View-Controller architecture with vanilla JavaScript?

**AI Assistance:**
ChatGPT suggested separating data management, user
interface rendering, and application control into
Models, Views, and Controllers.

**Implementation:**
The project was reorganized into models, views,
and controllers directories under public/js.

### AI Interaction — Model Implementation

**Prompt:**
Help implement the package and reservation models
using reusable JavaScript functions.

**AI Assistance:**
ChatGPT provided guidance on package retrieval,
category filtering, currency formatting, reservation
validation, and total price calculation.

**Files:**
- public/js/models/packageModel.js
- public/js/models/reservationModel.js

### AI Interaction — View Implementation

**Prompt:**
How can we separate DOM manipulation and interface
rendering from the application logic?

**AI Assistance:**
ChatGPT suggested reusable functions for displaying
package cards, package details, reservation summaries,
and validation messages.

**Files:**
- public/js/views/packageView.js
- public/js/views/reservationView.js

### AI Interaction — Controller Implementation

**Prompt:**
Help connect the Models and Views through JavaScript
Controllers while maintaining existing functionality.

**AI Assistance:**
ChatGPT provided guidance on handling user events,
retrieving model data, updating the interface, and
processing reservation form submissions.

**Files:**
- public/js/controllers/packageController.js
- public/js/controllers/reservationController.js

### AI Interaction — JavaScript Refactoring

**Prompt:**
How can we refactor the existing JavaScript entry
points to initialize the MVC Controllers?

**AI Assistance:**
ChatGPT suggested using ES6 imports and initialization
functions instead of keeping all application logic
inside the original JavaScript files.

**Files:**
- public/js/packages.js
- public/js/package-details.js
- public/js/reservation.js

### AI Interaction — HTML Integration

**Prompt:**
Verify whether the HTML script tags are compatible
with the MVC architecture.

**AI Assistance:**
ChatGPT reviewed the HTML script tags and confirmed
the use of type="module" for JavaScript entry points
that depend on ES6 imports. It also identified
inconsistent equipment rental navigation links.

**Implementation:**
The script tags were retained, and equipment navigation
links were updated to use category filtering.

### AI Interaction — Debugging Reservation Controller

**Prompt:**
Why is the reservation dropdown empty and why is
the booking summary not updating after MVC refactoring?

**AI Assistance:**
ChatGPT reviewed the browser console error and the
reservation source code. It identified extra return
and closing brace statements in reservationController.js.

**Resolution:**
The duplicate statements were removed. The validation
logic was corrected to handle error messages and null
values returned by the reservation model.

**Verification:**
The corrected controller passed the Node.js syntax
check. The reservation page successfully loaded its
package information after local synchronization.

### AI Interaction — MVC Functionality Testing

**Prompt:**
Provide a testing procedure to verify the reservation
module after correcting the MVC implementation.

**AI Assistance:**
ChatGPT provided test cases for package selection,
automatic price calculation, date and time updates,
form validation, and successful submission messages.

**Result:**
Reservation tests were reported as successful after
the syntax correction and local browser testing.

**Human Verification:**
The team reviewed the AI-generated suggestions,
performed local testing, and corrected identified
errors before preparing the changes for integration.

**Limitations:**
The reservation module is currently a frontend
prototype. Actual database storage, authentication,
and server-side processing will be implemented in
later activities.

---

## Activity 4 — Reservation Form Validation Improvements

**Date:** December 15, 2026  
**Contributor:** Tina  
**AI Tool:** ChatGPT  
**Branch:** `feature/tina-activity4`

### Task

Improve the existing reservation form by implementing clearer client-side validation feedback, inline field error messages, and consistent success and error notifications.

### Prompt

Help review and improve the existing reservation controller, HTML, and CSS. Implement custom validation feedback while preserving the existing reservation functionality, MVC structure, and interface design.

### AI Assistance

ChatGPT reviewed the existing reservation files and identified inconsistencies between the data structure expected by `reservationModel.js` and the information passed by `reservationController.js`.

ChatGPT provided guidance on:

- Implementing custom client-side form validation.
- Displaying inline error messages below invalid fields.
- Highlighting invalid input fields using red borders.
- Improving success and error notification styles.
- Correcting the data structure passed from the controller to the reservation model.
- Preserving automatic package selection and booking summary calculations.
- Maintaining the existing responsive reservation interface.
- Improving the accuracy of reservation submission messages.

### Implementation

The following files were updated:

- `public/reservation.html`
- `public/css/reservation.css`
- `public/js/controllers/reservationController.js`

The reservation form was updated to support custom validation instead of relying entirely on browser-native validation messages.

The CSS was improved to provide visual feedback for invalid fields and form notifications.

The reservation controller was also corrected to pass the expected information to the reservation model, including the selected package, participant count, preferred date, preferred time, and agreement status.

The existing `reservationModel.js` and `reservationView.js` were retained.

### Problem Encountered

The reservation controller initially passed reservation information using property names that did not match the structure expected by `reservationModel.js`.

There was also an inconsistency between the notification classes used by the controller and the CSS styles.

These issues could cause valid reservation information to be rejected or notification styles to display incorrectly.

### Solution

The controller was updated to use the correct property names expected by the reservation model.

The notification classes were also aligned with the existing CSS styles. Additional handling was implemented for invalid schedules and field-level validation feedback.

The successful validation message was clarified to indicate that the reservation is only a frontend demonstration and has not been saved or confirmed.

### Testing and Verification

The following tests were successfully completed using Live Server:

- Empty form validation.
- Invalid email validation.
- Invalid mobile number validation.
- Invalid or past reservation schedule validation.
- Required agreement checkbox validation.
- Automatic package selection.
- Automatic total price calculation.
- Successful reservation details validation.
- Display of appropriate success and error notifications.

All seven reservation testing cases passed.

### Learning

This activity helped improve understanding of client-side validation, DOM manipulation, event handling, and communication between JavaScript controllers and models.

It also demonstrated the importance of maintaining consistent data structures across MVC components and providing clear feedback when users enter invalid information.

### Limitations

The reservation module still performs client-side validation only. Reservation information is not permanently stored in a database, and actual reservation availability and confirmation still require backend integration.

### Result

The reservation form validation improvements were successfully implemented and tested. All seven testing cases passed in the local browser environment. The changes are ready for Git review and preparation for integration.

---

## Activity 4 — Consolidation and Review (MVC clean-up)

**Contributor:** Tina
**AI Tool:** Claude (Anthropic)

### Prompt
Review the whole front end against the Activity 3/4 rules (base View
class, publisher–subscriber, no DOM in logic, no model calls in views,
no stray globals) and fix what you find.

### AI Assistance
Claude audited the code and listed the problems. It then rewrote the
views as classes extending `View`, moved formatting into
`helpers/format.js`, added `model.js` for state and merged the two
validation code paths into `validateReservationFields`.

### Problems found (see documentation, section 6.3)
- `reservationView.js` and `packageView.js` were not used by the
  reservation controller, which edited the DOM itself.
- Views imported `formatPrice` / `formatDate` from the models.
- Validation existed twice (controller and model).
- Prices in the summary used `toFixed`, not `Intl.NumberFormat`.
- `main.js` was loaded as a classic script (global constants).
- Duration was shown as "60" without a unit.

### Verification
Headless-browser run: package list, filter, search, details page,
price recalculation and 6 inline errors on an empty submit all worked.
I ran the site in Live Server on Chrome. The package cards loaded, the filter buttons and the search box worked, and the details page and reservation page showed the right package and price. I also submitted the reservation form empty and saw an error message under each required field.

### What the AI got wrong
First version of the controller read the time label with
`document.querySelector` — DOM code inside a controller. Caught in
review and moved into `ReservationFormView.getValues()`.

---

## Activity 5 — Express server setup

**Contributor:** Reynan
**AI Tool:** Claude (Anthropic)

### Prompt
Our `package.json` was overwritten with the contents of `server.js`
(npm said ENOENT / invalid JSON) and there was a stray file called
`ntent package.json`. Fix it, then set up an Express server (ES modules)
that serves the front end, has a request logger, a 404 handler and an
error handler.

### AI Assistance
Claude wrote a valid `package.json` ("type": "module", start/dev/test
scripts, express), `server.js`, `server/app.js` (`createApp()` so tests can
start it on a random port), the logger, 404, error-handler and
`asyncHandler` middleware, and `tests/server.test.js` (4 tests).

### Decisions we kept
- Middleware order is logger → json → static → routers → API 404 → error
  handler (the error handler must be last).
- The stray `ntent package.json` is simply not committed.

### Verification
`npm test` → 4 passed.
I uploaded the 9 files through the GitHub website and checked them in the
pull request (Files changed tab). I did not run the server on my own
computer. The 4 tests were run by Claude before I uploaded, and Tina will
run npm install and npm test after the merge to confirm.

### What the AI got wrong
`"test": "node --test tests/"` fails on Node 22 (it treats the folder as a
module). Fixed with the glob `tests/*.test.js`.

---

## Activity 5 — Package REST API

**Contributor:** Tina
**AI Tool:** Claude (Anthropic)

### Prompt
Create `server/routes/packages.js` with GET all packages and GET package
by ID, using express.Router, async/await and the right status codes.

### AI Assistance
Claude wrote `server/routes/packages.js`, a small data-access file
`server/store/packages.js` (reads our existing `data.js`, so the route
does not need to change when we add a database), and
`tests/packages.test.js` (4 tests that mount only this router).

### Decisions we kept
- 200 for found, 404 for an unknown ID, 400 for an ID that is not a
  positive whole number.
- Responses always look like `{ success, count?, data }`.

### Verification
`npm test` → 8 passed (4 server + 4 packages).
The router is not mounted yet (Reynan does that in the integration step),
so I could not open /api/packages in the browser. I checked the code in
server/routes/packages.js and the 4 package tests, and they passed with
npm test. I will test it in the browser after step 5.

### What the AI got wrong
Nothing noticed. The only problem I had was PowerShell blocking npm
(execution policy), which I fixed by using npm.cmd.


---

## Activity 5 — Reservation REST API

**Contributor:** Erica
**AI Tool:** Claude (Anthropic)

### Prompt
Create `server/routes/reservations.js` with full CRUD for reservations,
validation of the reservation data, and correct status codes.

### AI Assistance
Claude wrote `server/routes/reservations.js` (GET list, GET one, POST, PUT,
DELETE), an in-memory store `server/store/reservations.js` (data is lost when
the server restarts — the database comes in Activity 6),
`server/validators/reservationValidator.js` and `tests/reservations.test.js`
(6 tests that mount only this router).

### Decisions we kept
- The server re-runs the same business rules as the browser by importing
  `public/js/models/reservationModel.js` (never trust the browser).
- The server calculates `totalPrice`; a price sent by the client is ignored.
- 201 + `Location` on create, 204 on delete, 400 invalid, 404 missing.

### Verification
`npm test` → 14 passed.
I uploaded the 4 files through the GitHub website and checked them in the
pull request (Files changed tab). I did not run the server on my own
computer. The 14 tests were run before upload, and I will run the
reservation requests in requests.http after Reynan mounts the router.

### What the AI got wrong
Nothing noticed.

---

## Activity 5 — Final integration (routes mounted, front end uses fetch)

**Contributor:** Reynan
**AI Tool:** Claude (Anthropic)

### Prompt
Mount the package and reservation routers, test all endpoints together,
write `requests.http`, and make the front-end model load packages and save
reservations through the REST API with fetch.

### AI Assistance
Claude mounted both routers in `server/app.js`, wrote `requests.http`
(success and failure cases), `tests/integration.test.js`, and
`public/js/api.js` (one fetch wrapper). It changed `model.js` to call the
API and the reservation controller to POST the form and show the saved ID
and the server's field errors.

### Decisions we kept
- All server errors are turned into JavaScript errors in `api.js`, so a
  controller only needs one try/catch.
- Package data now comes from `/api/packages`, not `data.js`.

### Verification
`npm test` → 16 passed. A headless browser submitted a valid reservation and
got "Reservation #1 was saved".
I uploaded the 7 files through the GitHub website and checked them in the
pull request. I did not run requests.http or the server on my own computer.
The 16 tests were run before upload; Tina or Erica will run npm test after
the merge to confirm.

### What the AI got wrong
The server names the participant field `participants` but the form
validation uses the key `count`; the first version could not show server
errors under that field. Added alias keys in `ReservationFormView`.


---

## Activity 6 — SQLite database, schema and seed

**Contributor:** Reynan
**AI Tool:** Claude (Anthropic)

### Prompt
Replace the data files with a real database with at least two related
entities, a seed script, and settings kept in `.env`.

### AI Assistance
Claude proposed SQLite through Node's built-in `node:sqlite` because it
needs no separate server and no compiling (its first idea, the
`better-sqlite3` package, tried to build native code and failed on a clean
install). It wrote `server/db.js` (3 tables with foreign keys, a UNIQUE
email, CHECK rules), `server/config.js`, `server/seed.js`, the package and
user data-access files, `.env.example`, and `tests/database.test.js`
(6 tests). Packages now come from the database.

### Decisions we kept
- README listed MySQL; we changed to SQLite and updated the README.
- `PRAGMA foreign_keys = ON`, because SQLite ignores foreign keys otherwise.
- `npm run seed` deletes existing rows first, so it is safe to run again.

### Verification
`npm test` → 22 passed (includes "data survives a restart" and a seed run).
I uploaded the files through the GitHub website. I did not run npm run seed on my own computer. The 22 tests were run before upload.

### What the AI got wrong
Claude first suggested the better-sqlite3 package. On a clean install it
tried to compile native code and the install failed. Claude then switched to
Node's built-in node:sqlite, which needs no compiling (Node 22.13 or newer).
Claude's first test users also had one-letter names, which the API rejects
(names must be at least 2 characters), so the tests failed until the names
were changed.


---

## Activity 6 — Authentication endpoints (bcrypt + JWT) and ownership

**Contributor:** Erica
**AI Tool:** Claude (Anthropic)

### Prompt
Add register and login with hashed passwords, protect the reservation routes
with a token, store reservations in the database, and answer 403 when a user
touches someone else's reservation.

### AI Assistance
Claude wrote `server/routes/auth.js` (register, login, me),
`server/middleware/auth.js` (`requireAuth`, `requireRole`), a database
version of `server/store/reservations.js`, ownership checks and an
admin-only status route in `server/routes/reservations.js`, and
`tests/api.test.js` (12 tests that replace the earlier reservation and
integration tests). It used `bcryptjs` (pure JavaScript, no Windows build
tools) and `jsonwebtoken`.

### Decisions we kept
- The user ID comes from the signed token, never from the request body.
- Login gives the same 401 message for a wrong password and for an unknown
  email, and runs bcrypt in both cases.
- Registration ignores any `role` sent by the client.
- Without `JWT_SECRET` in `.env` the server refuses to start.

### Verification
`npm test` → 26 passed (user A cannot read/edit/delete user B → 403, forged
token → 401, password stored as a bcrypt hash).
I uploaded the files through the GitHub website. I did not create a .env or run requests.http on my own computer. The 26 tests were run before upload; Tina will run npm test after the merge.

### What the AI got wrong
Our own tests registered users named "A", "B", "C", but the API (rightly)
requires a name of at least 2 characters, so three tests failed. The bug
was in the test data, not the server.

---

## Activity 6 — Login, register, My reservations and admin screens

**Contributor:** Tina
**AI Tool:** Claude (Anthropic)

### Prompt
Build the front end for the login system: registration and login pages with
client-side form validation, a header that shows who is signed in, a
reservation form that requires login, a "My reservations" page with cancel,
and an admin page.

### AI Assistance
Claude wrote `AuthFormView`, `NavView`, `ReservationListView`, the
`authController.js` and `reservationListController.js` controllers, the model
functions for login/register/logout/session restore, token handling in
`api.js`, and the CSS for the new pages.

### Decisions we kept
- The token is stored in `localStorage` so `fetch` can send it as
  `Authorization: Bearer`. Downside: JavaScript on the page can read it
  (XSS). We escape all server text with `escapeHtml` to reduce that risk.
- The `?next=` redirect only accepts `page.html` names on our own site.
- Hiding the admin button is only for convenience; the server enforces roles
  with `requireRole('admin')`.

### Verification
`npm test` → 26 passed. Headless browser check by Claude: register →
reserve → see it in My reservations → cancel → sign out → admin login;
a customer opening `admin.html` sees "administrators only".
I created my own .env, ran npm run dev, registered a user, logged in,
made a reservation and saw it on the My reservations page.

### What the AI got wrong
The new pages looked unstyled (no header/footer) because the header CSS lives
in `packages.css`, not `style.css`. Found from a screenshot; fixed by linking
`packages.css` on the new pages.


---

## Activity 1 gap — video element with captions

**Contributor:** Erica
**AI Tool:** Claude (Anthropic)

### Prompt
Check the project against the Activity 1 checklist and fix what is missing.

### AI Assistance
Claude found that no page had a `<video>` or `<audio>` element. It made a
5-second clip from two of our own photos with ffmpeg, a captions file
(`.vtt`) and a `<video controls>` block with a poster on `index.html`.

### Verification
I uploaded the 5 files through the GitHub website. I did not play the
video on my own computer. The clip is a placeholder made from two of our own
photos; we can replace it with our own footage keeping the same file names.

### What the AI got wrong
Nothing wrong yet, but the earlier Activity 1 submission had silently missed
this requirement; it was only found by checking the list line by line.


---

## Documentation draft and README

**Contributor:** Reynan
**AI Tool:** Claude (Anthropic)

### Prompt
Fill in the instructor's project documentation template using the real
code, tests and screenshots, and update the README with setup steps.

### AI Assistance
Claude drafted all 13 sections as a Word file (and a PDF copy), with the
requirements checklists, API table, data model, authentication flow, setup
steps and a review table, and rewrote `README.md`.

### Verification
I uploaded the draft documentation and README through the GitHub website.
The document is still a draft: the red placeholders (names, section, dates,
commit links, screenshots, signatures) still have to be filled in by the
team, and we will rewrite the explanations in our own words before submitting.

### What the AI got wrong
The first draft said the project used `better-sqlite3`; that package would not
install on a clean machine, so the code and the document were changed to
Node's built-in `node:sqlite`.

---

## Activity 2 / 4 follow-up — rules that throw, UI that catches

**Contributor:** Tina
**AI Tool:** Claude (Anthropic)

### Prompt
Check our code against the instructor's rubric. Activity 2 says invalid input
must throw an error and the UI must catch it. Fix what is missing.

### AI Assistance
Claude found that our pure functions in `reservationModel.js` only returned
error objects and never threw. It changed `calculateTotal` to throw a
`TypeError` (bad price) or `RangeError` (bad quantity), added a
`ValidationError` class and `assertValidReservation()` that throws it, and
changed `reservationController.js` to call them inside `try/catch` and show
the message. It also added `tests/reservationModel.test.js` (6 tests).

### Decisions we kept
- `validateReservationFields()` still returns an object, because the Express
  server uses it to build the 400 response. The browser uses the throwing
  version.
- A thrown `ValidationError` carries `errors` (one message per field), so the
  controller can show every field error at once.
- The functions stay pure: no DOM code, no globals.

### Verification
`npm test` -> 32 passed (26 before + 6 new). Claude also checked in a headless
browser: typing 15 participants shows "Participants must be a whole number
from 1 to 10."; submitting an empty form shows the field errors; a valid form
still saves.
I ran npm test and saw 32 passing. I opened the reservation page, typed 15
in Participants and saw the message "Participants must be a whole number
from 1 to 10." I also submitted the empty form and saw the field errors.

### What the AI got wrong
The first version of our Activity 2 code returned error objects and never
threw, so it did not match the rubric even though the form worked. The AI did
not notice this until the rubric was compared with the code line by line.

## Profile and settings pages (customer and admin)

### What I asked
I asked Claude to add a profile page and a settings page that both a customer and an admin can use: edit name and e-mail, and change the password.

### What the AI gave
- Server: PATCH /api/auth/me (name and e-mail, 409 if the e-mail belongs to someone else, a role sent in the body is ignored) and PUT /api/auth/password (needs the current password, new password 8 to 72 characters). Both use requireAuth, so the user ID comes from the token.
- Front end: profile.html and settings.html with a ProfileView and SettingsView (they extend the AuthFormView we already had), a profileController, two model functions, and a "Profile" link in the header.
- 4 new tests in tests/profile.test.js.

### What I checked myself
I ran npm test (36 tests passing), then manually verified the flows: signed in as both a customer and an admin, updated my name on the profile page and saw the "Profile saved." confirmation, and entered an incorrect current password in settings to confirm the error message appeared.

### Kept / Changed / Rejected
Kept. We did not add a phone number or a photo to the profile, because that would need a database change and there was little time.
