# 🔐 SecureSign

> A comprehensive web-based cryptography application for digital signing and document integrity verification.

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)

**SecureSign** is a full-stack educational cryptography tool that implements RSA-2048 asymmetric encryption, digital signatures, and cryptographic hashing. Built as part of the B.Tech CSE 6th Semester Network Security course, it demonstrates practical applications of modern cryptographic algorithms.

---

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Prerequisites](#prerequisites)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Usage Guide](#-usage-guide)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Cryptographic Algorithms](#cryptographic-algorithms)
- [Syllabus Coverage](#syllabus-coverage)
- [Author](#author)
- [License](#license)

---

## ✨ Features

| Feature                       | Description                                                     |
| ----------------------------- | --------------------------------------------------------------- |
| **🔑 RSA Key Generation**     | Generate and download 2048-bit RSA key pairs in PEM format      |
| **✍️ Digital Signing**        | Sign any document or text using your private key                |
| **✔️ Signature Verification** | Verify document authenticity and detect tampering               |
| **📊 Hash Explorer**          | Compute multiple hash algorithms (MD5, SHA-1, SHA-256, SHA-512) |
| **📤 File Support**           | Upload and process files of any size                            |
| **🎨 User-Friendly UI**       | Clean, intuitive web interface for all operations               |
| **⚡ Real-time Processing**   | Instant hash computation and signature verification             |

---

## 🏗️ Architecture

```mermaid
graph TB
    Client["🖥️ Client Browser"]
    UI["🎨 Frontend<br/>HTML/CSS/JavaScript"]
    Server["🔧 Express Server<br/>Node.js"]
    Crypto["🔐 Crypto Module<br/>RSA, Hash, Sign"]
    FileSystem["💾 File System<br/>Key Storage"]

    Client -->|HTTP/HTTPS| UI
    UI -->|API Requests| Server
    Server -->|Cryptographic Ops| Crypto
    Crypto -->|Read/Write Keys| FileSystem
    Crypto -->|Response| Server
    Server -->|JSON Response| UI
    UI -->|Display Results| Client

    style Client fill:#e1f5ff
    style UI fill:#fff3e0
    style Server fill:#f3e5f5
    style Crypto fill:#e8f5e9
    style FileSystem fill:#fce4ec
```

---

## Prerequisites

- **Node.js** v18 or higher ([Download](https://nodejs.org))
- **npm** (comes with Node.js)
- **Git** for version control
- **Browser** with modern JavaScript support (Chrome, Firefox, Safari, Edge)

---

## 📥 Installation

### 1. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/securesign.git

# Navigate to project directory
cd securesign
```

### 2. Install Dependencies

```bash
npm install
```

This will install:

- `express` - Web framework
- `multer` - File upload handling
- `node-forge` - Cryptography library
- `nodemon` (dev) - Auto-reload server during development

### 3. Verify Installation

```bash
npm list
```

---

## 🚀 Quick Start

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

### Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

> **Note:** The server runs on port 3000 by default.

---

## 📖 Usage Guide

### 1️⃣ Generate RSA Key Pair

1. Click **"Generate New RSA Keys"** button
2. Keys are generated in PEM format (PKCS#8 for private, SPKI for public)
3. Download keys or copy them to clipboard
4. **Keep your private key secure!**

### 2️⃣ Sign a Document

1. Paste your **private key** in the designated field
2. Choose to:
   - Enter text directly, OR
   - Upload a file
3. Click **"Sign Document"**
4. View and download the generated signature

### 3️⃣ Verify a Signature

1. Paste the **public key**
2. Upload the original document/text
3. Paste the signature to verify
4. Click **"Verify Signature"**
5. System displays verification result (✅ Valid or ❌ Invalid)

### 4️⃣ Compute Hashes

1. Enter text or upload file
2. Hashes are computed automatically
3. View results for:
   - **MD5**
   - **SHA-1**
   - **SHA-256**
   - **SHA-512**
4. Copy individual hashes to clipboard

---

## 📁 Project Structure

```
securesign/
├── 📄 README.md              # Project documentation
├── 📄 package.json           # Dependencies & scripts
├── 📄 .gitignore             # Git ignore rules
├── 🔧 server.js              # Express backend (main file)
│
├── 📂 public/                # Frontend assets (served by Express)
│   ├── 📄 index.html         # Main UI template
│   ├── 📂 css/
│   │   └── 📄 style.css      # Styling (responsive design)
│   └── 📂 js/
│       └── 📄 app.js         # Frontend logic & API calls
│
└── 📂 latex report/          # Academic report & documentation
    └── 📄 *.tex, *.pdf       # LaTeX source and compiled report
```

### File Descriptions

| File                   | Purpose                                              |
| ---------------------- | ---------------------------------------------------- |
| `server.js`            | Express server with RSA, hashing, and signature APIs |
| `public/index.html`    | HTML structure with Bootstrap styling                |
| `public/css/style.css` | Custom CSS for UI components                         |
| `public/js/app.js`     | JavaScript for client-side interactions              |
| `package.json`         | Project metadata and dependencies                    |
| `latex report/`        | Academic report in LaTeX format with PDF compilation |

---

## 🔄 How It Works

### Workflow Diagram

```mermaid
graph LR
    A["📥 Input<br/>Text/File"] --> B{Operation}
    B -->|Generate| C["🔑 Generate RSA<br/>Key Pair"]
    B -->|Sign| D["✍️ Sign Document<br/>with Private Key"]
    B -->|Verify| E["✔️ Verify Signature<br/>with Public Key"]
    B -->|Hash| F["📊 Compute Hash<br/>MD5/SHA-1/256/512"]

    C --> G["📤 Output<br/>Private & Public Keys"]
    D --> H["📤 Output<br/>Digital Signature"]
    E --> I["📤 Output<br/>Verification Result"]
    F --> J["📤 Output<br/>Hash Values"]

    style A fill:#e3f2fd
    style B fill:#fff9c4
    style C fill:#c8e6c9
    style D fill:#ffe0b2
    style E fill:#f8bbd0
    style F fill:#b2dfdb
    style G fill:#f1f8e9
    style H fill:#f1f8e9
    style I fill:#f1f8e9
    style J fill:#f1f8e9
```

### API Endpoints

```mermaid
graph TB
    Server["Express Server"]

    GET1["GET /api/generate-keys"]
    POST1["POST /api/sign"]
    POST2["POST /api/verify"]
    POST3["POST /api/hash"]

    Server --> GET1
    Server --> POST1
    Server --> POST2
    Server --> POST3

    GET1 -->|Returns| Out1["Private Key<br/>Public Key"]
    POST1 -->|Returns| Out2["Digital Signature"]
    POST2 -->|Returns| Out3["Verification Status"]
    POST3 -->|Returns| Out4["MD5, SHA-1<br/>SHA-256, SHA-512"]

    style Server fill:#e1bee7
    style GET1 fill:#c5e1a5
    style POST1 fill:#ffccbc
    style POST2 fill:#ffccbc
    style POST3 fill:#ffccbc
```

---

## Cryptographic Algorithms

### RSA-2048 Encryption

- **Key Size:** 2048 bits
- **Format:** PEM (PKCS#8 private, SPKI public)
- **Use Case:** Digital signatures with strong security
- **Implementation:** Node.js built-in `crypto` module

### Hashing Algorithms

| Algorithm   | Output Size | Use Case                              |
| ----------- | ----------- | ------------------------------------- |
| **MD5**     | 128-bit     | Legacy (Not recommended for security) |
| **SHA-1**   | 160-bit     | Legacy (Deprecated for signatures)    |
| **SHA-256** | 256-bit     | Recommended for modern applications   |
| **SHA-512** | 512-bit     | Maximum security, recommended         |

---

## 📚 Syllabus Coverage

This project covers multiple units from the Network Security curriculum:

✅ **Unit I: RSA Cryptosystem**

- RSA algorithm theory and implementation
- Key generation and management
- Encryption/decryption operations

✅ **Unit II: Hash Functions & Digital Signatures**

- MD5, SHA-1, SHA-256 hash functions
- Digital signature standard (DSS)
- HMAC and signature verification

✅ **Lab Assignments Covered:**

- Lab 2b: RSA Implementation
- Lab 2d: MD5 Hash Computation
- Lab 2e: SHA-1 Hash Computation
- Lab 3: Digital Signature Standard
- Lab 4: Secure Data Protection

---

## 👨‍💻 Author

**Vishnu Kant**  
📧 Email: [vishnukant844121@gmail.com](mailto:vishnukant844121@gmail.com)  
🎓 B.Tech CSE (6th Semester) | Network Security Project  
📅 Created: 2026

---

## 📄 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork and submit pull requests.

---

## ⚠️ Security Disclaimer

> **Warning:** This is an **educational project**. While it implements standard cryptographic algorithms, it should **NOT** be used for real-world security-critical applications. For production use, consult professional security experts and use battle-tested libraries.

---

## 🎯 Getting Help

- 📖 Read the [Installation](#-installation) section
- 🚀 Follow the [Quick Start](#-quick-start) guide
- 📖 Check the [Usage Guide](#-usage-guide)
- 💬 Open an issue for bugs or feature requests

---

**Made with ❤️ for learning cryptography**
