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
