# How to Add Food Images

The app is now configured to display real food images instead of emojis. Here's how to set it up:

## Quick Setup

1. **Add your images to the `images` folder** in this project
2. Rename them to match the expected filenames
3. Reload the app in your browser

## Expected Image Files

Place the following images in the `/images` folder:

```
images/
├── margherita-pizza.jpg       (Menu item 1)
├── chicken-bowl.jpg            (Menu item 2)
├── avocado-toast.jpg           (Menu item 3)
├── berry-smoothie.jpg          (Menu item 4)
├── mango-lassi.jpg             (Menu item 5)
├── pepperoni-pizza.jpg         (Menu item 6)
├── teriyaki-bowl.jpg           (Menu item 7)
└── matcha-latte.jpg            (Menu item 8)
```

## How to Copy Images from Your Computer

### Option 1: Upload via VS Code (Recommended)
1. Open the `images` folder in VS Code
2. Drag and drop your food images into the folder
3. Rename them to the filenames listed above

### Option 2: Use Terminal
Copy your images from your local path to the project:
```bash
cp "C:\Users\tejav\OneDrive\Attachments\Desktop\Food img\*" /workspaces/vs-studio/images/
```

Then rename them to match the expected filenames.

## Image Format

- **Supported formats**: JPG, PNG, WebP, GIF
- **Recommended size**: 500x400px or larger
- **File size**: Keep under 2MB per image for optimal performance

## Fallback Behavior

If an image file is missing or fails to load, the app will automatically display the emoji fallback (e.g., 🍕 for pizza) so the menu still works perfectly.

## Example: Manual Rename

1. Copy your food images to the `images` folder
2. Right-click on each image → Rename
3. Change to the corresponding name from the list above
4. Make sure to keep the file extension (.jpg or .png)

## Current Search Functionality

The search bar already works and filters food by:
- Food name (e.g., "pizza", "smoothie")
- Description (e.g., "tomato", "chicken")

Just type in the search bar to filter the menu!

---

**Need help?** The app uses image paths like `images/margherita-pizza.jpg`. If an image doesn't load, check:
1. File exists in the `/images` folder
2. Filename matches exactly (including case for Linux)
3. File format is supported (jpg, png, webp, gif)
