---
title: "[HTB] SolidState Writeup"
date: "2026-11-03T23:00:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- 열려있는 TCP 포트를 찾기위해 `nmap`을 사용해야 함

![](./images/image_mx7gt8t6_hy0n.png)

- http와 ssh를 포함한 5개의 포트가 열려 있는 것을 확인
- http로 먼저 접근

![](./images/image_mx7gudnz_3le9.png)

- Solid State Security의 메인 페이지가 나오지만, 더 얻을 수 있는 정보는 없는 것으로 보임
- 다른 포트를 알아보던 중 nntp가 뉴스 전송 프로토콜이란 것을 알게됨\
  netcat으로 접속한 후 명령어를 입력하여 동작하는 것을 확인

![](./images/image_mx7hwmq9_arll.png)

* 조회한 모든 뉴스 그룹에 게시글이 비어있는 것으로 보임\
  당장 확인할 수 있는 포트를 봤으나, 아무런 단서를 찾지 못하여 다른 포트를 찾아보기 위해 다시 `nmap`을 사용하여 더 넓은 범위의 포트를 확인

![](./images/image_mx7mfv3d_9tna.png)

* 4555 포트에서 rsip이라는 서비스 발견
* 직접 `netcat`으로 접속하니 JAMES Remote Administration Tool 2.3.2라고 뜸

![](./images/image_mx7mn520_0wa7.png)

* 해당 버전을 검색하니 RCE PoC가 존재

![](./images/image_mx7n6jdw_ct62.png)

- Exploit을 다운받아 리버스쉘로 붙을 수 있게 실행

![](./images/image_mx7ngwgh_1d0v.png)

* 누군가 SSH로 로그인하면 리버스쉘이 붙는다고 함\
  익스 코드를 보면 기본 비밀번호인 `root/root`로 로그인이 되어 리버스쉘을 심었다는 것을 확인할 수 있음

![](./images/image_mx7nl1i3_py7q.png)

- 해당 크레덴셜로 접속하여 성공함

![](./images/image_mx7nm6ve_h6lt.png)

* 유저 리스트를 보면 익스코드가 생성한 이상한 유저까지 총 6개가 있는 것을 확인

![](./images/image_mx7npzu6_ip0x.png)

- 유저에 연결된 메일주소를 조회해 봤으나 전부 없음

![](./images/image_mx7nu6nv_11id.png)

* 그 대신 다른 유저들의 비밀번호를 리셋하여 전부 `aa`와 같은 쉬운 문자열로 변경

![jams 오타는 후에 고쳤습니다](./images/image_mx7nx17x_7wef.png)

- 바꾼 비밀번호를 통해 메일포트인 110으로 접속하여 메일을 확인

![](./images/image_mx7ookxk_2enq.png)

- 하나씩 확인하던 중 mindy에게 온 메일에서 SSH 크레덴셜을 발견

![](./images/image_mx7osx0x_2s21.png)

* 느낌상 비밀번호를 안 바꿨을 것 같아 바로 시도

![](./images/image_mx7p3lkw_8udi.png)

- 성공
- 권한 상승을 알아보려 `sudo -l`를 입력했으나 sudo 자체를 찾을 수 없음

![](./images/image_mx7p9pel_rpew.png)

* mindy 계정이 rbash로 되어있어 명령 실행이 안 된다는 것을 구글 AI 검색으로 확인

![](./images/image_mx7peqmu_5rkn.png)

- 이전에 익스 코드로 심어둔 RCE는 bash로 리버스 쉘을 열어준다는 것을 기억해내 4444포트로 리스닝하여 bash로 접근

![](./images/image_mx7pogkr_ozx5.png)

* 하지만 bash로 열어도 `sudo -l`는 사용할 수 없음\
  대신 python3에 접근가능하다는 것을 알게 됨

![](./images/image_mx7pwqeo_9mqp.png)

- 권한 상승을 알아보던 중, 툴을 사용하여 프로세스를 확인하여 권한상승으로 이용할 수 있다는 것을 알게 됨

![](./images/image_mx7qp3v7_lr1u.png)

* 해당 툴 스크립트를 Kali에 먼저 다운로드하고 http로 접근하여 스크립트 다운로드

![](./images/image_mx7sgj8h_l6r4.png)

![](./images/image_mx7sgufj_nnes.png)

- 툴을 돌리니 `/opt/tmp.py`가 UID 0번 (root)로 실행되고 있는 것을 확인

![](./images/image_mx7sfyvl_2tme.png)

* 스크립트 끝 부분에 리버스 쉘 코드를 작성

![](./images/image_mx7t6k0y_3m1v.png)

- 리스닝을 열고 기다리면 프로세스가 실행되며 root 쉘이 열림

![](./images/image_mx7t9prb_x0o1.png)

![](./images/image_mx7ta3p7_b6r1.png)

- 플래그 제출

![](./images/image_mx7tbbre_en77.png)

## References

- [\[프로토콜\] NNTP ( Network News Transfer Protocol )](https://letitkang.tistory.com/entry/%ED%94%84%EB%A1%9C%ED%86%A0%EC%BD%9C-NNTP-Network-News-Transfer-Protocol)
- [Apache-James-Server-2.3.2\_Unauthenticated-Remote-Command-Execution-RCE](https://github.com/CyberQuestor-infosec/Apache-James-Server-2.3.2_Unauthenticated-Remote-Command-Execution-RCE)
- <https://github.com/h4md153v63n/CTFs/blob/main/01_HTB/10_SolidState.md>
- [리눅스 권한상승 도구 치트시트](https://logiciris.com/notes/linux-privesc-cheatsheet/)
- <https://github.com/dominicbreuker/pspy>
