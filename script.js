class PDFCreator {
    constructor() {
        this.files = [];
        this.currentLanguage = 'en';
        this.currentTheme = 'dark';
        
        this.initializeElements();
        this.loadPreferences();
        this.attachEventListeners();
    }

    initializeElements() {
        // Theme and Language
        this.themeToggle = document.getElementById('themeToggle');
        this.languageToggle = document.getElementById('languageToggle');

        // Upload elements
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.cameraBtn = document.getElementById('cameraBtn');
        this.cameraInput = document.getElementById('cameraInput');
        this.filesList = document.getElementById('filesList');
        this.fileCount = document.getElementById('fileCount');

        // Button elements
        this.downloadBtn = document.getElementById('downloadBtn');
        this.clearBtn = document.getElementById('clearBtn');

        // Settings elements
        this.qualitySlider = document.getElementById('qualitySlider');
        this.qualityValue = document.getElementById('qualityValue');
        this.orientationSelect = document.getElementById('orientationSelect');
        this.formatSelect = document.getElementById('formatSelect');
        this.fitToPage = document.getElementById('fitToPage');

        // Progress elements
        this.progressContainer = document.getElementById('progressContainer');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
    }

    attachEventListeners() {
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Language toggle
        this.languageToggle.addEventListener('click', () => this.toggleLanguage());

        // Upload area events
        this.uploadArea.addEventListener('click', () => this.fileInput.click());
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));

        // File input change
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));

        // Camera button events
        this.cameraBtn.addEventListener('click', () => this.cameraInput.click());
        this.cameraInput.addEventListener('change', (e) => this.handleCameraCapture(e));

        // Settings
        this.qualitySlider.addEventListener('input', (e) => this.updateQualityValue(e));

        // Button events
        this.downloadBtn.addEventListener('click', () => this.generatePDF());
        this.clearBtn.addEventListener('click', () => this.clearAllFiles());
    }

    toggleTheme() {
        const body = document.body;
        if (this.currentTheme === 'dark') {
            this.currentTheme = 'light';
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            this.themeToggle.textContent = '☀️';
        } else {
            this.currentTheme = 'dark';
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            this.themeToggle.textContent = '🌙';
        }
        localStorage.setItem('pdfCreatorTheme', this.currentTheme);
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'bn' : 'en';
        this.languageToggle.textContent = this.currentLanguage === 'en' ? 'EN' : 'BN';
        localStorage.setItem('pdfCreatorLanguage', this.currentLanguage);
        this.updateLanguage();
    }

    updateLanguage() {
        document.querySelectorAll('[data-en][data-bn]').forEach(element => {
            const text = this.currentLanguage === 'en' 
                ? element.dataset.en 
                : element.dataset.bn;
            element.textContent = text;
        });

        const options = document.querySelectorAll('option[data-en][data-bn]');
        options.forEach(option => {
            const text = this.currentLanguage === 'en' 
                ? option.dataset.en 
                : option.dataset.bn;
            option.textContent = text;
        });
    }

    loadPreferences() {
        const savedTheme = localStorage.getItem('pdfCreatorTheme') || 'dark';
        const savedLanguage = localStorage.getItem('pdfCreatorLanguage') || 'en';

        this.currentTheme = savedTheme;
        this.currentLanguage = savedLanguage;

        const body = document.body;
        if (savedTheme === 'light') {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            this.themeToggle.textContent = '☀️';
        } else {
            body.classList.add('dark-mode');
            this.themeToggle.textContent = '🌙';
        }

        this.languageToggle.textContent = savedLanguage === 'en' ? 'EN' : 'BN';
        this.updateLanguage();
    }

    handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        this.uploadArea.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        this.uploadArea.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        this.uploadArea.classList.remove('dragover');

        const files = Array.from(e.dataTransfer.files);
        this.processFiles(files);
    }

    handleFileSelect(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
    }

    handleCameraCapture(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
        // Reset camera input for next capture
        this.cameraInput.value = '';
    }

    processFiles(files) {
        const validFiles = files.filter(file => {
            const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/bmp', 'image/webp'];
            return validTypes.includes(file.type);
        });

        if (validFiles.length === 0) {
            const message = this.currentLanguage === 'en' 
                ? 'Please select valid image files (PNG, JPG, JPEG, BMP, WebP)'
                : 'দয়া করে বৈধ চিত্র ফাইল নির্বাচন করুন (PNG, JPG, JPEG, BMP, WebP)';
            alert(message);
            return;
        }

        validFiles.forEach(file => {
            const fileObj = {
                file: file,
                name: file.name,
                size: file.size,
                id: Date.now() + Math.random()
            };
            this.files.push(fileObj);
        });

        this.updateFilesList();
        this.downloadBtn.disabled = this.files.length === 0;
    }

    updateFilesList() {
        const fileLabel = this.currentLanguage === 'en' ? 'file' : 'ফাইল';
        const filesLabel = this.currentLanguage === 'en' ? 'files' : 'ফাইলগুলি';
        const label = this.files.length === 1 ? fileLabel : filesLabel;
        this.fileCount.textContent = `${this.files.length} ${label}`;

        if (this.files.length === 0) {
            const emptyText = this.currentLanguage === 'en' 
                ? 'No files uploaded yet'
                : 'এখনও কোনও ফাইল আপলোড করা হয়নি';
            this.filesList.innerHTML = `<p class="empty-state">${emptyText}</p>`;
            return;
        }

        this.filesList.innerHTML = this.files.map((fileObj, index) => `
            <div class="file-item">
                <div class="file-info">
                    <div class="file-icon">${index + 1}</div>
                    <div class="file-details">
                        <h4>${this.escapeHtml(fileObj.name)}</h4>
                        <p>${this.getFileExtension(fileObj.name).toUpperCase()}</p>
                    </div>
                </div>
                <div class="file-size">${this.formatFileSize(fileObj.size)}</div>
                <button class="remove-btn" data-id="${fileObj.id}" title="Remove file">×</button>
            </div>
        `).join('');

        this.filesList.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.removeFile(e));
        });
    }

    removeFile(e) {
        const fileId = e.target.dataset.id;
        this.files = this.files.filter(f => f.id != fileId);
        this.updateFilesList();
        this.downloadBtn.disabled = this.files.length === 0;
    }

    clearAllFiles() {
        if (this.files.length === 0) return;
        const confirmMsg = this.currentLanguage === 'en' 
            ? 'Are you sure you want to clear all files?'
            : 'আপনি কি সব ফাইল সাফ করতে চান?';
        
        if (confirm(confirmMsg)) {
            this.files = [];
            this.fileInput.value = '';
            this.updateFilesList();
            this.downloadBtn.disabled = true;
        }
    }

    updateQualityValue(e) {
        this.qualityValue.textContent = e.target.value + '%';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getFileExtension(filename) {
        return filename.split('.').pop() || 'FILE';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    }

    async generatePDF() {
        if (this.files.length === 0) {
            const msg = this.currentLanguage === 'en' 
                ? 'Please upload at least one file'
                : 'অনুগ্রহ করে কমপক্ষে একটি ফাইল আপলোড করুন';
            alert(msg);
            return;
        }

        this.downloadBtn.disabled = true;
        this.progressContainer.style.display = 'block';

        try {
            const { jsPDF } = window.jspdf;
            const quality = parseInt(this.qualitySlider.value);
            const orientation = this.orientationSelect.value;
            const format = this.formatSelect.value;
            const fitToPage = this.fitToPage.checked;

            const pdf = new jsPDF({
                orientation: orientation,
                unit: 'mm',
                format: format
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const margin = 5;

            const totalFiles = this.files.length;

            for (let i = 0; i < this.files.length; i++) {
                const fileObj = this.files[i];
                const imgData = await this.getImageData(fileObj.file, quality);

                if (i > 0) {
                    pdf.addPage();
                }

                let imgWidth, imgHeight;

                if (fitToPage) {
                    const maxWidth = pageWidth - (margin * 2);
                    const maxHeight = pageHeight - (margin * 2);

                    const img = await this.getImageDimensions(fileObj.file);
                    const imgAspectRatio = img.width / img.height;

                    if (imgAspectRatio > (maxWidth / maxHeight)) {
                        imgWidth = maxWidth;
                        imgHeight = maxWidth / imgAspectRatio;
                    } else {
                        imgHeight = maxHeight;
                        imgWidth = maxHeight * imgAspectRatio;
                    }
                } else {
                    imgWidth = pageWidth - (margin * 2);
                    imgHeight = (imgWidth / this.getImageAspectRatio(fileObj.file)) || pageHeight - (margin * 2);

                    if (imgHeight > pageHeight - (margin * 2)) {
                        imgHeight = pageHeight - (margin * 2);
                        imgWidth = imgHeight * this.getImageAspectRatio(fileObj.file);
                    }
                }

                const xPosition = (pageWidth - imgWidth) / 2;
                const yPosition = (pageHeight - imgHeight) / 2;

                pdf.addImage(imgData, 'JPEG', xPosition, yPosition, imgWidth, imgHeight);

                const progress = ((i + 1) / totalFiles) * 100;
                const processingText = this.currentLanguage === 'en'
                    ? `Processing image ${i + 1} of ${totalFiles}`
                    : `চিত্র প্রক্রিয়াকরণ ${i + 1} of ${totalFiles}`;
                this.updateProgress(progress, processingText);
            }

            const timestamp = new Date().toLocaleString('en-US', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            }).replace(/[\s,]/g, '-').replace(/:/g, '-');

            const filename = `combined-pdf-${timestamp}.pdf`;
            pdf.save(filename);

            const successMsg = this.currentLanguage === 'en'
                ? 'PDF downloaded successfully!'
                : 'PDF সফলভাবে ডাউনলোড করা হয়েছে!';
            this.updateProgress(100, successMsg);
            
            setTimeout(() => {
                this.progressContainer.style.display = 'none';
                this.progressFill.style.width = '0%';
            }, 1500);

        } catch (error) {
            console.error('Error generating PDF:', error);
            const errorMsg = this.currentLanguage === 'en'
                ? 'Error generating PDF: ' + error.message
                : 'PDF তৈরিতে ত্রুটি: ' + error.message;
            alert(errorMsg);
            this.progressContainer.style.display = 'none';
        } finally {
            this.downloadBtn.disabled = this.files.length === 0;
        }
    }

    updateProgress(percent, text) {
        this.progressFill.style.width = percent + '%';
        this.progressText.textContent = text;
    }

    getImageData(file, quality) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.width;
                    canvas.height = img.height;

                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0);

                    const compressedData = canvas.toDataURL('image/jpeg', quality / 100);
                    resolve(compressedData);
                };
                img.onerror = () => reject(new Error('Failed to load image'));
                img.src = e.target.result;
            };
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsDataURL(file);
        });
    }

    getImageDimensions(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    resolve({ width: img.width, height: img.height });
                };
                img.onerror = () => reject(new Error('Failed to load image'));
                img.src = e.target.result;
            };
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsDataURL(file);
        });
    }

    getImageAspectRatio(file) {
        return 1;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PDFCreator();
});
