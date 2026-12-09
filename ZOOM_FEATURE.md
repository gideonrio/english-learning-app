# 🔍 Zoom Feature Documentation

## ✨ Overview

Both the main app and practice generator now include **zoom controls** to adjust content size for better readability and comfort.

---

## 🎯 Zoom Controls Location

### Main App (Daily Lessons)
- **Location**: Top-right header, next to Auto-play button
- **Visible**: Desktop only (hidden on mobile to save space)
- **Range**: 80% - 120%
- **Default**: 100%

### Practice Generator
- **Location**: Top-right corner, next to "Back to Course"
- **Visible**: All devices
- **Range**: 50% - 150%
- **Default**: 100%

---

## 🎮 How to Use

### Using Buttons

#### Zoom Out (−)
Click the **minus (−)** button to decrease zoom by 10%

#### Zoom In (+)
Click the **plus (+)** button to increase zoom by 10%

#### Reset
Click the **"Reset"** button to return to 100%

### Using Keyboard Shortcuts (Main App Only)

```
Ctrl + Plus (+)  or  Ctrl + =  → Zoom In
Ctrl + Minus (−)                → Zoom Out
Ctrl + 0                        → Reset to 100%
```

**Mac Users:**
```
Cmd + Plus (+)  or  Cmd + =  → Zoom In
Cmd + Minus (−)              → Zoom Out  
Cmd + 0                      → Reset to 100%
```

---

## 📊 Zoom Ranges

### Main App
- **Minimum**: 80% (slight zoom out)
- **Maximum**: 120% (slight zoom in)
- **Increment**: 10% per click
- **Steps**: 80%, 90%, 100%, 110%, 120%

### Practice Generator
- **Minimum**: 50% (significant zoom out)
- **Maximum**: 150% (significant zoom in)
- **Increment**: 10% per click
- **Steps**: 50%, 60%, 70%, 80%, 90%, 100%, 110%, 120%, 130%, 140%, 150%

---

## 🎨 Visual Design

### Zoom Control Panel
```
┌─────────────────────────────────┐
│  Zoom  [−]  100%  [+]  [Reset] │
└─────────────────────────────────┘
```

**Features:**
- Clean, minimal design
- Current zoom percentage displayed
- Clear minus/plus buttons
- Reset button for quick return
- Smooth transitions (0.3s)
- Maintains layout integrity

---

## 💡 Use Cases

### When to Zoom In (110%-150%)
✅ **Poor Eyesight**: Make text larger and easier to read
✅ **Detailed Study**: Focus on vocabulary examples
✅ **Presentations**: Show content to others
✅ **Accessibility**: Help visually impaired users
✅ **Mobile Reading**: Increase text size on small screens

### When to Zoom Out (50%-90%)
✅ **Overview**: See more content at once
✅ **Large Screens**: Optimize for big monitors
✅ **Multiple Items**: View more vocabulary cards
✅ **Quick Scanning**: Browse through content faster
✅ **Desktop Usage**: Better space utilization

---

## 🌟 Features

### Smooth Transitions
- 0.3 second smooth zoom animation
- No jarring jumps
- Professional feel

### Smart Scaling
- **Transform Origin**: Top center
- Content scales from the top
- Maintains scroll position
- No layout breaks

### Persistent During Session
- Zoom level maintained while navigating
- Resets on page refresh
- Independent for each page

### Keyboard Support (Main App)
- Standard browser shortcuts
- Ctrl/Cmd + Plus/Minus
- Ctrl/Cmd + 0 to reset
- Prevents default browser zoom

---

## 📱 Responsive Behavior

### Desktop (Main App)
- Zoom controls visible
- Keyboard shortcuts active
- Full range: 80%-120%

### Mobile/Tablet (Main App)
- Zoom controls hidden (to save space)
- Use browser's native zoom
- Touch-friendly interface maintained

### All Devices (Practice Generator)
- Always visible
- Full range: 50%-150%
- Touch-friendly buttons

---

## 🔧 Technical Implementation

### CSS Transform
```css
transform: scale(${zoomLevel / 100});
transform-origin: top center;
transition: transform 0.3s ease;
```

### React State
```typescript
const [pageZoom, setPageZoom] = useState(100);
const [zoomLevel, setZoomLevel] = useState(100);
```

