---
title: "[HTB] Markup Writeup"
date: "2026-11-04T19:53:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxagxosk_41li.png)

* https는 http와 같은 페이지로 이동되며, 추가로 ssh가 열려있는 것을 확인
* http로 접근해보니, 아이디와 비번을 알아내 로그인해야 한다는 것을 확인\
  아이디는 `admin`, `admin1234` 같은 흔한 이름이거나 사이트의 이름인 `megashopping` 같은 게싱 가능한 것일 거라 생각하여 비밀번호만 `rockyou`로 브루트포스

![](./images/image_mxajuca9_6mdf.png)

- 아이디는 `admin`에 비밀번호가 대소구분 없이 `password`라는 것을 확인

![](./images/image_mxajwsb4_8r6y.png)

- 로그인에 성공하여 페이지를 보던 중 xml로 post 요청을 보내는 패킷을 발견

![](./images/image_mxak0842_0unr.png)

* XXE 시도

![](./images/image_mxakgblt_xz31.png)

* 서버가 Windows라는 사실을 망각하고 당당하게 `/etc/passwd`를 날려버려 오류가 발생했으나, 결론적으로 XXE가 터진다는 것을 확인
* 이후 사이트의 HTML의 주석에서 유저명으로 예상되는 이름을 발견

![](./images/image_mxam8roi_7sza.png)

* 유저 디렉토리의 SSH 프라이빗 키 파일을 가져오면 SSH로 접근할 수 있다는 것을 알게 됨

![](./images/image_mxamjoa0_z6e9.png)

* XXE를 통해 해당 경로에서 `id_rsa` 파일 내용을 가져옴

![](./images/image_mxams4ju_0n19.png)

* 탈취한 ssh 프라이빗 키의 접근 권한을 너무 공개되지 않게 600으로 맞춘 후 ssh 접속 시도

![](./images/image_mxamxuix_wp71.png)

* 접속 성공\
  데스크탑 폴더에서 `type` 명령어로 유저 플래그 확인

![](./images/image_mxan4a4a_dqd6.png)

- 가이드에 따라 `Log-Management` 폴더를 보니 `job.bat`이라는 파일이 있음

![](./images/image_mxan54lv_kygf.png)

![](./images/image_mxan6ado_mwcv.png)

* 파일을 열어보니, 어드민으로 실행하면 `wevtutil.exe` 를 실행하는 스크립트로 보임 

![](./images/image_mxan8mo1_zbpi.png)

* 해당 프로그램은 이벤트 로그 분석용 CLI tool이므로, 분석을 위해 일정 시간에 실행되던 스크립트로 권한 상승을 유도하는 요소일 것으로 판단 

![](./images/image_mxanf3wb_cwpw.png)

* 해당 스크립트를 수정하여 리버스 쉘을 붙게 하기 위해 칼리에 있는 윈도우 용 netcat을 전송

![](./images/image_mxapb91o_4wjd.png)

![](./images/image_mxap9a3b_7ppw.png)

![](./images/image_mxapc1i1_wg38.png)

* bat 스크립트 파일을 그냥 덮어써서 `nc64.exe`로 리버스쉘이 열리게 함

![](./images/image_mxaq489n_7k18.png)

* 4444포트를 열어 리버스쉘을 잡음

![](./images/image_mxaq9e1e_c3zz.png)

* flag 제출

![](./images/image_mxaqa29l_ikmz.png)

## References

- [\[HTB\] Markup](https://velog.io/@jjs9366/HTB-Markup)
- [ffuf 사용법](https://www.moonding.co.kr/ffuf-usage/)
- [XXE 취약점](https://velog.io/@sang9915/XXE-%EC%B7%A8%EC%95%BD%EC%A0%90)
- [SSH key를 이용한 로그인 구성 방법 가이드 - CURVC DevOps - CURVC Confluence](https://confluence.curvc.com/spaces/ASD/pages/79004027/SSH+key%EB%A5%BC+%EC%9D%B4%EC%9A%A9%ED%95%9C+%EB%A1%9C%EA%B7%B8%EC%9D%B8+%EA%B5%AC%EC%84%B1+%EB%B0%A9%EB%B2%95+%EA%B0%80%EC%9D%B4%EB%93%9C)
- [윈도우 이벤트 로그 분석-이벤트 관리도구(wevtutil)](https://secuworld.tistory.com/10)
