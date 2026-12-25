---
title: "[HTB] Cicada Writeup"
date: "2026-12-25T18:52:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_my2tthr6_f15x.png)

* `smbclient`로 열거해보니 Comment가 없는 `DEV`와 `HR`이 있음

![](./images/image_my2tuv8z_5r0d.png)

* `HR`에 접속됨

![](./images/image_my2u5mne_xx29.png)

* 일단 파일 다운로드

![](./images/image_my2u842d_cj9n.png)

- password가 있음

![](./images/image_my2u8yb5_u6ks.png)

- `impacket-lookupsid`로 사용자들 조회

![](./images/image_my2v3hhy_pn7f.png)

- 딱 봐도 사람들인거만 wordlist로 만듬

![](./images/image_my2vexhv_dpom.png)

- `michael.wrightson`이 기본 비밀번호를 사용하고 있다는 것을 확인

![](./images/image_my2vn133_yoxj.png)

* `SYSVOL`와 `NETLOGON`에 접근이 가능해짐

![](./images/image_my2xp8vj_06c1.png)

* `SYSVOL`에 접근

![](./images/image_my2xdb1g_vmbx.png)

- 여러 스크립트와 정책이 들어있다고 함

![](./images/image_my2xije9_lyl9.png)

- 정책 다운로드

![](./images/image_my2xmom8_o6fz.png)

- 근데 뭐 없는 거 같음

- ldap에도 접근이 됨

![](./images/image_my2ymg3n_fx1d.png)

- users를 싹 확인하니 `david.orelious`의 비번이 있음

![](./images/image_my2y6dxf_cxi1.png)

* smbmap으로 열거

![](./images/image_my2yp2pw_hyxn.png)

- DEV에 접근 가능

![](./images/image_my2yordv_oqqs.png)

* 스크립트 파일이 있어서 다운로드

![](./images/image_my2yrp86_xl2m.png)

* 이번엔 `emily.oscars`의 크레덴셜이 있음

![](./images/image_my2ysgf6_8eym.png)

- 똑같이 SMBMAP을 돌리니 C\$와 ADMIN에도 읽기 권한이 있음

![](./images/image_my2yua1h_40ez.png)

- ADMIN에 들어있는 모든 파일을 다운로드

![](./images/image_my2zcb75_2uym.png)

- &#x20;다운받고 보니 아닌거 같음

![](./images/image_my2zozed_4fmd.png)

- winrm으로 접근

![](./images/image_my2zqzmo_1iga.png)

- 그룹을 확인해보니 백업 그룹에 속해있음

![](./images/image_my2zs9ms_41ps.png)

- 전에 Blackfield에서 한 대로 스크립트 실행

![](./images/image_my305b2w_p1tv.png)

* SMB 서버를 열고 다운받으려 했으나 권한이 부족함

![](./images/image_my30mnx8_j4dg.png)

- 윈도우 운영체제에서는 사용자 계정과 암호 정보를 저장하는 SAM(Security Account Manager)이 존재
- AD에서 `ntds.dit`이 있다면 윈도우 자체에는 SAM이 있는 것과 같음
- 백업 그룹에는 SAM 레지스트리를 백업할 수 있는 권한도 있음

![](./images/image_my30xapp_kq9h.png)

- 레지스트리 백업하고 다운로드

![](./images/image_my30zuom_79j8.png)

- `impacket-secretsdump`를 이용해 `Administrator`의 해시를 얻어냄

![](./images/image_my33xauc_zx16.png)

* 알아낸 해시를 통해 Pass the Hash로 로그인 성공

![](./images/image_my33xmax_j05m.png)

- 플래그 조회 후 제출

![](./images/image_my33yp5k_joci.png)

## References

- [Smbclient | Hackviser](https://hackviser.com/tactics/tools/smbclient)
- [HackTheBox Cicada(Easy) Write-Up](https://securitypt.tistory.com/63)
- [Enumerate Domain Users | NetExec](https://www.netexec.wiki/ldap-protocol/enumerate-users)
- [Backup Operator Privilege Escalation - BorderGate](https://www.bordergate.co.uk/backup-operator-privilege-escalation/)
- [SAM(Security Account Manager)에 대해 알아보겠습니다.](https://feccle.tistory.com/404)
