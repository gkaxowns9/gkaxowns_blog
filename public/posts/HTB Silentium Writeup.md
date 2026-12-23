---
title: "[HTB] Silentium Writeup"
date: "2026-12-23T20:02:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- `nmap`을 사용

![](./images/image_my01dn6x_amgi.png)

* `http://silentoum.htb/`로 리다이렉트되게 80포트가 열려있고 ssh인 22포트가 열려있음
* http로 접근하기 위해 `/etc/hosts`파일 수정

![](./images/image_my01hqrc_k47j.png)

- 신기한 사이트가 뜸

![](./images/image_my01josm_2af6.png)

- 해당 얻을 수 있는 정보가 없는 것으로 보여, 서브도메인을 검색해보기로 함\
  dig으로 먼저 시도

![](./images/image_my02b031_t3dl.png)

- 아무것도 안 나와서 고민하다 subdomain wordlist를 활용해 브루트 포싱하는 것이 좋을 것 같아 wordlist를 검색

![](./images/image_my02epij_x8sq.png)

* Host 해더를 퍼징 돌려서 `staging`이라는 서브도메인을 발견

![](./images/image_my09d8vq_5060.png)

- 접근해보니 AI Agent를 만드는 사이트에서 로그인을 하라고 함

![](./images/image_my09hv2h_42f7.png)

- 사이트의 제목을 검색해보니 LLM 기반 애플리케이션을 쉽게 만들 수 있는 사이트라고 함

![](./images/image_my09jyun_ixca.png)

* 더 검색하니 RCE PoC가 존재

![](./images/image_my0ancuq_4ho5.png)

- PoC를 실행하니 이메일이 필요하다고 함

![](./images/image_my0at35v_28yk.png)

* 처음 접속했던 사이트에서 유저이름을 보고 이메일을 게싱\
  `ben@silentium.htb`로 리버스 쉘 성공

![](./images/image_my0cbhjm_o9df.png)

![](./images/image_my0cbpi4_8ee6.png)

- 리버스쉘을 확인해 보니 바로 `root`로 로그인 됨

![](./images/image_my0ceqql_1eyt.png)

* 플래그를 확인하려 했으나 아무것도 없음

![](./images/image_my0ceh9v_5wag.png)

- 루트에서 `ls -al`을 날리면 .dockerenv가 있기에 여기가 도커 컨테이너 안 이라는 것을 알 수 있음

![](./images/image_my0dylox_oo6o.png)

* env를 조회하면 `FLOWISE_PASSWORD`와 `SMTP_PASSWORD`를 확인할 수 있는데, 이게 ssh의 비밀번호에서도 쓰였을 수 있다고 생각

![](./images/image_my0e7q7r_b42l.png)

- 두 비밀번호를 순서대로 입력하여 ssh 접근 성공

![](./images/image_my0elqw2_imcp.png)

- 프로세스 열거 중 `gogs`라는 프로그램을 발견

![](./images/image_my0erbfu_ndsf.png)

* Golang 기반의 오픈소스 git 서버라는 것을 확인

![](./images/image_my0esw7r_p6xf.png)

- 버전정보 확인

![](./images/image_my0evemb_de16.png)

- 검색해보니 RCE 취약점이 있는 버전

![](./images/image_my0ex41p_9axt.png)

* 원래 gogs는 3000을 포트로 가지지만 여기는 Flowise가 3000이고 Gogs는 3001임

![](./images/image_my0f9jxx_9khy.png)

![](./images/image_my0f9sro_au6x.png)

![](./images/image_my0faea3_crv8.png)

* ssh 터널링으로 `gogs`의 포트인 3001과 통신할 수 있게 함

![](./images/image_my0fnx92_ghcv.png)

![](./images/image_my0fo4p0_spu2.png)

- 미리 다운로드한 PoC로 리버스쉘 실행

![](./images/image_my0g8q4m_14yi.png)

![](./images/image_my0gco25_4v6k.png)

- 플래그 제출

![](./images/image_my0gdv7o_frzz.png)

## References

- [Silentium — HTB Writeup | TomatoBuster](https://tomatobuster.github.io/WriteUps/writeups/silentium.html)
- <https://github.com/theMiddleBlue/DNSenum/blob/master/wordlist/subdomains-top1mil-20000.txt>
- [\[LLM\] Flowise 사용법 & LLM 프롬프트 엔지니어링 예시(Getting Started with Flowise & Prompt Engineering Examples for LLMs)](https://mangkyu.tistory.com/433)
- <https://github.com/kartik2005221/CVE-2025-58434-AND-59528-POC>
- <https://superuser.com/questions/1021834/what-are-dockerenv-and-dockerinit>
- [Ubuntu 18.04 : Gogs 설치, 구성 방법, 예제, 명령어](https://jjeongil.tistory.com/1563)
- <https://github.com/3jee/CVE-2025-8110/tree/main>
