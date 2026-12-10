---
title: "[HTB] Forest Writeup"
date: "2026-12-09T16:44:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxftbccf_q6ei.png)

* 정보 수집을 위해 `445`포트의 SMB에 접근한다고 하여 시도\
  `smbmap`을 이용해 열거해봤으나, 아무것도 뜨지 않음

![](./images/image_mxftczpk_2y75.png)

- `nmap` 범위를 늘려 스캔하니 도메인 정보가 나옴

![](./images/image_mxfukdr6_307r.png)

* `dig`를 통해 도메인에 대해 조회가 가능하다는 것을 확인

![](./images/image_mxfumvzi_7ote.png)

- `forest.htb.local`과 `hostmaster.htb.local`이라는 서브도메인을 발견

![](./images/image_mxfupq1p_jm5l.png)

- `rpcclient`로 유저 로그인 없이 널 세션 접속이 가능하다는 것을 확인

![](./images/image_mxgchow9_c9y0.png)

* 알아낸 비밀번호로 로그인 성공

![](./images/image_mxgc0nca_6qpe.png)

- 계정 열거

![](./images/image_mxgcvx5l_nesg.png)

- 이제 시도할 공격인 AS-REPRoasting은 커버로스의 인증 단계 중 일부가 생략되어 있는 경우, 이를 악용하여 유저명만으로 비밀번호 해시를 얻을 수 있는 공격
- 커버로스에 인증하기 위해서는 Pre-Authentication 단계로서 도메인 컨트롤러에 비밀번호를 보내야(KRB\_AS\_REQ) 유저이름에 맞는 TGT라는 티켓과 비밀번호 해서를 받을 수 있음(KRB\_AS\_REP)
- AD에서는 이 KRB\_AS\_REQ 단계를 생략시킬 수 있고, 그럼 유저의 비밀번호를 보내지 않았은데도 이 과정이 생략되어 그냥 비밀번호 해시를 얻을 수 있음
- 즉, 유저이름을 수집하였으니 AS-REPRoasting을 시도하여 Pre-Authentication 단계가 생략된 계정을 찾아 비밀번호 해시를 얻을 수 있음

![](./images/image_mxgg7o7i_313o.png)

- 공격을 시도하니 `svc-alfresco`라는 유저는 이 단계가 생략되어 해시를 얻을 수 있었음
- `hashcat`과 `rockyou`로 해시 크랙 시도하여 비밀번호 획득

![](./images/image_mxgggl4d_owi6.png)

- SMB가 열려있었으니 `PsExec`로 쉘에 접근해보려 했으나 안됨

![](./images/image_mxgt5kk6_wt52.png)

- 뭔가를 놓친 거 같아 구글 Ai 검색으로 찾아보니 `wsman`을 통해 원격 제어가 가능하다는 것을 알게 됨

![](./images/image_mxgtzjv2_lkt6.png)

- `evil-winrm`을 이용하여 쉘 획득 성공

![](./images/image_mxgu2i3u_fv0t.png)

- 쉘을 이용하여 `whoami /groups`로 현재 계정이 속한 그룹 열거

![](./images/image_mxh53jv6_fof7.png)

* 현재 유저가 가지고 있는 `Account Operators` 그룹에는 사용자 계정을 생성하고 수정할 수 있음

![](./images/image_mxh5mdx8_8gvg.png)

* 위 역할의 권한을 악용하여 `gkaxowns` 사용자를 만듬

![](./images/image_mxh6hy83_xro9.png)

* 이후 해당 사용자 계정을 `Exchange Windows Permissions` 그룹에 추가시킴

![](./images/image_mxh74cd1_3spv.png)

* 해당 그룹은 이전에 권한을 수정할 수 있는 `WriteDACL`이라는 권한이 주어져 있었는데, 이를 활용하여 `DCSync` 권한 부여 후 `DCSync` 기능으로 도메인 장악이 가능
* DC는 AD에서 사용자 인증 및 권한을 관리하는 중요한 서버이기에, 도메인 장악에 성공하면 `Administrator`의 권한을 얻을 수도 있음\
  `impacket-dacledit` 명령을 통해 `DCSync` 권한 부여

![](./images/image_mxh7ojm8_zun1.png)

* `impacket-secretsdump` 명령을 통해 `DCSync` 공격을 진행

![](./images/image_mxh7vakm_ccmq.png)

- `Administrator`를 포함한 다양한 유저의 해시를 획득한 것을 확인\
  이렇게 얻은 해시만으로도 로그인 할 수 있는 `Pass-the-Hash`에 대해 알게 됨

![](./images/image_mxh7zqsq_w9jg.png)

* `Administrator`의 해시로 로그인

![](./images/image_mxh86i50_5gxh.png)

* 플래그 제출

![](./images/image_mxh87i5z_gqm9.png)

## References

- [\[HTB\]Forest](https://velog.io/@jjs9366/HTBForest)
- [\[DNS\] dig 명령어 소개 및 사용법](https://carpfish.tistory.com/entry/DNS-dig-%EB%AA%85%EB%A0%B9%EC%96%B4-%EC%86%8C%EA%B0%9C-%EB%B0%8F-%EC%82%AC%EC%9A%A9%EB%B2%95)
- [AS-Rep Roasting | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/credential-access/kerberos/as-rep-roasting)
- [WinRM / Powershell Remoting | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/lateral-movement/winrm-ps-remoting)
- [HackTheBox: Forest - AS-REP Roasting & DCSync Attack](https://www.jashidsany.com/hackthebox/forest/)
- [whoami](https://learn.microsoft.com/ko-kr/windows-server/administration/windows-commands/whoami)
- [Active Directory Security Groups](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups#account-operators)
- [net 명령어에 대해 알아보겠습니다.](https://feccle.tistory.com/226)
- [WriteDACL | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/privilege-escalation/ad-dacl/writedacl)
- [DCSync | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/credential-access/dcsync)
- [Pass-the-Hash | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/lateral-movement/pass-the-hash)
