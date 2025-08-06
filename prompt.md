**Create a modern notes application with the following design and features:**

## Layout Structure

- **Left Sidebar (300px width)**: Dark theme (#2a2a2a background) with rounded top corners
- **Main Content Area**: Light theme with full-width content display
- **Top Bar**: macOS-style with traffic light buttons (red, yellow, green circles)

## Left Sidebar Components

### Header Section

- "Notes" title with dropdown arrow
- Search icon and new note icon in top right
- User avatar/initials "BJU" in top right corner

### Navigation Structure

```
📁 Notes (expandable)
  📄 Untagged
  ✅ Todo
  📅 Today
  🔒 Locked
  📦 Archive
  🗑️ Trash

👤 personal (expandable, with count badge "2")
  🐻 bear (with count "2")
  👨‍👩‍👧‍👦 family
  🏥 health
  📝 blog post
  💻 code
  🍳 recipe
  🔬 science
  📚 study
  ✈️ travel

```

### Recent Notes List

Display notes with:

- Small thumbnail images (40x40px)
- Note titles and preview text (2 lines max)
- Timestamps ("Yesterday", "Just now", "July 10", etc.)
- Truncated preview content

Example notes to include:

1. "🐻 Polar Bears" - with polar bear image, yesterday
2. "🌱 My green friends" - plant tracker, just now
3. "Coding 101 - Swift" - programming content, July 10
4. "Homemade Pizza Recipe" - with pizza image, July 8

## Main Content Area

### Note Display

- Large note title with emoji support
- Full-width hero image (800x400px)
- Rich text editor with:
    - Bold/italic formatting
    - Hashtag support (#bear styling)
    - Mixed content (text + images)

### Content Example (Polar Bears note)

- Hero image of polar bear on ice
- Text: "The largest #bear in the world and the Arctic's top predator, polar bears are a powerful symbol of the **strength** and **endurance** of the **Arctic**."

### Data Table Component

Create a clean table with:

- 3 columns: Information | Detail | Reference
- Rows:
    - Status | Vulnerable | Polar Bear Facts 🔗
    - Population | 22,000 - 31,000 | WWF 🔗
- Subtle borders and hover effects

### Bottom Toolbar

Include formatting buttons:

- Heading dropdown (H▼)
- Bold (B), Italic (I) buttons
- Link, table, and other formatting tools
- Clean, minimal icon design

## Technical Requirements

- **Responsive design** (sidebar collapses on mobile)
- **Dark/light theme** support
- **Search functionality** in header
- **Folder expand/collapse** animations
- **Hover effects** throughout UI
- **Clean typography** (system fonts)
- **Smooth transitions** between notes
- **Mock data** for demonstration

## Styling Notes

- Use rounded corners throughout
- Subtle shadows and borders
- Consistent spacing (8px, 16px, 24px grid)
- Professional color palette
- Icons should be clean and minimal
- Support for rich content (images, tables, formatting)

Generate a fully functional React component with proper state management for navigation, note selection, and content display.