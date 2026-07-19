#!/bin/bash
# ===========================================
# SSL Setup for christ-ai.tech on server-kulacak
# Run this AFTER updating DNS A record to 72.60.74.123
# ===========================================

set -e

echo "=== Step 1: Issue SSL certificate ==."
docker run --rm \
  -v /opt/rtrw-app/certbot/conf:/etc/letsencrypt \
  -v /opt/rtrw-app/certbot/www:/var/www/certbot \
  certbot/certbot certonly \
  --webroot \
  --webroot-path=/var/www/certbot \
  -d christ-ai.tech \
  -d www.christ-ai.tech \
  --email christian.budiono11@gmail.com \
  --agree-tos \
  --no-eff-email \
  --force-renewal

echo ""
echo "=== Step 2: Updating nginx to HTTPS ==="

cat > /opt/rtrw-app/docker/nginx/conf.d/christ-ai.conf << 'NGINX_CONF'
# ===========================================
# Christ AI Portfolio - christ-ai.tech
# ===========================================

upstream christ_ai_portfolio {
    server christ-ai-portfolio:3000;
    keepalive 4;
}

# HTTP Server - Redirect to HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name christ-ai.tech www.christ-ai.tech;

    # Let's Encrypt ACME challenge
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    # Redirect all HTTP to HTTPS
    location / {
        return 301 https://$host$request_uri;
    }
}

# HTTPS - christ-ai.tech
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name christ-ai.tech www.christ-ai.tech;

    # SSL Certificates
    ssl_certificate /etc/letsencrypt/live/christ-ai.tech/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/christ-ai.tech/privkey.pem;

    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 1d;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Proxy to Christ AI Portfolio
    location / {
        proxy_pass http://christ_ai_portfolio;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static files
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|otf|webp)$ {
        proxy_pass http://christ_ai_portfolio;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Block hidden files
    location ~ /\.(?!well-known) {
        deny all;
    }
}
NGINX_CONF

echo ""
echo "=== Step 3: Testing and reloading nginx ==="
docker exec rtrw_nginx nginx -t && docker exec rtrw_nginx nginx -s reload

echo ""
echo "=== Done! christ-ai.tech is now live with HTTPS ==="
