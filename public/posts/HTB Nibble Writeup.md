---
title: "[HTB] Nibble Writeup"
date: "2026-12-03T15:54:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- 열려있는 TCP 포트를 찾기위해 `nmap`을 사용해야 함
- -sS 으로 스캔하면 빠르게 TCP 스캔이 가능하다는 것을 확인

![](./images/image_mx69ca4g_2itl.png)

- 명령어 입력

![](./images/image_mx69e99l_f1zy.png)

- http와 ssh가 열려있는 것을 확인
- http로 접근

![](./images/image_mx69hy5g_irh2.png)

- HTML에서 주석으로 쓰여진 `/nibbleblog` 엔드포인트를 확인

![](./images/image_mx69yrn1_k71x.png)

- 해당 엔트포인트에서 개발자도구를 여니 404가 뜬 요청을 발견

![](./images/image_mx6a7brs_f7nu.png)

- 여기에서 얻은 엔드포인트 힌트로 디렉토리에 접근하여 private 파일들을 발견

![](./images/image_mx6ahhy5_9969.png)

- `users.xml`에서 어드민과 블랙리스트를 발견

![](./images/image_mx6anxdg_kfzc.png)

- `config.xml`에서는 어드민 email을 발견

![](./images/image_mx6apqva_6l50.png)

- 어드민이 존재하면 로그인할 수 있는 페이지가 있을 것으로 판단하여 퍼징툴을 구글 AI 검색

![](./images/image_mx69m74z_k9nx.png)

- ffuf와 기본 wordlist로 디렉토리 퍼징 시도

![](./images/image_mx6azwkg_wl3l.png)

- `admin.php`로 접근

![](./images/image_mx6be3lw_4zhq.png)

- 유저 이름이 admin인것을 알아냈으나, 비밀번호는 전혀 모르는 상황\
  비밀번호를 이메일에서 확인했던 `nibbles`로 게싱하여 로그인함\
  들어오면 대시보드가 보이게 됨

![](./images/image_mx6e78dw_a2ny.png)

- 대시보드에서 Nibbleblog의 버전이 4.0.3인것을 확인

![](./images/image_mx6exshe_0tct.png)

- 사이트에서 더 이상 얻을 수 없는 정보가 없으니 구글에 nibbleblog를 검색\
  이를 통해 실제로 존재하는 CMS이고, 웹쉘 업로드 CVE가 존재한다는 것을 알게 됨

![](./images/image_mx6dw22p_mtao.png)

- 버전도 딱 맞으니 PoC를 다운로드하여 코드 확인\
  ArgumentParser로 url, username, password, payload를 입력받는 것을 확인

![](./images/image_mx6empfc_lcfy.png)

- Kali 기본 웹쉘을 이용하여 PoC를 실행하여 RCE를 검증

![](./images/image_mx6fa121_8ds2.png)

- 리버스 쉘 코드를 작성하여 연결

![](./images/image_mx73zb0q_kmqg.png)

![](./images/image_mx73zoqk_dvo3.png)

- 검증할 때 확인했던 유저 이름을 힌트로 해당 유저 홈 디렉토리로 이동

![](./images/image_mx7419pl_k2t2.png)

- 해당 위치에서 유저 플래그 획득

![](./images/image_mx74243r_0x6t.png)

- `personal.zip`을 `unzip` 명령으로 압축 해제

![](./images/image_mx743hi1_v8jk.png)

- 안에 들어있던 쉘 스크립트를 확인해보니 모니터링 용 스크립트로 보임

![](./images/image_mx747w46_v74f.png)

- 권한 상승을 위해 GPT의 힌트로 파이썬으로 쉘을 다시 실행후 sudo로 `monitor.sh` 스크립트를 이용하여 권한 상승이 된다는 것을 알게 됨

![](./images/image_mx74pfue_7wep.png)

![](./images/image_mx74oqyb_z4yd.png)

![](./images/image_mx74syvj_ncjd.png)

- `NOPASSWD`라고 써져있는게 비밀번호도 필요하지 않는 것으로 보임\
  해당 스크립트 맨 밑에 리버스 쉘 연결 코드를 넣음

![](./images/image_mx750x8q_ljfl.png)

![](./images/image_mx752o6e_fl4d.png)

- 포트를 연 후 sudo로 스크립트 실행

![](./images/image_mx751u5t_q4w3.png)

![](./images/image_mx757p5f_qhe3.png)

- bash를 통해 실행하니 비밀번호를 요구하는 것으로 보임\
  bash 명령을 쓰지 않아도 되도록 스크립트를 수정

![](./images/image_mx75cal0_bbc6.png)

- 수정한 스크립트 실행

![](./images/image_mx777qlm_6nqm.png)

![](./images/image_mx77812l_8ppf.png)

- root사용자의 홈 디렉토리로 이동하여 flag 확인

![](./images/image_mx77cb0v_9rcu.png)

- flag 제출

![](./images/image_mx77dfom_xulr.png)

## References

- [nmap 사용법 정리 및 실습](https://velog.io/@dhlife09/nmap-%EC%82%AC%EC%9A%A9%EB%B2%95-%EC%A0%95%EB%A6%AC)
- [htb-writeups/Nibbles at main · Jostif/htb-writeups](https://github.com/Jostif/htb-writeups/tree/main/Nibbles)
- [CVE-2015-6967 - nibbleblog 플러그인 취약점](https://lonelynova.tistory.com/318)
