---
title: "[HTB] Sauna Writeup"
date: "2026-12-10T16:53:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxh9fiaq_zl7y.png)

* http로 먼저 접근

![](./images/image_mxh9i0m2_k6pp.png)

- about.html에서 관계자 이름을 발견

![](./images/image_mxhanh43_dq5o.png)

* html 코드의 주석을 확인하니 이 사이트를 개발한 템플릿 사이트가 있음

![](./images/image_mxhao200_41lb.png)

- 템플릿 사이트에서 해당 사이트 템플릿을 찾아보니 이름이 없음\
  실제 사용자 명을 넣은 거로 보임 (sophie, smith 등이라고 생각)

![](./images/image_mxhapfw2_2ckq.png)

- 위를 바탕으로 게싱한 사용자 명들을 username\_list.txt로 만들어 저장

![](./images/image_mxhb6yde_28cx.png)

- 이후 `kerbrute`를 이용하여 부르트포스로 사용자 명을 검증\
  `nmap` 결과로 나온 도메인(EGOTISTICAL-BANK.LOCAL)을 넣어야 함

![](./images/image_mxhbl5s2_zi5l.png)

- `fsmith`라는 이름의 유저 발견
- AS-REPRoasting을 통해 이 유저의 비밀번호 해시 탈취

![](./images/image_mxhbwu2k_fc03.png)

* `hashcat`과 `rockyou`로 해시 크랙 시도하여 비밀번호 획득 (Thestrokes23)

![](./images/image_mxhc2ix4_bc9r.png)

* 알아낸 비밀번호로 로그인 성공

![](./images/image_mxhc57p5_4ljs.png)

- 자동 로그인 레지스트리를 확인해 보니 `svc_loanmanager`의 비밀번호가 `Moneymakestheworldgoround!`로 설정되어 있음

![](./images/image_mxhdpj2o_ep0t.png)

- 탈취한 계정 정보로 로그인을 시도하였으나 실패

![](./images/image_mxhe1psz_8lt3.png)

- `Users` 폴더를 확인해 보니 `svc_loanmanager`는 없고 `svc_loanmgr` 가 있음

![](./images/image_mxheycnm_r0gh.png)

- `svc_loanmgr`으로 바꾸니 로그인 성공

![](./images/image_mxhezedj_hesh.png)

- `bloodhound-python`로 확인해보니 `DCSync` 공격을 진행할 수 있어보여 명령을 실행

![](./images/image_mxhh5vx7_4g41.png)

![](./images/image_mxhh7hlm_y3x1.png)

- `Administrator`를 포함한 다양한 유저의 해시를 획득한 것을 확인
- `Pass-the-Hash`로 로그인 시도

![](./images/image_mxhh9t8i_evxz.png)

* `Administrator`로 쉘에 들어간 것을 확인

![](./images/image_mxhhamq2_eyzv.png)

* 플래그 제출

![](./images/image_mxhhbbum_k2k3.png)

## References

- [커버로스 유저 이름 정보수집 | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/enumeration/kerberos-username-enumeration)
- [블러드하운드 | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/enumeration/bloodhound#undefined-2)
- <https://medium.com/@hughbrown123/walk-through-hints-sauna-htb-8ae80b214b67>
