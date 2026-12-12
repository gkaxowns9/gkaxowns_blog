---
title: "[HTB] Flight Writeup"
date: "2026-12-12T07:35:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxjvdy8z_kgr5.png)

* `http`에 접근하니 항공사 사이트가 나옴

![](./images/image_mxjvga1i_j9im.png)

- 사이트에는 중요한 정보가 없는 것 같음

* smb도 접근 불가

![](./images/image_mxjvwssr_lgo1.png)

- 서브도메인을 퍼징 돌려서 유일하게 `Size`가 다른 것을 찾음

![](./images/image_mxjx7m2j_69u9.png)

![](./images/image_mxjx6suy_h4ps.png)

* 알아낸 서브도메인을 `/etc/hosts`에 넣고 사이트 접속

![](./images/image_mxjx98hp_jzr4.png)

![](./images/image_mxjy9d2b_j29u.png)

* FI로 의심되는 부분 발견

![](./images/image_mxjyaaq3_75jy.png)

- SMB 서버를 열어 RFI를 시도했으나 안됨

![](./images/image_mxjypni5_f8lh.png)

* `Responder`라는 툴로 사용자 인증 정보를 탈취할 수 있다는 것을 확인

![](./images/image_mxjyuni2_twfq.png)

- `svc_apache`유저의 hash 값을 얻음

![](./images/image_mxjyv10y_gpxw.png)

* `hashcat`으로 해시 크랙 시도

![](./images/image_mxjzt6od_ye2m.png)

![](./images/image_mxjztglt_v6m8.png)

- SMB의 비밀번호였으니 일단 smbmap로 접근

![](./images/image_mxk0rwqx_j9nd.png)

* 다른 유저명일수도 있으니 `impacket-lookupsid`를 이용하여 열거

![](./images/image_mxk0y14o_ajib.png)

![](./images/image_mxk12ji4_xtk5.png)

- `netexec`를 통해 `S.Moon`의 비밀번호라는 것을 확인

![](./images/image_mxk1kum0_tl46.png)

* `SMBMAP`으로 열거해본 후, `smbclient`로 접속

![](./images/image_mxk1mnki_kv99.png)

![](./images/image_mxk3z1r9_819l.png)

- `Shared` 폴더에 READ 권한만 있었는데 `mkdir`이 되는 걸 보니 쓰기도 있는 거로 보임
- 하지만 폴더 안에 아무것도 없음\
  악성 코드가 들어있는 인증파일을 만들어서 SMB 해시를 탈취할 수 있다는 것을 알게 됨

![](./images/image_mxk4fww6_t47w.png)

- 코드를 다운받고 파일 생성

![](./images/image_mxk4fkrx_20f6.png)

* 공유 폴더에 `desktop.ini`를 넣으니 `C.Bum`의 해시를 획득

![](./images/image_mxk4kwxx_9zvu.png)

![](./images/image_mxk4m40b_ku7m.png)

- 이전에 한 거처럼 해시 크랙

![](./images/image_mxk4o1ix_359g.png)

* SMBMAP으로 확인해보니 Web에 쓰기 권한이 있음

![](./images/image_mxk4s687_xgtj.png)

* 바로 웹쉘 업로드

![](./images/image_mxk4tatc_3eus.png)

* 하지만 웹쉘로 얻은 쉘은 `svc_apache`로 열린거라 따로 권한 상승이 필요

![](./images/image_mxk508uv_duqm.png)

- 기존의 `Runas`를 쉽게 리버스쉘을 붙일 수 있게 만든 `RunasCs`라는 프로그램을 발견

![](./images/image_mxkort4n_u5uv.png)

- `RunasCs.exe` 업로드

![](./images/image_mxkow36b_lcfz.png)

- `C.Bum` 계정으로 리버스 쉘 성공

![](./images/image_mxkozpue_fy2q.png)

![](./images/image_mxkozcsq_a6jz.png)

- `netstat`으로 포트를 열거해보니 `nmap`으로는 잡히지 않던 `8000`포트를 발견

![](./images/image_mxktbu5d_zkzr.png)

- `powershell`에서 하면 오류가 나는데 cmd에서 curl을 날리면 HTML이 나옴

![](./images/image_mxktf5ot_vvti.png)

- 폴더들을 돌아다니다 보면 이 사이트와 똑같은 HTML 파일을 발견할 수 있음

![](./images/image_mxkthufq_cm9t.png)

- `msfvenom`으로 ASPX 리버스쉘 코드 생성

![](./images/image_mxkv9wsb_kuc5.png)

- 생성한 웹쉘 다운로드

![](./images/image_mxkuy1q1_ve7j.png)

- 리버스쉘이 열린것을 확인

![](./images/image_mxkvan64_ik06.png)

- 권한을 보니 `SeImpersonatePrivilege`가 있음

![](./images/image_mxkvjbyk_nkxd.png)

- 권한 상승

![](./images/image_mxkvuh2b_j6j0.png)

![](./images/image_mxkvuub0_vlrj.png)

- 플래그 제출

![](./images/image_mxkvtupg_9893.png)

## References

- [Responder를 통한 AD 해시 탈취 실습 (LLMNR & NBT-NS Poisoning)](https://spacefriend.tistory.com/94)
- [Leaking NetNTLM Hashes | Pentesting notes](https://kabaneridev.gitbook.io/pentesting-notes/certification-preparation/cwee-prep/introduction-5/mssql-specific-attacks/leaking-netntlm-hashes)
- [impacket-lookupsid](https://0xt0pus.com/posts/Tools/impacket-lookupsid)
- <https://github.com/Greenwolf/ntlm_theft>
- [wax | 펜테스트 위키](https://www.pentestwiki.com/initial-access/phishing/wax)
- <https://www.youtube.com/watch?v=Jor8DNWLmiM>
- <https://github.com/antonioCoco/RunasCs>
- [ASPX와 ASPX.CS 란? (예제 포함)](https://jay-din.tistory.com/380)
- [HTB Flight machine 과정정리](https://write3448.tistory.com/entry/HTB-Flight-machine-%EA%B3%BC%EC%A0%95%EC%A0%95%EB%A6%AC)
- <https://medium.com/@Inching-Towards-Intelligence/htb-flight-e99b49e5d199>
- [Release V1.20 · BeichenDream/GodPotato](https://github.com/BeichenDream/GodPotato/releases/tag/V1.20)
