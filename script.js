
// Chapter names for Class 9
const class9Chapters = 
{
    1: "Introduction to Java",
    2: "Elementary Concepts of Objects and Classes",
    3: "Values and Data Types",
    4: "Operators in Java",
    5: "Input in Java",
    6: "Mathematical Library Methods",
    7: "Conditional Statements",
    8: "Iterative Statements",
    9: "Nested Loops",
    10: "Series Programs"
};

// Chapter names for Class 10
const class10Chapters = {
    1: "Revision of Class 9",
    2: "Class as a Basis of All Computation",
    3: "User Defined Methods",
    4: "Constructors",
    5: "Library Classes",
    6: "Encapsulation",
    7: "Arrays",
    8: "String Handling",
    9: "Array of Objects",
    10: "File Handling in Java"
};

// Chapter name for Class 11
const class11Chapters = {
    1: "Workbook Solution",
    2: "Project Solution",
    3: "Lab Manual"
};

// Chapter name for Lab Manual
const labManualChapters = {
    1: "Manual of Class 9",
    2: "Manual of Class 10",
    3: "Manual of Class 11"
};

function loadPDF(classLevel, chapter, element) {
    // Remove active class
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.classList.remove('active');
    });

    if (element) {
        element.classList.add('active');
    }

    // Get chapter name
    const chapterMaps = {
        class9: class9Chapters,
        class10: class10Chapters,
        class11: class11Chapters,
        labManual: labManualChapters
    };

    const classLabels = {
        class9: 'Class 9',
        class10: 'Class 10',
        class11: 'Class 11',
        labManual: 'Lab Manual'
    };

    const chapterName = chapterMaps[classLevel]?.[chapter];
    const className = classLabels[classLevel];


    // Update text
    document.getElementById('pdf-title').textContent =
        `${className} - Chapter ${chapter}`;
    document.getElementById('pdf-chapter-name').textContent =
        `Chapter ${chapter}: ${chapterName}`;

    // PDF file path (opens in new tab)
    const pdfPath = `pdfs/${classLevel}/chapter${chapter}.pdf`;
    const pdfLink = document.getElementById('pdf-link');

    pdfLink.href = pdfPath;
    pdfLink.setAttribute("target", "_blank");

    // Show PDF section
    document.getElementById('welcome-section').classList.add('hidden');
    document.getElementById('pdf-section').classList.remove('hidden');

    // Close sidebar for mobile
    if (window.innerWidth < 1024) {
        toggleSidebar();
    }
}


function showWelcome() {
    document.getElementById('welcome-section').classList.remove('hidden');
    document.getElementById('pdf-section').classList.add('hidden');

    // Remove active class from all links
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.classList.remove('active');
    });
}

let scrollPosition = 0;

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const body = document.body;

    const isOpen = sidebar.classList.contains('open');

    if (!isOpen) {
        // OPEN SIDEBAR → lock scroll
        scrollPosition = window.scrollY;
        body.classList.add('sidebar-open');
        body.style.top = `-${scrollPosition}px`;
        sidebar.classList.add('open');
    } else {
        // CLOSE SIDEBAR → restore scroll
        sidebar.classList.remove('open');
        body.classList.remove('sidebar-open');
        body.style.top = '';
        window.scrollTo(0, scrollPosition);
    }
}
// Close sidebar when clicking outside (for mobile)
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const toggleButton = document.getElementById('sidebar-toggle');
    if (window.innerWidth < 1024 &&
        !sidebar.contains(event.target) &&
        !toggleButton.contains(event.target) &&
        sidebar.classList.contains('open')) {
        toggleSidebar();
    }
});
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

document.addEventListener('contextmenu', e => e.preventDefault());
// Disable right click
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

// Disable DevTools keyboard shortcuts
document.addEventListener('keydown', function (e) {

    // F12
    if (e.key === "F12") {
        e.preventDefault();
        return false;
    }

    // Ctrl + Shift + I / J / C
    if (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) {
        e.preventDefault();
        return false;
    }

    // Ctrl + U (View Source)
    if (e.ctrlKey && e.key.toUpperCase() === "U") {
        e.preventDefault();
        return false;
    }

    // Mac: Cmd + Option + I / J / C
    if (e.metaKey && e.altKey && ["I", "J", "C"].includes(e.key.toUpperCase())) {
        e.preventDefault();
        return false;
    }
});
// Disable text selection and copying
document.addEventListener('selectstart', function (e) {
    e.preventDefault();
});
document.addEventListener('copy', function (e) {
    e.preventDefault();
});
document.addEventListener('cut', function (e) {
    e.preventDefault();
});
document.addEventListener('paste', function (e) {
    e.preventDefault();
}); 
document.addEventListener('selectstart', e => e.preventDefault());
document.addEventListener('copy', e => e.preventDefault());
document.addEventListener('cut', e => e.preventDefault());
document.addEventListener('paste', e => e.preventDefault());

// Disable image dragging
document.addEventListener('dragstart', function (e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});
