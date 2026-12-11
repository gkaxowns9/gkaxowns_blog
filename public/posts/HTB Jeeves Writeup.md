---
title: "[HTB] Jeeves Writeup"
date: "2026-12-10T21:53:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxhn23dj_yomb.png)

* http로 먼저 접근

![](./images/image_mxhn547j_m45a.png)

- serch를 누르면 무조건 `error.html`로 이동됨

![](./images/image_mxhn65ut_a1qh.png)

* 에러 페이지를 통해 SQL 서버의 버전 정보를 유추할 수 있음\
  (Microsoft SQL Server 2005 - 9.00.4053.00)
* 50000 포트도 http라 접근

![](./images/image_mxhnapgk_5ra9.png)

- jetty라는 웹 서버로 만들어 진 거로 보임

![](./images/image_mxhnbx9k_k57o.png)

- 위 사이트 먼저 디렉토리 퍼징을 해보니 `askjeeves`라는 엔드포인트가 나옴

![](./images/image_mxhq8h7z_7v9h.png)

- 접속해보니 `jenkins`가 나옴

![](./images/image_mxhrswtm_inhp.png)

- Jenkins 스크립트 콘솔로 이동하여 groovy 문법으로 코드 실행 가능

![](./images/image_mxhru0d6_br3w.png)

- github에서 groovy 리버스쉘 코드를 찾음

![](./images/image_mxhruqrx_qpne.png)

- 이를 실행하여 Reverse Shell을 잡음

![](./images/image_mxhrzc04_kqk5.png)

* `whoami`로 계정 정보를 열거하다 사용자의 보안 권한에서 `SeImpersonatePrivilege`를 발견

![](./images/image_mxhsom63_q9ay.png)

* 검색해보니 해당 권한은 다른 사용자를 가장하여 명령을 실행할 수 있는 권한으로, `PrintSpoofer`나 `GodPotato`라는 툴을 이용하여 권한 상승에 사용할 수 있음

![](./images/image_mxhtbcgq_itvz.png)

- `GodPotato`는 `.NET`버전에 따라 3가지의 종류가 있는데 이는 처음에 접속한 웹 페이지에서 서버의 `.NET` 버전을 확인할 수 있음

![](./images/image_mxhtgcdg_r5lq.png)

![](./images/image_mxhtgmq2_7pbq.png)

- 처음엔 파이썬과 `curl`로 파일을 받으려 했으나, `curl`이 존재하지 않는 버전이라 SMB를 이용하기로 함

![](./images/image_mxhu3z0n_p36o.png)

- Kali에서 `impacket-smbserver`로 SMB 서버를 염

![](./images/image_mxhuaebk_kgk3.png)

- `net use`로 SMB를 연결하고 `copy`로 파일을 복사함

![](./images/image_mxhud1lm_1oab.png)

![](./images/image_mxhua588_9854.png)

- 이왕 하는거 리버스쉘로 하기 위해 `nc.exe`도 가져옴

![](./images/image_mxhuc144_1bo4.png)

- 검증을 시도했으나 자꾸 안됨

![](./images/image_mxhuhm40_nasj.png)

- 다른 방법을 찾아보던 중 `CEH.kdbx`라는 것을 발견

![](./images/image_mxhuiy9m_ey9i.png)

- 좀 전에 열어뒀던 SMB 서버를 이용하여 찾은 파일을 공유

![](./images/image_mxhulqic_cg4a.png)

* 이 파일이 KeePass 데이터베이스의 파일이고, `keepass2john`를 통해 비밀번호 해시를 추출할 수 있다는 것을 알게 됨

![](./images/image_mxhurvvl_p7hl.png)

* 해시를 추출하고 `hashcat`으로 크랙을 시도

![](./images/image_mxhuvded_mwxz.png)

* 해시 크랙 결과를 보니 비밀번호는 `moonshine1`이라는 것을 알 수 있음

![](./images/image_mxhuwgac_6r8o.png)

* `keepassxc`로 이 데이터베이스 파일을 열 수 있음

![](./images/image_mxhv3h5h_d05m.png)

![](./images/image_mxhv36ze_3gqr.png)

* 데이터베이스 파일을 넣고 비밀번호를 입력하면 열 수 있음

![](./images/image_mxhv4tpt_cxk4.png)

- 각 항목에 저장되어 있는 모든 비밀번호를 리스트로 작성

![](./images/image_mxhvedtu_piy9.png)

* SMB가 열려있던 것을 생각해내 `impacket-psexec`로 하나씩 로그인을 시도해 보려 했으나 첫번째 값을 해시로 넣으니 바로 쉘을 얻을 수 있었음

![](./images/image_mxhvvebi_zaea.png)

* 그런데 어드민의 `Desktop` 폴더에는 `hm.txt`만 있고 플래그가 없음

![](./images/image_mxhvxj96_3bue.png)

* `dir /r` 과 `more`를 사용하면 flag를 확인할 수 있음

![](./images/image_mxhvzv0l_d16u.png)

* 플래그 제출

![](./images/image_mxhw0lrk_lwnk.png)

## References

- [Write-up Jeeves on HTB](https://emvee-nl.github.io/posts/HTB-Writeup-Jeeves/#initial-access)
- [\[Jenkins\] Script Console - Groovy 스크립트 실행](https://passwd.tistory.com/entry/Jenkins-Script-Console-Groovy-%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8-%EC%8B%A4%ED%96%89)
- [Pure Groovy/Java Reverse Shell](https://gist.github.com/frohoff/fed1ffaab9b9beeb1c76)
- [SeImpersonatePrivilege | 펜테스트 위키](https://www.pentestwiki.com/privilege-escalation/windows/seimpersonateprivilege#godpotato)
- [\[OSCP\]15.2.4. Password Manager](https://richest2yh.tistory.com/81)
- <https://medium.com/@StephanJohn/oscp-preparation-write-up-jeeves-hack-the-box-htb-1cfb4304cfcc>
