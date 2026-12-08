---
title: "[HTB] ServMon Writeup"
date: "2026-11-08T00:33:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxed3i5g_mcev.png)

* http로 접근해보니 `NVMS-1000`이라는 사이트가 나오고 로그인 하라고 함

![](./images/image_mxed4j9s_kca3.png)

- FTP로 접속하니 anonymous 로그인이 되기에 접속

![](./images/image_mxed7fee_rkza.png)

- `Users` 디렉토리에 접근하여 `Nadine`이라는 유저에 접근하니 `Confidential.txt`라는 파일이 있어 다운로드

![](./images/image_mxed9pw6_8wuy.png)

- `Nathan`이라는 유저에게 `Passwords.txt`를 두었으니 지우고 보안 폴더에 두라는 글을 쓴 것을 확인

![](./images/image_mxedblvq_7sos.png)

* 뭔가 안 지웠을 거 같아 `Nathan`에게 접근해보니 `Passwords.txt`는 없고, `Notes to do.txt`가 있음

![](./images/image_mxedfoo7_erzv.png)

- 열어보니 NVMS 비밀번호를 바꾸고, NSClient 엑세스 체크도 했지만, 나머지가 안 되어 있는 것을 확인

![](./images/image_mxedhl5w_bncf.png)

- FTP에서 구할 수 있는 정보는 다 구한 것 같아 찾아보니 `NVMS-1000`에 Path Traversal CVE가 있는 것을 확인

![](./images/image_mxee05ff_h73o.png)

- PoC를 검색해도 잘 안 나오는 것 같아 그냥 `curl`로 실행\
  `Nathan`에게 존재하는 `Passwords.txt`를 탈취하는데 성공

![](./images/image_mxeepzrx_moir.png)

- `hydra`라는 브루트포스 툴로 얻은 비밀번호들을 대입해보니 `Nadine`의 SSH 비밀번호를 찾음

![](./images/image_mxegdg3c_jv4g.png)

![](./images/image_mxefqmsh_cdst.png)

* `Program Files`에서 `NSClient++`를 찾음\
  이전에 엑세스를 확인했다고 했으니 이를 확인

![](./images/image_mxeft5uu_dcvb.png)

- `nsclient.ini` 파일에서 비밀번호를 찾았으나, `allow hosts`가 `127.0.0.1`뿐이라 외부에서 접속은 안됨

![](./images/image_mxegjslz_eua1.png)

* LPE CVE가 있는 것 같기에 버전을 확인

![](./images/image_mxegpwo5_bucq.png)

![](./images/image_mxegoppv_xm8m.png)

* CVE가 적용되는 취약한 버전인 것을 확인

- PoC 코드는 없지만, Exploit 로드맵이 있어 참고하여 실행

![](./images/image_mxekonay_y441.png)

* 접속할 수 있게 ssh 터널링으로 NSClient++ Web의 포트인 8443을 연결

![](./images/image_mxelxe41_u7u6.png)

- `https`로 요청하면 오류없이 정상적으로 접근 가능

![](./images/image_mxem5zxt_ra1x.png)

- 로드맵대로 `nc.exe`를 다운

![](./images/image_mxevf43s_9d0q.png)

- Kali에서 api endpoint로 curl을 날려 스크립트 저장

![](./images/image_mxevj0m1_aser.png)

* 마찬가지로 curl을 날려 스크립트 스케쥴 실행

![](./images/image_mxevkpjn_1dmu.png)

- 리버스 쉘이 붙은 것을 확인

![](./images/image_mxevl3ee_sgiw.png)

* 그대로 Administrator의 Desktop 폴더에서 flag를 확인할 수 있음

![](./images/image_mxevmpuk_mvq6.png)

- flag 제출

![](./images/image_mxdjy3xe_6r0f.png)

## References

- <https://nvd.nist.gov/vuln/detail/cve-2019-20085>
- [칼리 리눅스 히드라 사용법](https://secu-lee-ty.tistory.com/entry/%EC%B9%BC%EB%A6%AC-%EB%A6%AC%EB%88%85%EC%8A%A4-%ED%9E%88%EB%93%9C%EB%9D%BC-%EC%82%AC%EC%9A%A9%EB%B2%95)
- <https://nvd.nist.gov/vuln/detail/cve-2025-34078>
- [NSClient++ 0.5.2.35 - Credential Disclosure / Local Privilege Escalation (LPE)](https://www.exploit-db.com/exploits/46802)
- <https://github.com/Jostif/htb-writeups/blob/main/ServMon/README.md>
- [Scripts - NSClient++](https://nsclient.org/docs/api/rest/scripts/)
- [Queries - NSClient++](https://nsclient.org/docs/api/rest/queries/)
