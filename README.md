# Hono-Chain: Backend to Blockchain Integration 🔗

Sebuah project pembelajaran (learning project) yang menghubungkan backend modern menggunakan [Hono.js](https://hono.dev/) dengan jaringan Blockchain (EVM compatible) menggunakan `ethers.js` v6. Project ini berjalan di atas runtime [Bun](https://bun.sh/), yang membuatnya sangat cepat dan ringan.

Secara fungsional, project ini bertindak sebagai jembatan (API) untuk menyimpan dan mengambil _file hash_ (seperti IPFS CID atau hash referensi file) yang diikat dengan `userId` dan `chatId` ke dalam Smart Contract `FileManager` di blockchain.

## 🚀 Fitur Utama

- **Bun Runtime:** Menggunakan Bun untuk manajemen package, runtime, dan local server yang sangat cepat.
- **Hono.js:** Framework backend minimalis dan super cepat.
- **Ethers.js v6:** Menangani koneksi RPC, penandatanganan transaksi (signing), dan pemanggilan fungsi Smart Contract.
- **TypeScript:** Sepenuhnya dikembangkan dengan TypeScript.
- **Smart Contract Integration:** Terhubung dengan Smart Contract kustom untuk menyimpan metadata file (`addFile`, `getChatFile`, `getUserFiles`).

## 📋 Prasyarat (Prerequisites)

Pastikan Anda sudah menginstall perangkat lunak berikut:

- [Bun](https://bun.sh/) (Minimal versi terbaru)
- Dompet Web3 / Akun (seperti MetaMask) yang memiliki Private Key dan saldo koin native (misal: Sepolia ETH) untuk membayar _gas fee_.
- Endpoint RPC (seperti [Infura](https://infura.io/), [Alchemy](https://www.alchemy.com/), atau public RPC).

## 🛠️ Instalasi & Persiapan

1. **Clone & Install Dependencies**
   Buka terminal di dalam folder project dan jalankan:

   ```bash
   bun install
   ```

2. **Konfigurasi Environment (`.env`)**
   Buat sebuah file bernama `.env` di root direktori project, lalu isi dengan kredensial berikut:

   ```env
   # Endpoint RPC Jaringan Blockchain yang kamu gunakan
   RPC_URL="https://sepolia.infura.io/v3/API_KEY_KAMU"

   # Private Key dompet yang akan membayar gas fee transaksi (awali dengan 0x)
   # JANGAN PERNAH MEMBAGIKAN PRIVATE KEY INI KE PUBLIK!
   PRIVATE_KEY="0x_PRIVATE_KEY_DOMPET_KAMU"

   # Address dari Smart Contract FileManager yang sudah di-deploy
   CONTRACT_ADDRESS="0x_ADDRESS_SMART_CONTRACT"
   ```

## 💻 Cara Menjalankan Server

Untuk menjalankan server backend dalam mode _development_ (dengan hot-reload):

```bash
bun run dev
```

Server akan berjalan dan siap menerima request.

## 📡 API Endpoints

Berikut adalah daftar endpoint API yang tersedia:

### 1. Cek Status Server

- **URL**: `/`
- **Method**: `GET`
- **Response**: `Hello Hono!` (teks)

### 2. Simpan Hash File ke Blockchain

- **URL**: `/upload`
- **Method**: `POST`
- **Body** (JSON):
  ```json
  {
    "userId": "user_123",
    "chatId": "chat_001",
    "fileHash": "QmYourIpfsHashOrAnyString"
  }
  ```
- **Deskripsi**: Menulis data ke blockchain melalui fungsi `addFile` di Smart Contract. Akan memakan waktu beberapa detik karena menunggu transaksi ditambang (mined).
- **Response Sukses**:
  ```json
  {
    "success": true,
    "txHash": "0x_hash_transaksi_blockchain"
  }
  ```

### 3. Ambil Detail File Berdasarkan Chat ID

- **URL**: `/file?userId={id}&chatId={id}`
- **Method**: `GET`
- **Query Params**:
  - `userId` (string)
  - `chatId` (string)
- **Deskripsi**: Membaca data spesifik dari Smart Contract menggunakan fungsi `getChatFile` tanpa dikenakan gas fee (hanya _view_).
- **Response Sukses**:
  ```json
  {
    "success": true,
    "data": {
      "chatId": "chat_001",
      "fileHash": "QmYourIpfsHashOrAnyString",
      "createdAt": "1718912345",
      "owner": "0x_address_pemilik"
    }
  }
  ```

### 4. Ambil Semua File Milik User

- **URL**: `/user-file?userId={id}`
- **Method**: `GET`
- **Query Params**:
  - `userId` (string)
- **Deskripsi**: Mengambil riwayat semua file hash yang pernah diunggah oleh `userId` tertentu menggunakan fungsi `getUserFiles`.
- **Response Sukses**:
  ```json
  {
    "success": true,
    "data": [
      {
        "chatId": "chat_001",
        "fileHash": "QmYourIpfs...",
        "createdAt": "1718912345",
        "owner": "0x_address_pemilik"
      }
    ]
  }
  ```

## 🔐 Keamanan & Catatan Penting

- **Private Key**: Server ini dirancang sebagai sistem "backend wallet" dimana server sendiri yang menandatangani transaksi ke blockchain (bukan user langsung melalui browser). Pastikan `.env` ter-include di `.gitignore`.
- **Tipe Data BigInt**: Data waktu (`createdAt`) dari Smart Contract Ethereum dikembalikan dalam bentuk `BigInt`. Kode ini sudah mengatasinya dengan mengonversi `BigInt` menjadi `String` `.toString()` sebelum di-return sebagai JSON.

---

_Dibuat untuk tujuan pembelajaran Web3 Backend Integration._
