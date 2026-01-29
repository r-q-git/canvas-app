# Canvas Drawing App

A modern drawing application built with Angular 16 and TailwindCSS v3 that allows users to draw on an HTML5 canvas and export their creations as SVG files.

## Features

- **Drawing Tool**: Click the pencil button to activate/deactivate drawing mode
- **Interactive Canvas**: Draw smoothly with your mouse on an 800x600 canvas
- **SVG Export**: Save your drawings as high-quality SVG files
- **Clear Canvas**: Start fresh with the clear button
- **Responsive Design**: Beautiful UI styled with TailwindCSS
- **Real-time Feedback**: Visual indicators for drawing mode status

## Technologies Used

- **Angular 16**: Modern TypeScript-based web framework
- **TailwindCSS v3**: Utility-first CSS framework for styling
- **HTML5 Canvas**: For drawing functionality
- **TypeScript**: For type-safe development
- **SVG Export**: Vector graphics export capability

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Angular CLI

### Installation

1. Clone or download the project
2. Navigate to the project directory:

   ```bash
   cd canvas-drawing-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   ng serve
   ```

5. Open your browser and navigate to `http://localhost:4200`

## How to Use

1. **Activate Drawing Mode**: Click the "Activate Pencil" button to enable drawing
2. **Draw**: Click and drag on the white canvas area to draw
3. **Save Your Drawing**: Click "Save SVG" to download your artwork as an SVG file
4. **Clear Canvas**: Click "Clear" to erase all drawings and start over
5. **Deactivate Drawing**: Click the pencil button again to disable drawing mode

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── drawing-canvas/          # Main drawing component
│   ├── services/
│   │   └── canvas-drawing.service.ts # Drawing logic and SVG export
│   ├── app.component.*              # Root component
│   └── app.module.ts               # App configuration
├── styles.css                      # Global TailwindCSS imports
└── index.html                      # Main HTML file
```

## Key Features Explained

### Drawing Functionality

- Uses HTML5 Canvas API for smooth drawing
- Tracks mouse events for drawing paths
- Stores drawing data as coordinate points

### SVG Export

- Converts canvas drawings to SVG format
- Maintains vector graphics quality
- Generates downloadable SVG files with timestamps

### Responsive Design

- Clean, modern interface using TailwindCSS
- Intuitive button layout with icons
- Visual feedback for drawing state

## Build for Production

To build the app for production:

```bash
ng build --prod
```

The build artifacts will be stored in the `dist/` directory.

## Browser Support

This application works in all modern browsers that support:

- HTML5 Canvas
- ES6+ JavaScript features
- CSS Grid and Flexbox

## Development Commands

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Future Enhancements

Potential features that could be added:

- Color palette selection
- Different brush sizes
- Undo/Redo functionality
- Shape tools (rectangle, circle, line)
- Image import/background
- Multiple layers
- Touch/stylus support for tablets

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.
