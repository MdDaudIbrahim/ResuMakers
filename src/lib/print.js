// Print utility for clean resume printing
export function printResume() {
    const resumeElement = document.getElementById('resume-preview');
    if (!resumeElement) {
        console.error('Resume preview element not found');
        return;
    }

    // Create a new window for printing
    const printWindow = window.open('', '_blank', 'width=800,height=600');

    if (!printWindow) {
        alert('Please allow popups to print your resume');
        return;
    }

    // Get all stylesheets from the current page
    const stylesheets = Array.from(document.styleSheets)
        .map(sheet => {
            try {
                return Array.from(sheet.cssRules)
                    .map(rule => rule.cssText)
                    .join('\n');
            } catch (e) {
                // Handle cross-origin stylesheets
                if (sheet.href) {
                    return `@import url("${sheet.href}");`;
                }
                return '';
            }
        })
        .join('\n');

    // Clone the resume content
    const resumeContent = resumeElement.outerHTML;

    // Create the print document
    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Resume</title>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
      <style>
        ${stylesheets}
        
        /* Print-specific overrides */
        @page {
          margin: 0;
          size: A4;
        }
        
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        
        body {
          margin: 0;
          padding: 0;
          background: white;
        }
        
        #resume-preview {
          width: 210mm !important;
          min-height: 297mm !important;
          padding: 15mm !important;
          margin: 0 !important;
          box-shadow: none !important;
          border: none !important;
          border-radius: 0 !important;
          transform: none !important;
          background: white !important;
        }
      </style>
    </head>
    <body>
      ${resumeContent}
    </body>
    </html>
  `);

    printWindow.document.close();

    // Wait for content to load then print
    printWindow.onload = function () {
        setTimeout(() => {
            printWindow.print();
            // Close after printing (or if canceled)
            printWindow.onafterprint = function () {
                printWindow.close();
            };
        }, 250);
    };
}
