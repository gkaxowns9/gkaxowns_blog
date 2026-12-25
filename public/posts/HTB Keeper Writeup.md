---
title: "[HTB] Keeper Writeup"
date: "2026-12-26T02:01:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- `nmap`을 사용

![](./images/image_my3asorx_a1yx.png)

* http로 접근하니 `ticket.keeper.htb`으로 가라고 함

![](./images/image_my3ats9j_opss.png)

* hosts 파일에 추가하고 재접속

![ticket -> tickets](./images/image_my3axbps_tvql.png)

![](./images/image_my3b07zy_v29v.png)

- 솔루션같아 보여서 검색

![](./images/image_my3b0we8_yyrw.png)

- 공식 포럼에서 기본 비밀번호가 `password`라는 것을 알아냄

![](./images/image_my3b4rl4_e7hh.png)

- 아이디는 `root`라는 거 같길레 시도하여 로그인 성공

![](./images/image_my3b6s1a_7fug.png)

- lnorgaard라는 유저를 발견

![](./images/image_my3bgmaa_13tz.png)

- 이 유저의 Comments에 초기 비밀번호가 있음

![](./images/image_my3bhg6b_bhdr.png)

- ssh의 비밀번호일 것 같아 시도

![](./images/image_my3bivn1_0xir.png)

- 성공

- `sudo -l`와 그룹을 확인해도 별 특이한 거는 없음

![](./images/image_my3bkevq_5dxs.png)

- 홈 디렉토리를 보니 특이한 zip 파일이 있음

![](./images/image_my3blax2_jy11.png)

- 압축을 해제하니까 `Keepass`의 덤프와 `passcode.kdbx`라는 파일이 있음

![](./images/image_my3bq5z1_xe02.png)

- `scp`로 다운로드

![](./images/image_my3bsky3_voib.png)

![](./images/image_my3e3uhu_9oqq.png)

- Keepass에 비밀번호를 알아낼 수 있는 CVE가 있음

![](./images/image_my3echnr_nu58.png)

- 몇몇 문자를 찾지 못한 상태로 추출 성공

![](./images/image_my3edtya_g38m.png)

- 구글 AI 검색으로 이 문자열이 덴마크 디저트 rødgrød med fløde를 의미한다는 것을 알아냄

![](./images/image_my3een26_p7oe.png)

- 그 문자열로 데이터베이스를 조회하는 데 성공

![](./images/image_my3efzuu_a4b6.png)

* root의 ssh PuTTY User Key를 확인

![](./images/image_my3ehk1i_vb8d.png)

* putty-tools의 puttygen으로 키의 포맷을 변경

![](./images/image_my3emrsn_554u.png)

- ssh 접속

![](./images/image_my3eo9oy_fe4p.png)

- 플래그 제출

![](./images/image_my3eox2n_8p98.png)

## References

- [HTB: Keeper](https://0xdf.gitlab.io/2024/02/10/htb-keeper.html#keepass-dump)
- [Default password](https://forum.requesttracker.com/t/default-password/20088)
- [\[OSCP\]15.2.4. Password Manager](https://richest2yh.tistory.com/81)
- <https://github.com/z-jxy/keepass_dump>
