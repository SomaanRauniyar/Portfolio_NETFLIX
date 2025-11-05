# How to Add Images to Experience Popups

## Quick Guide

After adding images to the subdirectories, you need to:

### Step 1: Add Image Entry to `placeholder-images.json`

Add an entry in `src/lib/placeholder-images.json`:

```json
{
  "id": "exp-srm-photo1",
  "description": "SRM campus photo",
  "imageUrl": "/experience/srm/campus-photo.jpg",
  "imageHint": "SRM campus"
}
```

### Step 2: Update Experience Data

Add the image ID to the `media` array in `src/lib/data.ts`:

```typescript
{
  id: 'exp-srm',
  // ... other fields
  media: [
    { type: 'image', id: 'exp-srm-campus' },  // existing
    { type: 'image', id: 'exp-srm-photo1' },  // new image
    { type: 'image', id: 'exp-srm-photo2' },  // another new image
  ],
}
```

## Example: Adding Images to SRM Experience

### 1. Add images to `/public/experience/srm/`:
- `campus-building.jpg`
- `graduation-day.jpg`
- `classroom.jpg`

### 2. Add entries to `placeholder-images.json`:

```json
{
  "id": "exp-srm-campus-building",
  "description": "SRM campus building exterior",
  "imageUrl": "/experience/srm/campus-building.jpg",
  "imageHint": "SRM building"
},
{
  "id": "exp-srm-graduation",
  "description": "Graduation day at SRM",
  "imageUrl": "/experience/srm/graduation-day.jpg",
  "imageHint": "graduation"
},
{
  "id": "exp-srm-classroom",
  "description": "AI classroom at SRM",
  "imageUrl": "/experience/srm/classroom.jpg",
  "imageHint": "classroom"
}
```

### 3. Update `src/lib/data.ts`:

```typescript
{
  id: 'exp-srm',
  // ... other fields
  media: [
    { type: 'image', id: 'exp-srm-campus' },
    { type: 'image', id: 'exp-srm-campus-building' },
    { type: 'image', id: 'exp-srm-graduation' },
    { type: 'image', id: 'exp-srm-classroom' },
  ],
}
```

## Naming Convention

Use descriptive IDs:
- `exp-{experience-name}-{descriptive-name}`
- Examples:
  - `exp-srm-campus-building`
  - `exp-intel-workshop-session`
  - `exp-hackrush-team-photo`
  - `exp-hdfc-office-photo`

## Image Paths

All paths are relative to `/public/experience/`:
- `/experience/srm/photo.jpg` → `public/experience/srm/photo.jpg`
- `/experience/intel/cert.jpg` → `public/experience/intel/cert.jpg`

## Tips

1. **Use descriptive filenames** - Makes it easier to manage
2. **Keep image sizes reasonable** - Next.js will optimize, but smaller is faster
3. **Use JPG for photos, PNG for certificates** - Better compression
4. **Recommended dimensions** - 1080x1600 or similar aspect ratio

## Current Image Structure

Each experience can have:
- **Main card image** (shown on the preview card) - uses `imageId`
- **Popup carousel images** (shown when clicking) - uses `media` array

The popup will show ALL images from:
1. The main `imageId` image
2. All images in the `media` array

