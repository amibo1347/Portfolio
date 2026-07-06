# Oracle Cloud(OCI) 배포 가이드

Oracle VM에 이미 설치된 **Claude CLI**로 아래 흐름을 따라 배포합니다.
(로컬 `C:\Portfolio` → Oracle VM → Nginx → URL 공개)

---

## 0. 개요
- 방식: **정적 사이트** (빌드 불필요) → Nginx로 서빙
- 준비물: OCI VM 공인 IP, SSH 접속, (선택) 도메인

## 1. VM 방화벽 / 보안 목록 열기
1. OCI 콘솔 → VCN → 서브넷 → **Security List**에 인그레스 규칙 추가
   - 소스 `0.0.0.0/0`, TCP, 포트 **80** (HTTPS 쓰면 **443**도)
2. VM 내부 방화벽(Oracle Linux 기본 firewalld):
   ```bash
   sudo firewall-cmd --permanent --add-service=http
   sudo firewall-cmd --permanent --add-service=https
   sudo firewall-cmd --reload
   ```

## 2. Nginx 설치
```bash
sudo dnf install nginx -y        # Oracle Linux / RHEL 계열
# Ubuntu 계열이면: sudo apt update && sudo apt install nginx -y
sudo systemctl enable --now nginx
```

## 3. 사이트 파일 업로드
로컬(Windows PowerShell)에서 VM으로 복사:
```powershell
# opc = Oracle Linux 기본 사용자, <VM_IP> 는 공인 IP
scp -r C:\Portfolio\* opc@<VM_IP>:/tmp/portfolio
```
VM에서 웹 루트로 이동:
```bash
sudo mkdir -p /var/www/portfolio
sudo cp -r /tmp/portfolio/* /var/www/portfolio/
sudo chown -R nginx:nginx /var/www/portfolio    # Ubuntu면 www-data:www-data
sudo chcon -R -t httpd_sys_content_t /var/www/portfolio   # SELinux 사용 시
```

## 4. Nginx 설정 적용
```bash
sudo cp /var/www/portfolio/deploy/nginx-portfolio.conf /etc/nginx/conf.d/portfolio.conf
sudo nginx -t          # 문법 검사
sudo systemctl reload nginx
```
→ 브라우저에서 `http://<VM_IP>` 접속 확인.

## 5. (선택) 도메인 + HTTPS
1. 도메인 A레코드를 VM 공인 IP로 연결
2. `nginx-portfolio.conf` 의 `server_name _;` → `server_name 도메인;` 으로 수정
3. 인증서 발급:
   ```bash
   sudo dnf install certbot python3-certbot-nginx -y
   sudo certbot --nginx -d your-domain.com
   ```

## 6. 업데이트(내용 수정 후 재배포)
`js/data.js` 만 고치면 되는 경우가 많습니다. 수정 후:
```powershell
scp -r C:\Portfolio\* opc@<VM_IP>:/tmp/portfolio
```
```bash
sudo cp -r /tmp/portfolio/* /var/www/portfolio/ && sudo systemctl reload nginx
```

---

### Claude CLI(Oracle VM)로 배포할 때
VM에 접속한 Claude CLI 세션에서 아래처럼 요청하면 위 2~4단계를 대신 수행하게 할 수 있습니다:
> "/tmp/portfolio 에 올라온 정적 사이트를 /var/www/portfolio 로 배포하고
>  deploy/nginx-portfolio.conf 를 적용해서 80포트로 서빙해줘"
