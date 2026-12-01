# StudySpace

StudySpace is a student-built website for planning study sessions, organising tasks and deadlines, and tracking study progress.

[Open StudySpace on GitHub Pages](https://conormccarthy2.github.io/Study-Space/)

## Features

| Page | What it does |
| --- | --- |
| [Dashboard](dashboard.html) | See your study activity and completed tasks for the current week. |
| [Focus timer](timer.html) | Work through timed focus sessions and breaks. |
| [To-do list](todo.html) | Add study tasks and mark them as complete. |
| [Reminders](reminders.html) | Keep track of upcoming work by adding reminders with due dates. |
| [Session history](session-history.html) | Review your previous timer runs. |
| [Study tips](study-tips.html), [Reviews](reviews.html), and [Contact](contact.html) | Browse study advice, read reviews, and find the contact page. |
| [Home](index.html) and [Team](team.html) | Open the study tools and meet the people who built them. |

## Run locally

Clone the repository and start a local web server. The example below uses Python 3.

```bash
git clone https://github.com/Conormccarthy2/Study-Space.git
cd Study-Space
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000) in your browser.

StudySpace uses HTML, CSS, and JavaScript. The study tools save tasks, reminders, and session history in browser storage, so saved data is specific to the browser and site address you use.

## Team contributions

- **Conor McCarthy** created the shared site styling and wrote the HTML and JavaScript for the Dashboard, Focus Timer, To-do List, Reminders, and Session History.
- **Tosia (Antonina Brychcy)** built and styled the Home and Team pages.
- **Will (William Downey)** built and styled the Contact, Study Tips, and Reviews pages.
