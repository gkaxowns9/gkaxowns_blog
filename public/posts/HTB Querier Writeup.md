---
title: "[HTB] Querier Writeup"
date: "2026-12-12T06:21:00"
status: "풀이 중"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "MS SQL", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxjid81k_dukt.png)

* 특이하게 mssql 서버가 있음

- SMBMAP에서는 아무것도 없었으나, 또 그냥 smbclient로 하면 뭐가 보임

![](./images/image_mxjimwqn_cqus.png)

* `Report`에 접근시도

![](./images/image_mxjioqbs_lhax.png)

- xlsm 파일을 다운받고 `olevba`라는 툴로 확인해보니 sql 서버의 계정 정보가 있음

![](./images/image_mxjjzr94_3g5d.png)

* 혹시 몰라서 유저이름을 검증해 보니 맞음

- rpc anonymous 접속이 되는 것을 확인

* 하지만 권한이 부족하여 열거는 진행하지 못함
* 웹사이트로 다시 돌아가서 서버 주소가 수정이 되는 것을 보고 Kali로 변경

- 389 포트를 열고 기다리는 password처럼 보이는 `1edFg43012!!`를 얻음

* 389는 원래 ldap 포트이므로 `evil-winrm`으로 로그인될 거라 생각

- 성공

* 그룹을 열거해보니 `Server Operators`라는 뭔가 권한이 높아보이는 그룹이 있음

- 찾아보니 서비스의 바이너리 경로를 변경하여 LPE가 가능하다고 함

* 프로세스 열거

- 접근 권한이 있는 프로세스 확인

* 프로세스 정보 열거

- 리버스쉘을 열 생각이라 `nc.exe`도 다운

* 바이너리 경로가 수정된 것을 확인

- 재시작하니 리버스쉘이 연결된 것을 확인

* 리버스쉘이 얼마 가지 못하기에 빠르게 플래그 확인

- 플래그 제출

## References

- [HTB Querier machine 과정정리](https://write3448.tistory.com/entry/HTB-Querier-machine-%EA%B3%BC%EC%A0%95%EC%A0%95%EB%A6%AC)
- <https://github.com/decalage2/oletools/wiki/olevba>
- <https://www.google.com/search?q=impacket-mssqlclient&sourceid=chrome&ie=UTF-8>
