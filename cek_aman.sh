#!/bin/bash

# Warna supaya enak dilihat
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}======================================================${NC}"
echo -e "${YELLOW}   DETEKTIF KEAMANAN SERVER (VERIFIKASI FINAL)   ${NC}"
echo -e "${YELLOW}======================================================${NC}"
echo ""

# 1. CEK SEWAUNLOCKTOOL (TARGET UTAMA)
echo -e "${YELLOW}[1] Menganalisis sewaunlocktool-web...${NC}"
VERSI_SEWA=$(docker exec sewaunlocktool-web-1 npm list next 2>/dev/null | grep "next@" | head -n 1)
if [[ $VERSI_SEWA == *"15.4.10"* ]]; then
    echo -e "    Status: ${GREEN}AMAN (Terdeteksi Next.js 15.4.10)${NC}"
else
    echo -e "    Status: ${RED}BAHAYA! Terdeteksi: $VERSI_SEWA (Harusnya 15.4.10)${NC}"
fi

# 2. CEK WEDDING FRONTEND
echo -e "${YELLOW}[2] Menganalisis wedding-frontend...${NC}"
VERSI_WEDDING=$(docker exec wedding-frontend npm list next 2>/dev/null | grep "next@" | head -n 1)
if [[ $VERSI_WEDDING == *"14.2.35"* ]]; then
    echo -e "    Status: ${GREEN}AMAN (Terdeteksi Next.js 14.2.35)${NC}"
else
    echo -e "    Status: ${RED}BAHAYA! Terdeteksi: $VERSI_WEDDING (Harusnya 14.2.35)${NC}"
fi

echo ""

# 3. CEK TUYUL MINING (PROCESS CHECK)
echo -e "${YELLOW}[3] Memburu Proses 'xmrig' (Miner)...${NC}"
if pgrep -x "xmrig" >/dev/null; then
    echo -e "    Status: ${RED}BAHAYA! Ada proses xmrig berjalan!${NC}"
else
    echo -e "    Status: ${GREEN}BERSIH (Tidak ada miner berjalan)${NC}"
fi

# 4. CEK BEBAN CPU
echo -e "${YELLOW}[4] Cek Beban CPU Saat Ini...${NC}"
CPU_IDLE=$(top -b -n 1 | grep "Cpu(s)" | awk '{print $8}')
# Ambil angka depan sebelum koma
IDLE_INT=${CPU_IDLE%.*}

if [ "$IDLE_INT" -gt 80 ]; then
    echo -e "    Status: ${GREEN}AMAN (CPU Santai, Idle: $CPU_IDLE%)${NC}"
else
    echo -e "    Status: ${RED}WASPADA (CPU Sibuk, Idle cuma: $CPU_IDLE%)${NC}"
    echo "    Cek manual dengan 'top' jika ini mencurigakan."
fi

echo ""

# 5. CEK SISA SAMPAH MALWARE DI /tmp
echo -e "${YELLOW}[5] Menyapu Folder /tmp (Tempat persembunyian favorit malware)...${NC}"
if ls -la /tmp | grep -q "AppleWebKit"; then
     echo -e "    Status: ${RED}KETEMU JEJAK! Ada folder 'AppleWebKit' palsu di /tmp.${NC}"
     echo "    Saran: Jalankan 'rm -rf /tmp/AppleWebKit*' untuk hapus."
else
     echo -e "    Status: ${GREEN}BERSIH (Tidak ada folder penyamaranWebKit)${NC}"
fi

if ls -la /tmp | grep -q "xmrig"; then
     echo -e "    Status: ${RED}KETEMU JEJAK! Ada file 'xmrig' di /tmp.${NC}"
else
     echo -e "    Status: ${GREEN}BERSIH (Tidak ada file xmrig)${NC}"
fi

echo ""
echo -e "${YELLOW}======================================================${NC}"
echo -e "KESIMPULAN:"
echo "Jika semua berwarna HIJAU, server kamu 100 Juta Miliar Persen Aman."
echo -e "${YELLOW}======================================================${NC}"
