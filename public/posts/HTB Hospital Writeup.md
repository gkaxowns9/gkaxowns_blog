---
title: "[HTB] Hospital Writeup"
date: "2026-12-24T10:12:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_my0vifyy_3h11.png)

* https 가 열려있어 들어가보니 웹 메일임

![](./images/image_my0vkle3_yf5a.png)

- 자바스크립트 주석에 `Roundcude`라는 이름이 있음 

![](./images/image_my0vw3zf_076t.png)

- 검색해보니 웹메일 솔루션임\
  아마 이 솔루션을 사용하는 것으로 보임

![](./images/image_my0vx7tv_8rgm.png)

- 더 알아낼 수 있는게 없는거 같아 다른 포트를 찾아보다 8080 포트에도 웹 서비스가 존재한다는 것을 확인

![](./images/image_my0vrvlc_s10c.png)

- 로그인해보니 파일을 업로드할 수 있는 페이지가 나옴

![](./images/image_my0wq2li_qzyi.png)

* 간단한 테스트 이미지를 업로드 했으나 그냥 잘 업로드 되었다고만 뜸

![](./images/image_my0wr8ln_f6dz.png)

- `ffuf`로 디렉토리 퍼징을 돌리니 `uploads`라는 디렉토리가 존재

![](./images/image_my0ws81g_qfi0.png)

* 이 디렉토리가 업로드한 사진을 저장하고, 이에 접근할 수 있다는 것을 확인

![](./images/image_my0wt1p1_bkhz.png)

- 웹쉘 업로드를 시도했으나 막힘

![](./images/image_my0ww6li_4lnc.png)

* 확장자를 phar로 변경하니 업로드는 성공했으나, 명령 실행이 안됨

![](./images/image_my0x5g7j_r0do.png)

- 리버스쉘 파일을 업로드하니까 잡힘

![](./images/image_my0xb4xp_a39x.png)

* 잡은 쉘과 wappalyzer를 보니 리눅스 VM 혹은 다른 리눅스 서버에서 서빙하는 웹 페이지 같음

![](./images/image_my0xehvl_o3iu.png)

- 홈 디렉토리에는 `drwilliams`라는 유저 디렉토리가 있으나 접근이 안됨

![](./images/image_my0xfxbp_0l0b.png)

* AD에도 같은 유저가 있는지 조회하기 위해 `kerbrute` 사용

![](./images/image_my0xs6h1_5lkb.png)

- `AS-REPRoasting`으로 유저의 해시 탈취를 시도했으니 해당 설정이 없어 실패

![](./images/image_my0y37sy_rcrz.png)

* 다시 리눅스 웹루트를 보다가 `config.php`를 발견

![](./images/image_my0y67fl_rsis.png)

- MySQL의 비밀번호 확인

![](./images/image_my0y7k88_splx.png)

* python으로 쉘을 열고 MySQL 로그인

![](./images/image_my112jh9_y3mg.png)

* users 테이블에서 비밀번호 해시 획득

![](./images/image_my117bs8_ovi8.png)

* hashcat으로 admin과 patient의 해시 크랙을 시도하여 admin의 비밀번호를 크랙

![](./images/image_my11nvel_u1mz.png)

![](./images/image_my1248cb_vehc.png)

* 하지만 웹 서비스의 admin 비밀번호는 큰 소득이 없었음
* 리눅스 커널 버전을 확인하여 CVE를 확인하는 방법을 알게 됨

![](./images/image_my127zxb_sr26.png)

* 이를 통해 버전을 확인하여 LFE 취약점이 있다는 것을 확인

![](./images/image_my12e5o8_av49.png)

![](./images/image_my12dtm9_y5os.png)

* PoC 실행

![](./images/image_my12j7k0_akxl.png)

![](./images/image_my12k2jw_ka3t.png)

* `drwilliams` 디렉토리에는 그냥 golang 바이너리가 있음

![](./images/image_my12mxgf_fhlp.png)

* 전에 AD에서 `drwilliams` 유저가 똑같이 있었으니, 리눅스에서의 비밀번호를 알면 윈도우에서의 비밀번호도 알 수 있을거라 생각
* `/etc/shadow` 파일을 열어 해시 확인

![](./images/image_my134ykw_yjcz.png)

* 크랙 성공

![](./images/image_my13fer7_n172.png)

* winrm으로 접근하였으나 실패

![](./images/image_my13o1oi_y6s4.png)

* 전에 찾은 웹메일에서 해당 크레덴셜이 먹힘

![](./images/image_my13qiw3_02yp.png)

* 메일을 확인해보니 바늘 디자인을 위해 eps 형식으로 파일을 보내달라 함
* abount에서 솔루션의 버전정보 확인 가능

![](./images/image_my13v1qu_cslr.png)

* 확인해보니 RCE CVE가 있는 버전

![](./images/image_my13xl2r_htiz.png)

* PoC가 잘 안되어 ESP를 더 알아보다가 Ghostscript와 날짜를 힌트로 아래의 CVE를 시도하기로 함

![](./images/image_my1542sz_asbq.png)

* 파일 생성 후 업로드

![](./images/image_my15a4qt_25px.png)

![](./images/image_my15ao0b_zzom.png)

* 그 유저가 파일을 열면서 리버스쉘 연결

![](./images/image_my15blme_6yj4.png)

* 들어가자 마자 보이는 파일을 확인하니 비밀번호가 있음

![](./images/image_my15j6pk_2zv5.png)

- 바로 winRM으로 재 로그인

![](./images/image_my15kybv_3win.png)

* 루트에서 xampp를 발견

![](./images/image_my15n34y_zlqq.png)

* 둘러보던 중 웹 메일 사이트 코드를 발견

![](./images/image_my15qmi2_gqvv.png)

* 쓰기 권한이 있는 것을 확인

![](./images/image_my15ruon_zyb7.png)

* 전에 썼던 리버스쉘 코드를 그대로 업로드했으나 안됨

![](./images/image_my15t7ck_cmpy.png)

![](./images/image_my15v1y4_j7gi.png)

- 반대로 웹쉘 업로드

![](./images/image_my15wlh2_3dn5.png)

- `system` 권한으로 웹쉘이 열린 것을 확인

![](./images/image_my15xee8_ov9j.png)

- 플래그 확인

![](./images/image_my15ychb_qz04.png)

- 플래그 제출

![](./images/image_my15yrm9_8xdb.png)

## References

- [Roundcube - Free and Open Source Webmail Software](https://roundcube.net/)
- [HTB: Hospital](https://0xdf.gitlab.io/2024/04/13/htb-hospital.html)
- [Linux 커널 취약점 16건, 해결 버전과 확인 방법 | 코리아SSL](https://blog.koreassl.com/linux-kernel-cve-2026-53360-update-versions/)
- [https://github.com/Notselwyn/CVE-2024-1086/](https://github.com/Notselwyn/CVE-2024-1086/releases/tag/v1.0.0)
- <https://labex.io/ko/tutorials/kali-extract-and-crack-hashes-from-a-linux-shadow-file-594501>
- <https://github.com/Zwique/CVE-2025-49113>
- <https://github.com/jakabakos/CVE-2023-36664-Ghostscript-command-injection>
- [Online - Reverse Shell Generator](https://www.revshells.com/)
