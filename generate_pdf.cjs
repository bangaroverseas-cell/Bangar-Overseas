const { jsPDF } = require("jspdf");

const doc = new jsPDF();
doc.setFontSize(22);
doc.text("BANGAR OVERSEAS", 20, 20);
doc.setFontSize(16);
doc.text("PREMIUM AGRICULTURAL PRODUCTS", 20, 30);
doc.text("EXPORTER & GLOBAL SUPPLIER", 20, 40);

doc.setFontSize(14);
doc.text("Export Quality For Global Markets", 20, 60);

doc.addPage();
doc.setFontSize(18);
doc.text("Dry Turmeric Fingers", 20, 20);
doc.setFontSize(12);
doc.text("Our premium quality Dry Turmeric Fingers are carefully selected", 20, 35);
doc.text("and processed to maintain their natural color, robust aroma,", 20, 42);
doc.text("and strict export-grade quality.", 20, 49);

doc.text("Product Specifications:", 20, 70);
doc.text("- Product Name: Dry Turmeric Fingers", 20, 80);
doc.text("- Quality: Premium Export Quality", 20, 87);
doc.text("- Origin: India", 20, 94);
doc.text("- Color: Natural Bright Yellow", 20, 101);
doc.text("- Polish Type: Double Polish", 20, 108);
doc.text("- Form: Whole Fingers", 20, 115);
doc.text("- Shelf Life: Long Shelf Life", 20, 122);

doc.addPage();
doc.setFontSize(18);
doc.text("Why Partner With Us?", 20, 20);
doc.setFontSize(12);
doc.text("- Premium Quality", 20, 35);
doc.text("- Direct Supplier", 20, 45);
doc.text("- Competitive Pricing", 20, 55);
doc.text("- Reliable Communication", 20, 65);
doc.text("- Bulk Supply Available", 20, 75);

doc.text("Target Markets:", 20, 95);
doc.text("- UAE / Middle East Importers", 20, 105);
doc.text("- Global Agricultural Wholesalers", 20, 115);
doc.text("- Large Scale Food Processing", 20, 125);

doc.addPage();
doc.setFontSize(18);
doc.text("BANGAR OVERSEAS", 20, 20);
doc.setFontSize(12);
doc.text("Your Trusted Source for Premium Agricultural Products", 20, 30);

doc.text("Phone / WhatsApp: +91 7517411065", 20, 50);
doc.text("Email: bangaroverseas@gmail.com", 20, 60);

const fs = require('fs');
doc.save("public/catalog.pdf");
console.log("PDF generated properly.");
