---
title: "[HTB] Active Writeup"
date: "2026-12-20T17:01:00"
status: "풀이 중"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "AWS", "Write-up"]
---
## 풀이

- AWS 문제라고 해서 도전
- 루틴처럼 `nmap`사용

![](./images/image_mxvtjngh_v885.png)

* 그냥 http로 접근하면 안되길레 etc/hosts 수정 후 접근

![](./images/image_mxvtkv0b_dgi2.png)

* 사이트가 뜸

![](./images/image_mxvtld9z_5d2m.png)

- `admin` 엔드포인트에 접근해보니 로그인 할 수 있는 창이 나옴

![](./images/image_mxw148cj_sfo6.png)

* css의 주소에서 `camaleon_cms`라는 것을 발견

![](./images/image_mxw19kv1_s7is.png)

- AI 검색을 통해 로그인 하면 버전 정보를 얻을 수 있다는 것을 확인

![](./images/image_mxw2g83u_o4xe.png)

* 버전이 2.9.0이라고 함

![](./images/image_mxw2jge1_7cg7.png)

- 이 버전을 검색해보니 CMS의 유저 권한 상승 CVE이 존재

![](./images/image_mxw2sn4a_m816.png)

* PoC를 다운로드 받음

![](./images/image_mxwq21tw_bnds.png)

- PoC 실행

![](./images/image_mxwqt8ek_oreu.png)

- Admin으로 권한이 상승되어 설정에 들어가니 AWS 크레덴셜을 확인

![](./images/image_mxwpzxc0_uda4.png)

- `54321`포트가 있으니 열려있는지 확인하기 위해 `nmap` 사용

![](./images/image_mxwqxuq6_tptv.png)

- AWS Key를 설정

![](./images/image_mxwrnmj5_9gn2.png)

* AWS S3를 열거

![](./images/image_mxwrpefg_7paf.png)

- `hashcat`과 `rockyou`로 해시 크랙 시도

* 크랙에 성공하였으니 알아낸 비번으로 로그인 시도\
  `PsExec`를 이용하여 `SMB` 서비스의 쉘을 획득할 수 있다는 것을 알게됨

- `impacket-psexec` 명령을 통해 `PsExec`를 실행하여 로그인 성공

* 플래그 제출

## References

- <https://www.youtube.com/watch?v=X6zOVBdctKI>
- <https://www.cve.org/CVERecord?id=CVE-2025-2304>
- <https://github.com/estebanzarate/CVE-2025-2304-Camaleon-CMS-Mass-Assignment-Privilege-Escalation-PoC>
-