### Keyboard Handler
```typescript
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === '+') setPageZoom(prev => Math.min(120, prev + 10));
      if (e.key === '-') setPageZoom(prev => Math.max(80, prev - 10));
      if (e.key === '0') setPageZoom(100);
    }
  };
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

---

## 🎯 Benefits

### Accessibility
✅ Helps users with vision difficulties
✅ Customizable viewing experience
✅ Complies with WCAG guidelines
✅ Inclusive design

### User Experience
✅ Personal preference support
✅ Comfortable reading
✅ Flexible content viewing
✅ Professional feature

### Productivity
✅ Quick content overview (zoom out)
✅ Detailed study (zoom in)
✅ Efficient navigation
✅ Better workflow

---

## 📊 Zoom Level Guide

### 50% - Maximum Zoom Out
- See all vocabulary cards at once
- Quick content scanning
- Large screen optimization

### 80% - Slight Zoom Out
- More content visible
- Good for overview
- Desktop optimization

### 100% - Default (Recommended)
- Optimal reading size
- Balanced view
- Standard experience

### 120% - Slight Zoom In
- Easier reading
- Better focus
- Comfortable viewing

### 150% - Maximum Zoom In
- Large text
- Accessibility focus
- Detailed study

---

## 💡 Tips

### For Best Experience:

1. **Start at 100%** - Use default for first visit
2. **Adjust as Needed** - Find your comfortable level
3. **Different Devices** - May need different zoom levels
4. **Save Screenshots** - At 100% for consistent sharing
5. **Use Keyboard** - Faster than clicking buttons

### For Vocabulary Study:

1. **Zoom In (120-150%)** - For detailed reading
2. **Zoom Out (80-90%)** - For quick overview
3. **Reset (100%)** - For normal practice

### For Story Reading:

1. **Zoom In (110-130%)** - For comfortable reading
2. **Standard (100%)** - For balanced view
3. **Zoom Out (90%)** - For seeing more context

---

## 🚀 Quick Start

### Main App:
1. Look at top-right corner
2. Find zoom controls (desktop only)
3. Click + or - to adjust
4. Or use Ctrl/Cmd + Plus/Minus

### Practice Generator:
1. Look at top-right corner
2. Find zoom controls
3. Click + or - to adjust
4. Click Reset to return to 100%

---

## ❓ FAQ

**Q: Why can't I see zoom controls on mobile (main app)?**
A: Hidden on mobile to save space. Use browser's native zoom.

**Q: Does zoom affect printing?**
A: No, zoom is display-only. Print uses normal size.

**Q: Can I save my preferred zoom level?**
A: Currently resets on refresh. Saving feature coming soon!

**Q: Why different ranges for main app vs practice?**
A: Main app: subtle adjustments. Practice: wider range for studying.

**Q: Do keyboard shortcuts work on Mac?**
A: Yes! Use Cmd instead of Ctrl.

---

## 🎨 Visual Examples

### Before Zoom In (100%)
```
┌────────────────────────────┐
│  Word: Collaborate         │
│  Tamil: ஒத்துழை            │
│  Examples:                 │
│  1. We need to...          │
│  2. Teams that...          │
└────────────────────────────┘
```

### After Zoom In (120%)
```
┌──────────────────────────────────┐
│                                  │
│    Word: Collaborate             │
│    Tamil: ஒத்துழை                │
│    Examples:                     │
│    1. We need to...              │
│    2. Teams that...              │
│                                  │
└──────────────────────────────────┘
```

### After Zoom Out (80%)
```
┌─────────────────────┐
│  Word: Collaborate  │
│  Tamil: ஒத்துழை     │
│  Examples:          │
│  1. We need...      │
│  2. Teams...        │
└─────────────────────┘
```

---

## ✨ Summary

**Main App:**
- Desktop-only zoom controls
- Range: 80%-120%
- Keyboard shortcuts supported
- Smooth transitions

**Practice Generator:**
- Always visible zoom controls
- Range: 50%-150%
- Perfect for studying
- Large content adjustments

**Benefits:**
- Better accessibility
- Personal preference
- Comfortable reading
- Professional feature

---

Made with ❤️ for comfortable learning

**TamilGlish** - Your Bridge to English Fluency
