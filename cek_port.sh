#!/bin/bash

# Warna-warni indikator
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}======================================================${NC}"
echo -e "${BLUE}       INSPEKSI PORT & FIREWALL (SATPAM DIGITAL)      ${NC}"
echo -e "${BLUE}======================================================${NC}"
echo ""

# 1. CEK STATUS FIREWALL (UFW)
echo -e "${YELLOW}[1] Mengecek Status Firewall (UFW)...${NC}"
UFW_STATUS=$(sudo ufw status | grep "Status: active")

if [[ ! -z "$UFW_STATUS" ]]; then
    echo -e "    Status: ${GREEN}AKTIF (Mantap!)${NC}"
else
    echo -e "    Status: ${RED}MATI (BAHAYA! Jalankan 'ufw enable' sekarang!)${NC}"
    echo -e "    ${RED}Sistem pemeriksaan berhenti karena Firewall mati.${NC}"
    exit 1
fi

echo ""

# 2. CEK PORT WAJIB (Harus Dibuka/ALLOW)
echo -e "${YELLOW}[2] Mengecek Port Pintu Utama (Harus ALLOW)...${NC}"
# Cek SSH (22)
if sudo ufw status | grep -q "22/tcp.*ALLOW"; then
    echo -e "    SSH (22): ${GREEN}AMAN (Terbuka untuk admin)${NC}"
else
    echo -e "    SSH (22): ${RED}TERKUNCI? (Hati-hati, nanti gak bisa login!)${NC}"
fi

# Cek Web (80/443)
if sudo ufw status | grep -q "80/tcp.*ALLOW" || sudo ufw status | grep -q "Nginx Full.*ALLOW"; then
    echo -e "    WEB (80): ${GREEN}AMAN (Website bisa diakses)${NC}"
else
    echo -e "    WEB (80): ${RED}TERTUTUP (Website kamu mungkin gak bisa dibuka)${NC}"
fi

echo ""

# 3. CEK PORT BAHAYA (Harus DIBLOKIR/Tidak ada di list Allow)
echo -e "${YELLOW}[3] Mengecek Pintu Belakang (Harus TERTUTUP)...${NC}"
echo "    (Mengecek: 8080-API, 5432-Postgres, 6379-Redis, 3000-NextJS)"

DANGER_PORTS=("8080" "5432" "6379" "3000")
SAFE=true

for PORT in "${DANGER_PORTS[@]}"; do
    # Kita cari apakah port ini di-ALLOW dari Anywhere (Bahaya)
    if sudo ufw status | grep "$PORT.*ALLOW.*Anywhere"; then
        echo -e "    Port $PORT: ${RED}BAHAYA! Port ini terekspos ke publik!${NC}"
        SAFE=false
    else
        # Kalau tidak ada di list ALLOW, berarti defaultnya keblokir (Aman)
        echo -e "    Port $PORT: ${GREEN}AMAN (Tertutup/Terlindungi)${NC}"
    fi
done

if [ "$SAFE" = true ]; then
    echo -e "    --> ${GREEN}Kesimpulan: Tidak ada pintu belakang yang terbuka lebar.${NC}"
else
    echo -e "    --> ${RED}Kesimpulan: Ada kebocoran! Cek 'ufw status' manual.${NC}"
fi

echo ""

# 4. CEK DOCKER BINDING (SCANNING JEROAN)
echo -e "${YELLOW}[4] Scan Aplikasi yang 'Mendengarkan' (Listening Ports)...${NC}"
echo "    Memeriksa apakah ada yang nekat listen di 0.0.0.0 (Public IP)"

# Cek port 8080 secara spesifik karena ini concern utama tadi
LISTENING_8080=$(sudo netstat -tulpn 2>/dev/null | grep ":8080")

if [[ "$LISTENING_8080" == *"0.0.0.0:8080"* || "$LISTENING_8080" == *":::8080"* ]]; then
    echo -e "    Port 8080: ${YELLOW}Listening on Public IP (0.0.0.0)${NC}"
    echo "               Ini wajar karena Docker, TAPI pastikan UFW memblokirnya."
    echo "               (Berdasarkan cek poin [3] di atas, harusnya sudah aman)."
elif [[ -z "$LISTENING_8080" ]]; then
     echo -e "    Port 8080: ${GREEN}Tidak ada yang pakai (Aman)${NC}"
else
     echo -e "    Port 8080: ${GREEN}Listening on Localhost/Internal (Aman)${NC}"
fi

echo ""
echo -e "${BLUE}======================================================${NC}"
echo -e "CATATAN PENTING:"
echo "Skrip ini mengecek konfigurasi server."
echo "Untuk kepastian 100%, tes dari HP (Jaringan Luar) buka:"
echo "https://portchecker.co/ -> Masukkan IP VPS & Port 8080"
echo "Harusnya hasilnya: CLOSED."
echo -e "${BLUE}======================================================${NC}"
