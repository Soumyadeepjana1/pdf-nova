export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: "pdf" | "student" | "ai" | "utility";
  icon: string;
  color: string;
  isPremium: boolean;
  popularity: number;
  inputType: string;
  outputType: string;
  features: string[];
}

export const tools: Tool[] = [
  // PDF TOOLS
  { id: "1", name: "PDF Editor", slug: "pdf-editor", description: "Edit text, images, and annotations in your PDF files with ease", category: "pdf", icon: "FileEdit", color: "#4F46E5", isPremium: false, popularity: 98, inputType: "PDF", outputType: "PDF", features: ["Edit text", "Add images", "Annotate", "Highlight"] },
  { id: "2", name: "Merge PDF", slug: "merge-pdf", description: "Combine multiple PDF files into a single document instantly", category: "pdf", icon: "Merge", color: "#7C3AED", isPremium: false, popularity: 95, inputType: "PDF", outputType: "PDF", features: ["Drag to reorder", "Unlimited files", "Preview pages"] },
  { id: "3", name: "Split PDF", slug: "split-pdf", description: "Split a PDF into multiple files or extract specific pages", category: "pdf", icon: "Scissors", color: "#06B6D4", isPremium: false, popularity: 92, inputType: "PDF", outputType: "PDF", features: ["Split by pages", "Extract ranges", "Custom splits"] },
  { id: "4", name: "Compress PDF", slug: "compress-pdf", description: "Reduce PDF file size while maintaining quality", category: "pdf", icon: "Minimize2", color: "#10B981", isPremium: false, popularity: 96, inputType: "PDF", outputType: "PDF", features: ["High quality", "Maximum compression", "Batch process"] },
  { id: "5", name: "PDF to Word", slug: "pdf-to-word", description: "Convert PDF documents to editable Word format", category: "pdf", icon: "FileText", color: "#3B82F6", isPremium: false, popularity: 97, inputType: "PDF", outputType: "DOCX", features: ["Preserve formatting", "Table extraction", "Image retention"] },
  { id: "6", name: "Word to PDF", slug: "word-to-pdf", description: "Convert Word documents to professional PDF format", category: "pdf", icon: "FileDown", color: "#8B5CF6", isPremium: false, popularity: 94, inputType: "DOCX", outputType: "PDF", features: ["Perfect formatting", "Font embedding", "Hyperlinks"] },
  { id: "7", name: "PDF to PPT", slug: "pdf-to-ppt", description: "Transform PDF files into editable PowerPoint presentations", category: "pdf", icon: "Presentation", color: "#F59E0B", isPremium: true, popularity: 85, inputType: "PDF", outputType: "PPTX", features: ["Slide detection", "Layout preservation", "Media support"] },
  { id: "8", name: "PPT to PDF", slug: "ppt-to-pdf", description: "Convert PowerPoint presentations to PDF format", category: "pdf", icon: "FileOutput", color: "#EF4444", isPremium: false, popularity: 88, inputType: "PPTX", outputType: "PDF", features: ["Animation-free", "Notes included", "High quality"] },
  { id: "9", name: "PDF to Excel", slug: "pdf-to-excel", description: "Extract tables from PDF and convert to spreadsheets", category: "pdf", icon: "Table", color: "#10B981", isPremium: true, popularity: 87, inputType: "PDF", outputType: "XLSX", features: ["Table detection", "Multi-sheet", "Formula ready"] },
  { id: "10", name: "Excel to PDF", slug: "excel-to-pdf", description: "Convert Excel spreadsheets to clean PDF documents", category: "pdf", icon: "Sheet", color: "#22C55E", isPremium: false, popularity: 83, inputType: "XLSX", outputType: "PDF", features: ["All sheets", "Custom ranges", "Print-ready"] },
  { id: "11", name: "PDF to JPG", slug: "pdf-to-jpg", description: "Convert each PDF page to high-quality JPG images", category: "pdf", icon: "Image", color: "#EC4899", isPremium: false, popularity: 91, inputType: "PDF", outputType: "JPG", features: ["High resolution", "Batch convert", "Quality control"] },
  { id: "12", name: "JPG to PDF", slug: "jpg-to-pdf", description: "Create a PDF document from JPG images", category: "pdf", icon: "ImagePlus", color: "#F97316", isPremium: false, popularity: 89, inputType: "JPG", outputType: "PDF", features: ["Multi-image", "Custom layout", "Auto-orient"] },
  { id: "13", name: "Image to PDF", slug: "image-to-pdf", description: "Convert any image format to PDF documents", category: "pdf", icon: "FileImage", color: "#14B8A6", isPremium: false, popularity: 86, inputType: "Image", outputType: "PDF", features: ["PNG, WEBP, BMP", "Batch convert", "Custom size"] },
  { id: "14", name: "Rotate PDF", slug: "rotate-pdf", description: "Rotate PDF pages to any angle with preview", category: "pdf", icon: "RotateCw", color: "#6366F1", isPremium: false, popularity: 78, inputType: "PDF", outputType: "PDF", features: ["90° rotation", "Select pages", "Preview"] },
  { id: "15", name: "Unlock PDF", slug: "unlock-pdf", description: "Remove password protection from PDF documents", category: "pdf", icon: "Unlock", color: "#EF4444", isPremium: true, popularity: 82, inputType: "PDF", outputType: "PDF", features: ["Remove password", "Print unlock", "Copy unlock"] },
  { id: "16", name: "Protect PDF", slug: "protect-pdf", description: "Add password protection and encryption to PDFs", category: "pdf", icon: "Lock", color: "#059669", isPremium: false, popularity: 80, inputType: "PDF", outputType: "PDF", features: ["Set password", "Permissions", "AES encryption"] },
  { id: "17", name: "Watermark PDF", slug: "watermark-pdf", description: "Add custom text or image watermarks to PDF pages", category: "pdf", icon: "Droplets", color: "#0EA5E9", isPremium: false, popularity: 76, inputType: "PDF", outputType: "PDF", features: ["Text watermark", "Image watermark", "Positioning"] },
  { id: "18", name: "Add Page Numbers", slug: "add-page-numbers", description: "Automatically add page numbers to your PDF", category: "pdf", icon: "Hash", color: "#8B5CF6", isPremium: false, popularity: 74, inputType: "PDF", outputType: "PDF", features: ["Custom position", "Font style", "Start number"] },
  { id: "19", name: "OCR PDF", slug: "ocr-pdf", description: "Make scanned PDFs searchable with AI-powered OCR", category: "pdf", icon: "ScanSearch", color: "#7C3AED", isPremium: true, popularity: 84, inputType: "PDF", outputType: "PDF", features: ["AI-powered", "Multi-language", "High accuracy"] },
  { id: "20", name: "Scan to PDF", slug: "scan-to-pdf", description: "Scan documents using your camera and save as PDF", category: "pdf", icon: "Camera", color: "#06B6D4", isPremium: false, popularity: 79, inputType: "Image", outputType: "PDF", features: ["Auto-crop", "Enhancement", "Multi-page"] },
  { id: "21", name: "Sign PDF", slug: "sign-pdf", description: "Add digital signatures to PDF documents", category: "pdf", icon: "PenTool", color: "#4F46E5", isPremium: true, popularity: 88, inputType: "PDF", outputType: "PDF", features: ["Draw signature", "Upload signature", "Date stamp"] },
  { id: "22", name: "Crop PDF", slug: "crop-pdf", description: "Crop and resize PDF page dimensions", category: "pdf", icon: "Crop", color: "#F43F5E", isPremium: false, popularity: 72, inputType: "PDF", outputType: "PDF", features: ["Visual cropping", "Margin control", "All pages"] },
  { id: "23", name: "Extract Pages", slug: "extract-pages", description: "Extract specific pages from a PDF document", category: "pdf", icon: "FileOutput", color: "#A855F7", isPremium: false, popularity: 81, inputType: "PDF", outputType: "PDF", features: ["Page selection", "Range extract", "Preview"] },
  { id: "24", name: "Repair PDF", slug: "repair-pdf", description: "Fix corrupted or damaged PDF files", category: "pdf", icon: "Wrench", color: "#F59E0B", isPremium: true, popularity: 70, inputType: "PDF", outputType: "PDF", features: ["Auto-repair", "Structure fix", "Recovery"] },

  // STUDENT TOOLS
  { id: "25", name: "Resume Builder", slug: "resume-builder", description: "Create professional resumes with AI-powered templates", category: "student", icon: "UserCheck", color: "#4F46E5", isPremium: false, popularity: 96, inputType: "Form", outputType: "PDF", features: ["ATS-friendly", "Templates", "AI suggestions"] },
  { id: "26", name: "CV Builder", slug: "cv-builder", description: "Build comprehensive CV documents for academic applications", category: "student", icon: "ClipboardList", color: "#7C3AED", isPremium: false, popularity: 90, inputType: "Form", outputType: "PDF", features: ["Academic format", "Publications", "References"] },
  { id: "27", name: "Assignment Formatter", slug: "assignment-formatter", description: "Format assignments according to university standards", category: "student", icon: "FileCheck", color: "#06B6D4", isPremium: false, popularity: 88, inputType: "DOCX", outputType: "PDF", features: ["APA/MLA/IEEE", "Auto-format", "Cover page"] },
  { id: "28", name: "Project Report Formatter", slug: "project-report-formatter", description: "Generate properly formatted project reports", category: "student", icon: "FileBarChart", color: "#10B981", isPremium: false, popularity: 85, inputType: "Form", outputType: "PDF", features: ["Table of contents", "Headers", "Page numbers"] },
  { id: "29", name: "Notes Converter", slug: "notes-converter", description: "Convert handwritten or typed notes between formats", category: "student", icon: "NotebookPen", color: "#F59E0B", isPremium: false, popularity: 82, inputType: "Multiple", outputType: "Multiple", features: ["Image to text", "PDF to notes", "MD export"] },
  { id: "30", name: "Citation Generator", slug: "citation-generator", description: "Generate citations in APA, MLA, IEEE, and more formats", category: "student", icon: "Quote", color: "#EC4899", isPremium: false, popularity: 91, inputType: "URL/Text", outputType: "Text", features: ["APA 7th", "MLA 9th", "Auto-detect"] },
  { id: "31", name: "Reference Generator", slug: "reference-generator", description: "Create reference lists and bibliographies automatically", category: "student", icon: "BookOpen", color: "#8B5CF6", isPremium: false, popularity: 87, inputType: "URL/ISBN", outputType: "Text", features: ["Auto-import", "Sort options", "Export"] },
  { id: "32", name: "CGPA Calculator", slug: "cgpa-calculator", description: "Calculate your CGPA with semester-wise grade input", category: "student", icon: "Calculator", color: "#3B82F6", isPremium: false, popularity: 93, inputType: "Form", outputType: "Display", features: ["Multi-semester", "Grade scale", "GPA history"] },
  { id: "33", name: "Percentage Calculator", slug: "percentage-calculator", description: "Quick percentage calculations for academics", category: "student", icon: "Percent", color: "#14B8A6", isPremium: false, popularity: 89, inputType: "Form", outputType: "Display", features: ["Mark to %", "Grade convert", "CGPA to %"] },
  { id: "34", name: "Attendance Calculator", slug: "attendance-calculator", description: "Track and calculate your attendance percentage", category: "student", icon: "CalendarCheck", color: "#F97316", isPremium: false, popularity: 86, inputType: "Form", outputType: "Display", features: ["Subject-wise", "Target calc", "History"] },
  { id: "35", name: "GPA Converter", slug: "gpa-converter", description: "Convert between different GPA scales worldwide", category: "student", icon: "ArrowLeftRight", color: "#6366F1", isPremium: false, popularity: 78, inputType: "Form", outputType: "Display", features: ["4.0 scale", "10.0 scale", "Letter grades"] },
  { id: "36", name: "Study Planner", slug: "study-planner", description: "Create optimized study schedules with AI assistance", category: "student", icon: "Calendar", color: "#A855F7", isPremium: false, popularity: 84, inputType: "Form", outputType: "Display", features: ["AI schedule", "Pomodoro", "Progress track"] },
  { id: "37", name: "Exam Countdown", slug: "exam-countdown", description: "Set countdowns for exams with preparation milestones", category: "student", icon: "Timer", color: "#EF4444", isPremium: false, popularity: 80, inputType: "Form", outputType: "Display", features: ["Multiple exams", "Reminders", "Milestones"] },
  { id: "38", name: "Timetable Generator", slug: "timetable-generator", description: "Generate organized class timetables automatically", category: "student", icon: "LayoutGrid", color: "#0EA5E9", isPremium: false, popularity: 83, inputType: "Form", outputType: "PDF", features: ["Auto-schedule", "Conflicts", "Export PDF"] },

  // AI TOOLS
  { id: "39", name: "AI Study Notes Generator", slug: "ai-study-notes", description: "Generate comprehensive study notes from any topic using AI", category: "ai", icon: "Sparkles", color: "#7C3AED", isPremium: true, popularity: 95, inputType: "Text", outputType: "Text/PDF", features: ["Topic-based", "Key points", "Diagrams"] },
  { id: "40", name: "AI Notes Summarizer", slug: "ai-notes-summarizer", description: "Summarize long notes into concise key points", category: "ai", icon: "Zap", color: "#4F46E5", isPremium: true, popularity: 93, inputType: "Text/PDF", outputType: "Text", features: ["Bullet points", "Key concepts", "TL;DR"] },
  { id: "41", name: "AI Assignment Assistant", slug: "ai-assignment-assistant", description: "Get AI help with understanding and structuring assignments", category: "ai", icon: "Bot", color: "#06B6D4", isPremium: true, popularity: 91, inputType: "Text", outputType: "Text", features: ["Structure help", "Research tips", "Outline"] },
  { id: "42", name: "AI Research Assistant", slug: "ai-research-assistant", description: "AI-powered research companion for academic work", category: "ai", icon: "Search", color: "#10B981", isPremium: true, popularity: 89, inputType: "Text", outputType: "Text", features: ["Source finding", "Analysis", "Literature review"] },
  { id: "43", name: "AI Resume Writer", slug: "ai-resume-writer", description: "Generate professional resume content with AI", category: "ai", icon: "Wand2", color: "#F59E0B", isPremium: true, popularity: 94, inputType: "Form", outputType: "Text", features: ["Tailored content", "Keywords", "ATS optimize"] },
  { id: "44", name: "AI Cover Letter Writer", slug: "ai-cover-letter", description: "Create tailored cover letters for any job application", category: "ai", icon: "Mail", color: "#EC4899", isPremium: true, popularity: 88, inputType: "Form", outputType: "Text", features: ["Job-specific", "Tone adjust", "Multiple drafts"] },
  { id: "45", name: "AI Grammar Fixer", slug: "ai-grammar-fixer", description: "Fix grammar, spelling, and improve writing quality", category: "ai", icon: "CheckCircle", color: "#22C55E", isPremium: false, popularity: 92, inputType: "Text", outputType: "Text", features: ["Grammar check", "Style improve", "Tone adjust"] },
  { id: "46", name: "AI PDF Summarizer", slug: "ai-pdf-summarizer", description: "Upload a PDF and get an AI-generated summary instantly", category: "ai", icon: "FileSearch", color: "#8B5CF6", isPremium: true, popularity: 90, inputType: "PDF", outputType: "Text", features: ["Full summary", "Chapter-wise", "Key takeaways"] },
  { id: "47", name: "AI Question Generator", slug: "ai-question-generator", description: "Generate practice questions from any study material", category: "ai", icon: "HelpCircle", color: "#3B82F6", isPremium: true, popularity: 87, inputType: "Text/PDF", outputType: "Text", features: ["MCQ", "Short answer", "Essay prompts"] },
  { id: "48", name: "AI Flashcard Generator", slug: "ai-flashcard-generator", description: "Create study flashcards automatically from your notes", category: "ai", icon: "Layers", color: "#A855F7", isPremium: true, popularity: 86, inputType: "Text/PDF", outputType: "Display", features: ["Auto-generate", "Spaced repetition", "Export"] },
  { id: "49", name: "AI Quiz Generator", slug: "ai-quiz-generator", description: "Generate interactive quizzes from any study content", category: "ai", icon: "Brain", color: "#F43F5E", isPremium: true, popularity: 85, inputType: "Text/PDF", outputType: "Display", features: ["Auto-grade", "Explanations", "Timer"] },
  { id: "50", name: "AI Mind Map Generator", slug: "ai-mind-map-generator", description: "Create visual mind maps from topics or notes using AI", category: "ai", icon: "GitBranch", color: "#06B6D4", isPremium: true, popularity: 83, inputType: "Text", outputType: "Display", features: ["Visual map", "Connections", "Export PNG"] },

  // UTILITY TOOLS
  { id: "51", name: "QR Code Generator", slug: "qr-code-generator", description: "Generate QR codes for URLs, text, contacts, and more", category: "utility", icon: "QrCode", color: "#4F46E5", isPremium: false, popularity: 90, inputType: "Text/URL", outputType: "Image", features: ["Custom colors", "Logo embed", "High-res"] },
  { id: "52", name: "QR Scanner", slug: "qr-scanner", description: "Scan and decode QR codes from images or camera", category: "utility", icon: "Scan", color: "#7C3AED", isPremium: false, popularity: 85, inputType: "Image", outputType: "Text", features: ["Camera scan", "Upload image", "History"] },
  { id: "53", name: "Barcode Generator", slug: "barcode-generator", description: "Create barcodes in various formats for any data", category: "utility", icon: "Barcode", color: "#06B6D4", isPremium: false, popularity: 75, inputType: "Text", outputType: "Image", features: ["Code128", "EAN-13", "Custom size"] },
  { id: "54", name: "Barcode Scanner", slug: "barcode-scanner", description: "Scan and decode barcodes from images or camera", category: "utility", icon: "ScanLine", color: "#10B981", isPremium: false, popularity: 72, inputType: "Image", outputType: "Text", features: ["Multi-format", "Camera scan", "Batch scan"] },
  { id: "55", name: "Text Extractor", slug: "text-extractor", description: "Extract text from images and scanned documents", category: "utility", icon: "Type", color: "#F59E0B", isPremium: false, popularity: 88, inputType: "Image", outputType: "Text", features: ["OCR powered", "Multi-language", "Copy text"] },
  { id: "56", name: "Word Counter", slug: "word-counter", description: "Count words, characters, sentences, and paragraphs", category: "utility", icon: "Hash", color: "#EC4899", isPremium: false, popularity: 86, inputType: "Text", outputType: "Display", features: ["Real-time", "Reading time", "Keyword density"] },
  { id: "57", name: "Character Counter", slug: "character-counter", description: "Count characters with and without spaces", category: "utility", icon: "TextCursor", color: "#8B5CF6", isPremium: false, popularity: 82, inputType: "Text", outputType: "Display", features: ["With/without spaces", "Line count", "Paragraph count"] },
  { id: "58", name: "Unit Converter", slug: "unit-converter", description: "Convert between different units of measurement", category: "utility", icon: "ArrowRightLeft", color: "#3B82F6", isPremium: false, popularity: 80, inputType: "Form", outputType: "Display", features: ["Length", "Weight", "Temperature"] },
  { id: "59", name: "Currency Converter", slug: "currency-converter", description: "Real-time currency conversion with live exchange rates", category: "utility", icon: "DollarSign", color: "#22C55E", isPremium: false, popularity: 84, inputType: "Form", outputType: "Display", features: ["Live rates", "150+ currencies", "History"] },
  { id: "60", name: "Password Generator", slug: "password-generator", description: "Generate strong, secure passwords with custom rules", category: "utility", icon: "KeyRound", color: "#EF4444", isPremium: false, popularity: 81, inputType: "Form", outputType: "Text", features: ["Custom length", "Special chars", "Strength meter"] },
];

export const categories = [
  { id: "all", name: "All Tools", icon: "Grid3X3", count: tools.length },
  { id: "pdf", name: "PDF Tools", icon: "FileText", count: tools.filter(t => t.category === "pdf").length, description: "Convert, edit, merge, split, and manage PDF files" },
  { id: "student", name: "Student Tools", icon: "GraduationCap", count: tools.filter(t => t.category === "student").length, description: "Academic tools for students and educators" },
  { id: "ai", name: "AI Tools", icon: "Sparkles", count: tools.filter(t => t.category === "ai").length, description: "AI-powered productivity tools" },
  { id: "utility", name: "Utility Tools", icon: "Wrench", count: tools.filter(t => t.category === "utility").length, description: "Essential utility tools for everyday use" },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find(t => t.slug === slug);
}

export function getToolsByCategory(category: string): Tool[] {
  if (category === "all") return tools;
  return tools.filter(t => t.category === category);
}

export function searchTools(query: string): Tool[] {
  const lower = query.toLowerCase();
  return tools.filter(t =>
    t.name.toLowerCase().includes(lower) ||
    t.description.toLowerCase().includes(lower) ||
    t.category.toLowerCase().includes(lower)
  );
}
