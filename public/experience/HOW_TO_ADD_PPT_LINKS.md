# How to Add PPT/Presentation Links to Popups

## Overview

Both **Experience** and **Project** popups now support presentation/PPT links. These links will appear as buttons with a document icon.

## For Projects

### Step 1: Add `presentationUrl` to Project Data

In `src/lib/data.ts`, add the `presentationUrl` field to your project:

```typescript
{
  id: 'proj-2',
  title: 'TGBH: Ethical Proctoring',
  // ... other fields
  githubUrl: 'https://github.com/SomaanRauniyar',
  presentationUrl: 'https://docs.google.com/presentation/d/...', // Add your link here
  tags: ['Hackathon', 'Ethical AI', 'Anomaly Detection'],
}
```

### Supported Link Types:
- **Google Slides**: `https://docs.google.com/presentation/d/...`
- **PowerPoint Online**: `https://onedrive.live.com/...`
- **Direct PPT file**: `https://example.com/presentation.pptx`
- **PDF**: `https://example.com/presentation.pdf`
- **Any other URL**: Any link you want to share

### Example:
```typescript
{
  id: 'proj-2',
  title: 'TGBH: Ethical Proctoring',
  description: '...',
  imageId: 'project-hackathon-healthcare',
  githubUrl: 'https://github.com/SomaanRauniyar',
  liveUrl: 'https://example.com/demo',
  presentationUrl: 'https://docs.google.com/presentation/d/1ABC123...', // PPT link
  tags: ['Hackathon', 'Ethical AI'],
}
```

## For Experiences

### Step 1: Add Link to `links` Array

In `src/lib/data.ts`, add a presentation link to the `links` array:

```typescript
{
  id: 'exp-tgbh',
  title: 'TGBH Finalist',
  // ... other fields
  links: [
    { label: 'SRM University', url: 'https://www.srmist.edu.in/' },
    { label: 'Presentation Slides', url: 'https://docs.google.com/presentation/d/...' }, // Add PPT link
  ],
}
```

### Automatic Icon Detection

The system automatically detects presentation links and shows a document icon (📄) instead of the external link icon. Detection works if:
- Label contains "presentation" or "ppt"
- URL contains ".ppt", ".pptx", or "presentation"

### Examples:

**Google Slides:**
```typescript
links: [
  { label: 'Presentation Slides', url: 'https://docs.google.com/presentation/d/1ABC123...' }
]
```

**PowerPoint Online:**
```typescript
links: [
  { label: 'PPT Presentation', url: 'https://onedrive.live.com/...' }
]
```

**Direct File:**
```typescript
links: [
  { label: 'Download PPT', url: 'https://example.com/presentation.pptx' }
]
```

**Multiple Links:**
```typescript
links: [
  { label: 'SRM University', url: 'https://www.srmist.edu.in/' },
  { label: 'Presentation Slides', url: 'https://docs.google.com/presentation/d/...' },
  { label: 'Demo Video', url: 'https://youtube.com/...' },
]
```

## How It Appears

### In Project Popup:
- **"Presentation" button** appears next to "View Live" and "GitHub" buttons
- Shows a document icon (📄)
- Opens in a new tab

### In Experience Popup:
- **Link button** appears in the links section at the bottom
- Automatically shows document icon (📄) for PPT links
- Shows external link icon (🔗) for other links
- Opens in a new tab

## Tips

1. **Use Google Slides** for easy sharing - just make sure sharing is enabled
2. **Use descriptive labels** - "Presentation Slides" or "PPT" work best
3. **Test the link** - Make sure it opens correctly before adding
4. **Multiple presentations** - You can add multiple links in experiences using the `links` array

## Current Examples

### Projects:
- `proj-2` (TGBH) has a placeholder `presentationUrl: '#'` - replace with your actual link

### Experiences:
- `exp-tgbh` has a placeholder link - replace with your actual presentation link

## Need Help?

If you have PPT files locally, you can:
1. Upload to Google Drive and share the link
2. Upload to OneDrive and share the link
3. Host on GitHub and use the raw file link
4. Use any file hosting service

