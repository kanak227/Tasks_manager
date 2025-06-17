# Notes Taking Webapp

A simple web application for creating, viewing, and managing notes, built with Node.js, Express, and EJS. Notes are stored as text files on the server.

## Features

- Create new notes with a title and description.
- View a list of all notes.
- Read the full content of each note.
- Rename existing notes.
- Responsive UI styled with Tailwind CSS.

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** EJS templates, Tailwind CSS (via CDN)
- **Storage:** Filesystem (notes saved as `.txt` files)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:

   ```sh
   cd Tasks_manager
   ```

3. Install dependencies:

   ```sh
   npm install
   ```

### Running the App

Start the server:

```sh
node index.js
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Project Structure

```
practice/
├── files/           # Directory where notes are stored as .txt files
│   └── kanak.txt    # Example note
├── views/           # EJS templates for UI
│   ├── edit.ejs
│   ├── index.ejs
│   └── show.ejs
├── index.js         # Main server file
├── package.json
├── package-lock.json
└── README.md
```

### Usage

- **Home Page:** View all notes and create a new note.
- **Read More:** Click "Read more" on any note to view its full content.
- **Rename:** Click "Rename" on any note to change its filename.

### Customization

- Notes are saved in the `files/` directory. Each note is a `.txt` file named after the note's title (spaces removed).
- To change the port, edit the `app.listen(3000);` line in `index.js`.

## License

This project is licensed under the ISC License.

---
