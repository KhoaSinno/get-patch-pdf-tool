# PDF Batch Downloader & Merger

## Introduction

**PDF Batch Downloader & Merger** is a Node.js command-line tool designed to automate the process of downloading sequentially numbered PDF files from a remote server and merging them into a single consolidated PDF document. This tool is particularly useful when dealing with large documents that have been split into multiple batch files (e.g., `batch_1.pdf`, `batch_2.pdf`, `batch_3.pdf`, etc.) and need to be reassembled into one cohesive file.

The tool intelligently downloads PDF files in sequence until no more files are available, then seamlessly merges all downloaded files while preserving their original page order and quality. It provides real-time progress feedback during both the downloading and merging phases, making it easy to track the process.

## Features

- 🚀 **Automated Sequential Download**: Automatically downloads PDF files in sequential order (batch_1.pdf, batch_2.pdf, etc.)
- 🔄 **Intelligent Error Handling**: Stops gracefully when no more files are available (404 errors)
- 📑 **PDF Merging**: Combines all downloaded PDFs into a single document
- ✨ **Preserves Quality**: Maintains original PDF quality and formatting during the merge process
- 📊 **Real-time Progress**: Displays download and merge progress in the console
- ⚡ **Memory Efficient**: Processes files in batches without overwhelming system resources
- 🎯 **Easy Configuration**: Simple URL and output file configuration

## Prerequisites

- Node.js (version 12 or higher)
- npm (Node Package Manager)

## Installation

1. Clone this repository or download the source code:

```bash
git clone <repository-url>
cd get-patch-pdf-tool
```

1. Install dependencies:

```bash
npm install
```

## Usage

1. **Configure the tool**: Open `merge-pdf.js` and modify the following constants:
   - `BASE_URL`: The base URL where your PDF batch files are hosted
   - `OUTPUT_FILE`: The desired name for your merged PDF file

   Example:

   ```javascript
   const BASE_URL = 'https://example.com/pdf_batches/';
   const OUTPUT_FILE = 'merged_output.pdf';
   ```

2. **Run the tool**:

   ```bash
   node merge-pdf.js
   ```

3. **Monitor progress**: The tool will display real-time progress as it downloads and merges files:

   ```
   --- Bắt đầu quy trình tải file ---
   Đang tải batch_1.pdf... ✅ Xong
   Đang tải batch_2.pdf... ✅ Xong
   ...
   --- Đang tiến hành ghép file (Merge) ---
   Đã ghép xong batch_1.pdf
   Đã ghép xong batch_2.pdf
   ...
   🎉 HOÀN THÀNH! File của bạn: /path/to/merged_output.pdf
   ```

## How It Works

1. **Download Phase**: The tool starts by downloading `batch_1.pdf` from the specified URL and increments the batch number for each subsequent file. It continues downloading until it receives a 404 error, indicating no more files are available.

2. **Merge Phase**: Once all files are downloaded, the tool uses `pdf-lib` to create a new PDF document and copies all pages from each downloaded PDF into the merged document, maintaining the original order.

3. **Save Phase**: The final merged PDF is saved to the specified output file location.

## Dependencies

- **axios**: For making HTTP requests to download PDF files
- **pdf-lib**: For PDF manipulation and merging operations

## Error Handling

The tool includes robust error handling:

- Gracefully stops when encountering 404 errors (no more files to download)
- Reports download errors with descriptive messages
- Handles PDF merging errors with appropriate error messages

## Use Cases

- Downloading and merging course materials split into multiple PDFs
- Consolidating documentation distributed across multiple batch files
- Archiving sequentially numbered PDF documents
- Combining split PDF exports from web applications

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue in the repository.
