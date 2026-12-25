---
title: "[HTB] Sunday Writeup"
date: "2026-12-25T23:02:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- `nmap`을 사용

![](./images/image_my35s1s6_hfzm.png)

* 79포트에 finger라는 신기한 서비스가 있음
* 정보노출 위험으로 보통 비활성화 한다고 함

![](./images/image_my35pniw_3jxs.png)

- 따로 유저를 열거할 수 있는 것도 있는것으로 보임

![](./images/image_my35quhk_pvpb.png)

- 스크립트 형식으로 된 툴을 다운로드 받아 계정열거

![](./images/image_my38h5yd_60oi.png)

![](./images/image_my392528_e982.png)

- ssh로 `sunny`와 `sammy` 두 유저를 확인
- ssh 포트가 안 나왔어서 고민하다 nmap 풀스캔을 돌렸더니 ssh가 `22022`포트임

![](./images/image_my37q61z_3n6v.png)

- hydra로 두 계정 동시에 크랙 시도

![](./images/image_my37dqlo_6ofd.png)

![](./images/image_my37i4sw_03q1.png)

* sunny 크랙 성공

![](./images/image_my37jgfu_sszg.png)

- `bash_histroy`가 있어 확인해보니 `backup/shadow.backup` 파일을 확인했던 내용이 있음

![](./images/image_my37ssa5_5ccz.png)

- 확인해보니 유저의 해시가 있어서 진짜 shadow 파일으로 보임

![](./images/image_my37u9oy_ftlm.png)

* sammy ssh를 브루트포싱하던걸 멈추고 hashcat으로 해시 크랙 시도

![](./images/image_my37x8sg_pxss.png)

![](./images/image_my37y3rd_o0l4.png)

- 해시 크랙 성공

![](./images/image_my380n8i_vgz2.png)

* ssh 접속 성공

![](./images/image_my3822nv_iasa.png)

- `sudo -l`로 확인해보니 wget을 실행할 수 있음

![](./images/image_my383ymt_7dh9.png)

- wget으로 `multipart/form-data` 요청을 보내 파일 업로드가 가능

![](./images/image_my38bfbb_062b.png)

- 요청을 보냄

![](./images/image_my38esvm_89si.png)

* 플래그 확인 가능

![](./images/image_my38fchx_t0vb.png)

- 플래그 제출

![](./images/image_my38gj6g_h23u.png)

## References

- [\[HTB\] Sunday Writeup](https://vardy.tistory.com/206)
- [finger-user-enum | pentestmonkey](https://pentestmonkey.net/tools/user-enumeration/finger-user-enum)
- <https://github.com/pentestmonkey/finger-user-enum/blob/master/finger-user-enum.pl>
- <https://labex.io/ko/tutorials/kali-extract-and-crack-hashes-from-a-linux-shadow-file-594501>
- <https://github.com/jeanphorn/wordlist/blob/master/usernames.txt>
- <https://superuser.com/questions/86043/linux-command-line-tool-for-uploading-files-over-http-as-multipart-form-data>
