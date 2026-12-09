---
title: "[HTB] Active Writeup"
date: "2026-11-06T17:01:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxbq6r2b_32r8.png)

* 엄청나게 많은 포트가 열려있음
* 확실하게 확인하기 위해 범위를 다시 잡고 스캔

![](./images/image_mxbqw9oo_eq63.png)

![](./images/image_mxbqx4ar_kz2a.png)

* 정보 수집을 위해 `445`포트의 SMB에 접근한다고 하여 시도\
  `smbmap`을 이용해 열거

![](./images/image_mxcn1egf_j11a.png)

- READ ONLY로 열려있는 `Replication`으로 접근

![](./images/image_mxcn84xt_usl0.png)

* 그룹 정책에서 유저 이름과 해시된 비밀번호가 있는 xml 파일를 발견

![](./images/image_mxco8tqo_2nze.png)

- `gpp-decrypt`라는 툴로 그룹 정책의 비밀번호를 복호화할 수 있다고 해서 진행

![](./images/image_mxcoywwk_ulro.png)

![](./images/image_mxcoyltv_xskw.png)

* 알아낸 비밀번호로 로그인 성공

![](./images/image_mxcp3bn5_s412.png)

* SMB에 접근하기 위해서 도메인 컨트롤러의 Kerberos에게 티켓을 발급받아 컴퓨터에 저장하고, 이를 이용해 SMB 접근을 인증한다는 것을 알게 됨
* 그런데 이 발급받은 티켓은 서비스 계정의 비밀번호로, 이를 크랙하면 서비스 계정으로 접근할 수 있음을 알게됨
* 이와 같은 공격을 커버로스팅이라 하는 것을 알게 됨

![](./images/image_mxcpg81h_6fvm.png)

- 커버로스팅으로 `Adminisrator`의 해시를 획득

![](./images/image_mxcpzzbs_k8f0.png)

- `hashcat`과 `rockyou`로 해시 크랙 시도

![](./images/image_mxcrw5rh_7x9r.png)

![](./images/image_mxcrwfe5_wml5.png)

- 크랙에 성공하였으니 알아낸 비번으로 로그인 시도\
  `PsExec`를 이용하여 `SMB` 서비스의 쉘을 획득할 수 있다는 것을 알게됨

![](./images/image_mxcs24ts_zev3.png)

- `impacket-psexec` 명령을 통해 `PsExec`를 실행하여 로그인 성공

![](./images/image_mxcs4r7w_kz0j.png)

- 플래그 제출

![](./images/image_mxcs6wrt_smyu.png)

## References

- [\[HTB\] Active Writeup](https://vardy.tistory.com/231)
- [gpp-decrypt | Kali Linux Tools](https://www.kali.org/tools/gpp-decrypt/)
- [커버로스팅 (Kerberoasting) | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/credential-access/kerberos/kerberoasting)
- [SMB 와 PsExec | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/lateral-movement/smb-psexec)
- [Nmap을 이용한 모든 TCP 포트 스캔 - TCP/UDP 포트](https://tcp-udp-ports.website.yandexcloud.net/ko/guides/a-comprehensive-guide-on-scanning-all-tcp-ports-with-nmap/)
- [smbmap example](https://velog.io/@agnusdei1207/smbmap-example)
