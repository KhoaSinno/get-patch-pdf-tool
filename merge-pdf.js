const axios = require('axios');
const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

// Cấu hình đường dẫn gốc (Bỏ phần batch_1.pdf đi, chỉ lấy thư mục chứa)
const BASE_URL = 'https://tutorial.aivietnam.edu.vn/pdf_batches/pdf_8c2e822b1cd81a4726bee751c054c755078360f9b13df4196c7efbcca486a432/';
const OUTPUT_FILE = 'ai_vn_rag.pdf';

async function downloadAndMerge() {
    let index = 1;
    let keepGoing = true;
    const pdfBuffers = []; // Chứa dữ liệu của các file PDF tải về

    console.log('--- Bắt đầu quy trình tải file ---');

    // 1. Vòng lặp tải file
    while (keepGoing) {
        const fileName = `batch_${index}.pdf`;
        const url = `${BASE_URL}${fileName}`;

        try {
            process.stdout.write(`Đang tải ${fileName}... `);

            // Tải file dưới dạng ArrayBuffer
            const response = await axios.get(url, { responseType: 'arraybuffer' });

            if (response.status === 200) {
                pdfBuffers.push(response.data);
                console.log('✅ Xong');
                index++;
            }
        } catch (error) {
            // Nếu gặp lỗi 404 nghĩa là đã hết file để tải
            if (error.response && error.response.status === 404) {
                console.log('\n🚫 Không tìm thấy file tiếp theo. Dừng tải.');
                keepGoing = false;
            } else {
                console.error(`\n❌ Lỗi khi tải file ${fileName}:`, error.message);
                keepGoing = false; // Dừng nếu gặp lỗi nghiêm trọng khác
            }
        }
    }

    if (pdfBuffers.length === 0) {
        console.log('Không tải được file nào cả.');
        return;
    }

    // 2. Quy trình Merge file
    console.log('\n--- Đang tiến hành ghép file (Merge) ---');
    try {
        // Tạo một document PDF mới
        const mergedPdf = await PDFDocument.create();

        for (let i = 0; i < pdfBuffers.length; i++) {
            // Load từng file PDF đã tải
            const pdfDoc = await PDFDocument.load(pdfBuffers[i]);

            // Copy tất cả các trang của file đó
            const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());

            // Add trang vào file mới
            copiedPages.forEach((page) => mergedPdf.addPage(page));
            console.log(`Đã ghép xong batch_${i + 1}.pdf`);
        }

        // 3. Lưu file
        const mergedPdfBytes = await mergedPdf.save();
        fs.writeFileSync(OUTPUT_FILE, mergedPdfBytes);

        console.log('------------------------------------------------');
        console.log(`🎉 HOÀN THÀNH! File của bạn: ${path.resolve(OUTPUT_FILE)}`);

    } catch (err) {
        console.error('Lỗi khi ghép file:', err);
    }
}

// Chạy hàm
downloadAndMerge();