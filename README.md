# 📄 PDF Creator - Combine & Compress Files

A clean, modern web application to combine multiple image files (PNG, JPG, JPEG, BMP, WebP) into a single PDF file with compression options. All processing happens **locally on your device** - no data is uploaded or stored anywhere.

## ✨ Features

- **Multiple File Upload**: Upload multiple image files at once
- **Drag & Drop Support**: Simply drag files into the upload area
- **PDF Compression**: Adjust quality slider to control file size (30% - 100%)
- **Page Customization**:
  - Choose page orientation (Portrait/Landscape)
  - Select page size (A3, A4, A5, Letter)
  - Fit images to page automatically
- **Visual File Management**: See all uploaded files with their sizes
- **Remove Individual Files**: Delete specific files before generating PDF
- **Real-time Progress**: Visual feedback while generating PDF
- **Privacy First**: No server required, all processing on client-side
- **Clean & Responsive UI**: Works perfectly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required!

### How to Use

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - Or serve it with a local server (optional)

2. **Upload Files**
   - Click the upload area or drag and drop image files
   - Supported formats: PNG, JPG, JPEG, BMP, WebP
   - You can upload multiple files at once

3. **Configure Settings**
   - **Quality**: Slide to adjust compression (lower = smaller file)
   - **Orientation**: Choose Portrait or Landscape
   - **Page Size**: Select A3, A4, A5, or Letter
   - **Fit to Page**: Toggle to automatically fit images to page size

4. **Manage Files**
   - View all uploaded files with their size
   - Click the × button to remove individual files
   - Click "Clear All" to remove all files at once

5. **Generate & Download**
   - Click "Generate & Download PDF" button
   - Your PDF will be downloaded to your device automatically
   - Filename includes timestamp for easy organization

## 🎯 Use Cases

- **Combine Scanned Documents**: Merge multiple scanned pages into one PDF
- **Image Gallery to PDF**: Create a PDF from a collection of photos
- **Reduce File Size**: Compress images while creating PDF
- **Document Preparation**: Prepare documents offline without sending files anywhere
- **Archive Creation**: Combine various images into a single portable file

## 📋 Supported File Formats

- PNG (.png)
- JPEG (.jpg, .jpeg)
- BMP (.bmp)
- WebP (.webp)

## ⚙️ Technical Details

### Technologies Used
- **HTML5**: For structure and file upload handling
- **CSS3**: For modern, responsive design
- **JavaScript (ES6+)**: For application logic
- **jsPDF**: For PDF generation (via CDN)
- **HTML2Canvas**: For image processing (via CDN)

### Browser Compatibility
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### No External Dependencies
- All libraries are loaded from CDN
- No npm installation needed
- No build process required
- Just open and use!

## 💡 Tips for Best Results

1. **Optimize for Size**: Use the quality slider to find the balance between file size and image quality
2. **Large Images**: For very large images, reduce quality to keep file size manageable
3. **Multiple Pages**: Each image will be placed on a separate page in the PDF
4. **Page Orientation**: Choose landscape for wider images, portrait for taller ones
5. **Fit to Page**: Enable this option to ensure images don't get cut off

## 🔒 Privacy & Security

- ✅ All processing happens **100% locally** on your device
- ✅ No files are uploaded to any server
- ✅ No tracking or analytics
- ✅ No cookies stored
- ✅ No personal data collected
- ✅ Can work completely offline

## 📁 File Structure

```
Pdf Creater/
├── index.html          # Main HTML file
├── style.css           # Styling (CSS3)
├── script.js           # Application logic (JavaScript)
└── README.md           # This file
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, gradient-based interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Intuitive Controls**: Easy-to-understand buttons and sliders
- **Visual Feedback**: Progress bars and status messages
- **Accessibility**: Clear labels and semantic HTML
- **Smooth Animations**: Transitions and hover effects

## 🚀 Running Locally

### Option 1: Direct File Access
Simply double-click `index.html` to open it in your default browser.

### Option 2: Local Server (Recommended)
If you have Python installed:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open: `http://localhost:8000`

### Option 3: Live Server (VS Code)
- Install the "Live Server" extension in VS Code
- Right-click `index.html` and select "Open with Live Server"

## 🤝 Contributing

This is a standalone application - feel free to customize and modify it for your needs!

## 📝 License

This project is free to use and modify for personal or commercial purposes.

## 💬 Feedback

If you encounter any issues or have suggestions for improvements, feel free to enhance the code!

---

**Made with ❤️ for privacy-conscious users**
