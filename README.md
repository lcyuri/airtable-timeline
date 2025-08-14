# Airtable Timeline Challenge

## 🚀 Features

### Core Functionality
- **Compact Lane Layout**: Items are automatically assigned to lanes using an intelligent algorithm that maximizes space efficiency
- **Week-by-Week Navigation**: Navigate through different weeks to view timeline segments
- **Business Days Focus**: Displays only Monday through Friday for better project planning

### Interactive Enhancements
- **🔍 Zoom Control**: Scale the timeline from 50% to 300% for better visibility
- **✏️ Inline Editing**: Double-click any item name to edit it directly
- **🎨 Visual Polish**: Color-coded lanes, hover effects, and informative tooltips

### User Experience
- **Intuitive Navigation**: Previous/Next week buttons with current week display
- **Visual Feedback**: Distinct colors for each lane, hover states, and loading indicators

## 🛠 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Open your browser** and navigate to `http://localhost:1234`

## 📱 Usage

### Basic Interactions
- **Navigate Weeks**: Use "Previous Week" and "Next Week" buttons
- **Edit Item Names**: Double-click on any item to edit its name
- **Zoom**: Use the zoom controls to scale the timeline view

## 🏗 Architecture

### Component Structure
```
App
├── TimelineNavigation    // Week navigation and zoom controls
├── TimelineHeader       // Day column headers
├── TimelineGrid        // Main timeline container
└── Card               // Individual timeline items
```

### Key Algorithms
- **Lane Assignment**: Uses a greedy algorithm to minimize the number of lanes while maintaining chronological order
- **Date Calculations**: Handles business day filtering and week boundary calculations

### State Management
- **Items State**: Centralized in the main App component
- **Navigation State**: Current week and zoom level
- **Interaction State**: Editing mode

## 🎨 Design Decisions

### Visual Design
- **Color System**: Each lane gets a distinct color from a predefined palette for easy visual separation
- **Typography**: Clean, readable fonts with appropriate sizing for different zoom levels
- **Spacing**: Consistent padding and margins that scale with zoom
- **Shadows**: Subtle elevation effects to create depth and hierarchy

## 🔧 Technical Specifications

### Dependencies
- **React**: ^18.0.0 - Core framework
- **Tailwind CSS**: ^3.0.0 - Utility-first CSS framework
