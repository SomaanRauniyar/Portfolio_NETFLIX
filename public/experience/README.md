# Experience Images Directory Structure

This directory contains organized subdirectories for each experience, allowing you to add multiple photos per experience.

## Directory Structure

```
public/experience/
├── srm/                    # SRM University images
├── intel/                  # Intel Unnati Workshop images
├── aerospanza/            # Aerospanza Hackathon images
├── hackrush/              # HackRush 1.0 Win images
├── quantitative/          # Quantitative Techniques Workshop images
├── tgbh/                  # TGBH Finalist images
└── hdfc/                  # HDFC Life Internship images
```

## How to Add Images

1. **Navigate to the specific experience folder** (e.g., `srm/`, `intel/`, etc.)
2. **Add your images** with descriptive filenames (e.g., `campus-building.jpg`, `workshop-session.jpg`)
3. **Update `placeholder-images.json`** to reference the new images if needed

## Current Image Files

The following files are currently in the root `experience/` directory:
- `srm-campus.png` - SRM Tech Park campus
- `intel-unnati-cert.png` - Intel Unnati certificate
- `hackrush-cert.png` - HackRush certificate
- `quant-cert.png` - Quantitative techniques certificate
- `tgbh-top27.png` - TGBH Top 27 certificate
- `hdfc-letter.png` - HDFC internship letter
- `cisco-ids.png` - Cisco Introduction to Data Science
- `oracle-score.png` - Oracle score report
- `volunteering.png` - Volunteering certificate
- `stanfordMachineLearning.png` - Stanford ML certificate

## Recommended Image Organization

For each experience subdirectory, you can add:
- **Main card images** (what appears on the preview card)
- **Certificate images** (certificates, awards, documents)
- **Event photos** (workshop sessions, hackathon moments, campus photos)
- **Screenshots** (project demos, presentations, dashboards)

## Notes

- Images will be automatically optimized by Next.js Image component
- Recommended formats: JPG, PNG, WebP
- Recommended dimensions: 1080x1600 or similar aspect ratio for best display
- All paths are relative to `/public/experience/`

