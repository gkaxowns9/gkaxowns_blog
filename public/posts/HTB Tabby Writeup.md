---
title: "[HTB] Tabby Writeup"
date: "2026-12-24T15:20:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- 먼저 열려있는 TCP 포트를 찾기위해 `nmap`을 사용

![](./images/image_my16gvfl_m86x.png)

- ssh가 열려있고, 80, 8080으로 http가 열려있고 `MikroTik RouterOS`라는 걸 씀
- http로 먼저 접근

![](./images/image_my16p9zr_xl3b.png)

* 호스팅 업체같은 사이트가 나옴\
  Email 주소에서 나온 megahosting.htb을 도메인으로 사용중이라는 것을 알 수 있음
* `/etc/hosts`파일 수정

![](./images/image_my16whta_hmfe.png)

- 접속해보니 데이터 유출로 사과드리며 사이트를 옮겼다고함

![](./images/image_my16w3py_7naz.png)

* 옮긴 사이트가 8080 포트인 것 같아서 접속 시도
* 들어가 보니 Tomcat 초기 페이지임

![](./images/image_my16z1u3_n1ig.png)

* manager에 접속하기위해 먼저 기본 크레덴셜로 시도했으나 막힘

![](./images/image_my1748ej_8cgl.png)

- 처음 사이트에서 `news.php`의 `file`에 `../index.php`를 붙였는데 메인 페이지가 뜨는 것을 확인\
  LFI인데 절대경로는 안되는 것 같음

![](./images/image_my179lap_3qjm.png)

* `Path Traversal`로 Tomcat의 매니저 크레덴셜이 들어있는 파일을 확인하려 했으나 그건 안됨
* 구글 AI 검색으로 통해 다른 위치에 있을 수도 있다는 것을 확인

![](./images/image_my18ac00_n8j5.png)

- 알아낸 위치들을 `wordlist`로 만듬

![](./images/image_my18e0hl_bf8r.png)

- `ffuf`로 브루트 포스

![](./images/image_my18h5p5_042m.png)

- 해당 위치에 curl을 날려 파일 저장

![](./images/image_my18ibtl_71tr.png)

* 크레덴셜 획득

![](./images/image_my18ixcg_x8ei.png)

- 매니저 로그인 성공

![](./images/image_my18n2bo_j9ks.png)

* 리버스쉘 war 파일 제작

![](./images/image_my18q779_4bfu.png)

- 그런데 매니저 페이지에 파일 업로드가 없음
- 알고 보니 탈취한 크레덴셜이 `manager-script`여서 GUI로 안 뜨고 배포만 할 수 있음

![](./images/image_my193jis_6rkw.png)

* `curl`을 날려 배포

![](./images/image_my19h85v_ss5h.png)

- 리버스쉘이 붙은것을 확인

![](./images/image_my19iyax_26v3.png)

- 쓰기 및 스크립트 실행 권한이 있는 디렉토리를 찾음

* exploit 코드 작성

-

* 이상한 zip 파일을 발견하여 kali로 다운

![](./images/image_my1b7tjv_tgb5.png)

- zip 암호 크랙

![](./images/image_my1b7f8b_jqzb.png)

![](./images/image_my1bi017_cs3s.png)

![](./images/image_my1bhjo6_sjeo.png)

- zip 파일을 풀어도 별게 없는거 같으니 ssh와 같은 password이길 바라며 시도

![](./images/image_my1bojtc_41qm.png)

- 전부 안되는 것 같음

- su 를 이용해서 사용자 변경 시도

![](./images/image_my1br1t5_xmja.png)

- 변경된 사용자에서 확인해보니 `lxd` 그룹에 속해있음

![](./images/image_my1q3q2u_il0r.png)

- 이 그룹에 속해있는 유저라면 권한 상승이 가능하다는 것을 알게 됨

![](./images/image_my1q8q3p_8l1c.png)

- 필요한 파일을 다운받고 서버를 열어 공유할 수 있게 함

![](./images/image_my1as4d8_ssh9.png)

- LPE 시도

![](./images/image_my1qoxyp_mk7b.png)

![](./images/image_my1qj260_dckb.png)

![](./images/image_my1qojjz_5jbk.png)

![](./images/image_my1qsfi2_u1pw.png)

- 성공

* 플래그 조회 및 제출

![](./images/image_my1r4fg0_0lfs.png)

![](./images/image_my1r4p8u_l1qi.png)

## References

- <https://medium.com/quiknapp/fuzz-faster-with-ffuf-c18c031fc480#b8bf>
- <https://medium.com/@Inching-Towards-Intelligence/htb-tabby-d6765e8fe43c>
- [CI/CD를 위한 Tomcat 서버 연동해보기](https://velog.io/@gobeul/CICD%EB%A5%BC-%EC%9C%84%ED%95%9C-Tomcat-%EC%84%9C%EB%B2%84-%EC%97%B0%EB%8F%99%ED%95%B4%EB%B3%B4%EA%B8%B0#deploy-warear-to-a-container)
- [bONg IT ✅️ : 네이버 블로그](https://blog.naver.com/10hsb04/223701181050)
- [Canonical Ubuntu 18.04 - 'lxd' Local Privilege Escalation (LPE)](https://www.exploit-db.com/exploits/46978?ref=danielxblack.ghost.io)
- <https://labex.io/ko/tutorials/kali-crack-password-protected-zip-archives-594497>
- [Privilege Escalation Using LXD\_LXC Group Assignment](https://hg2lee.tistory.com/entry/Privilege-Escalation-Using-LXDLXC-Group-Assignment)
