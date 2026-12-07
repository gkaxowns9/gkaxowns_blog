---
title: "[HTB] Jerry Writeup"
date: "2026-11-06T15:05:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxbg36m1_qgp0.png)

* 8080 포트가 http로 열려있는 것을 확인
* http로 접근해보니 Apache Tomcat 페이지가 나옴

![](./images/image_mxbg4g0k_bo6n.png)

* Tomcat Manager를 이용한 웹쉘이 생각나서 매니저 엔드포인트로 이동하니 예시 어드민 비밀번호를 보여줌

![](./images/image_mxbhc0b6_urln.png)

- 혹시나 하는 마음에 해당 아이디 비밀번호를 입력하여 매니저 접근 시도

![???????????????????????????? 드림핵 문제도 이정도는 아닌데](./images/image_mxbhdjio_7ch9.png)

- 아무튼 로그인에 성공하였으니 `msfvenom`으로 웹쉘을 생성해 업로드

![](./images/image_mxbivgdm_mnbo.png)

![](./images/image_mxbiyh19_0m0s.png)

* 리버스 쉘이 붙은 것을 확인

![](./images/image_mxbiz9zz_w2jn.png)

* 그대로 Administrator의 Desktop 폴더에서 flag를 확인할 수 있음

![](./images/image_mxbj7it0_0zwj.png)

## References

- [WAR 파일을 이용한 Tomcat RCE 취약점](https://www.moonding.co.kr/tomcat-rce-vulnerability-using-war-files/)
