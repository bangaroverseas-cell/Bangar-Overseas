const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument();
doc.pipe(fs.createWriteStream('public/catalog.pdf'));

doc.fontSize(25).text('BANGAR OVERSEAS', 100, 80);
doc.fontSize(15).text('PREMIUM AGRICULTURAL PRODUCTS', 100, 115);
doc.fontSize(12).text('EXPORTER & GLOBAL SUPPLIER', 100, 140);
doc.moveDown();

doc.fontSize(18).text('Export Quality For Global Markets');
doc.addPage();

doc.fontSize(20).text('Dry Turmeric Fingers');
doc.fontSize(12).text('Our premium quality Dry Turmeric Fingers are carefully selected and processed to maintain their natural color, robust aroma, and strict export-grade quality. Cultivated in the rich soils of India, they are ideally suited for spice industries, food processing companies, wholesalers, and international importers who demand nothing but the absolute best.');
doc.moveDown();
doc.fontSize(16).text('Product Specifications');
doc.fontSize(12).text('Product Name: Dry Turmeric Fingers\nQuality: Premium Export Quality\nOrigin: India\nColor: Natural Bright Yellow\nPolish Type: Double Polish\nForm: Whole Fingers\nShelf Life: Long Shelf Life\nPackaging: PP Bags\nSupply Capacity: Bulk Quantity Available\nStorage: Cool & Dry Place\nUsage: Spice, Food Processing, Ayurveda');
doc.addPage();

doc.fontSize(20).text('Why Partner With Us?');
doc.fontSize(12).text('- Premium Quality\n- Direct Supplier\n- Competitive Pricing\n- Reliable Communication\n- Bulk Supply Available\n- Export Focused Service');
doc.moveDown();
doc.fontSize(16).text('Target Markets');
doc.fontSize(12).text('- UAE / Middle East Importers\n- Global Agricultural Wholesalers\n- Large Scale Food Processing');
doc.addPage();

doc.fontSize(25).text('BANGAR OVERSEAS');
doc.fontSize(12).text('Premium Export Quality Agricultural Products for Global Markets\n\nYour Trusted Source for Premium Agricultural Products\n\nPhone / WhatsApp: +91 7517411065\nEmail: bangaroverseas@gmail.com\nWebsite: deft-longma-eadbfb.netlify.app');

doc.end();
console.log('PDF generated properly with pdfkit');
