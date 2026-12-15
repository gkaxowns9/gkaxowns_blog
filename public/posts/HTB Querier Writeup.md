---
title: "[HTB] Querier Writeup"
date: "2026-12-15T06:21:00"
status: "정리 완료"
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

* sql 서버 로그인 성공

![](./images/image_mxoeppxd_gdcg.png)

- 열거 및 쉘 권한을 확인해 봤으나 안됨

![](./images/image_mxoh4qon_uhzb.png)

* `Responder`로 ntlm 챌린지 탈취 시도

![](./images/image_mxohx2h6_njf9.png)

![](./images/image_mxohxbjo_y8l2.png)

* 성공

![](./images/image_mxohxs6w_wdat.png)

- 모드 5600으로 해시크랙

![](./images/image_mxoksl38_tvi6.png)

* 얻은 비밀번호로 sql 로그인

![](./images/image_mxoktgvr_556d.png)

- 성공

* 쉘 명령도 잘 실행되는 것을 확인

![](./images/image_mxokw3zw_hyz4.png)

- 리버스쉘을 위해 `nc.exe` 업로드

![](./images/image_mxokyzdo_r9xi.png)

* 리버스쉘 연결

![](./images/image_mxol499y_66og.png)

![](./images/image_mxol4ijl_hnts.png)

- 권한을 열거해보니 `SeImpersonatePrivilege`가 있음

![](./images/image_mxolg9h7_lch1.png)

* `GodPotato` 업로드

![](./images/image_mxolpai6_g8tx.png)

- 실행하여 권한 상승 시도

![](./images/image_mxolt6zv_6xbv.png)

* `system` 권한으로 리버스쉘이 열린 것을 확인

![](./images/image_mxoltkx8_mdmx.png)

- 플래그 확인

![](./images/image_mxoqpopn_og15.png)

- 플래그 제출

![](./images/image_mxotk0by_dsk3.png)

## References

- [HTB Querier machine 과정정리](https://write3448.tistory.com/entry/HTB-Querier-machine-%EA%B3%BC%EC%A0%95%EC%A0%95%EB%A6%AC)
- <https://github.com/decalage2/oletools/wiki/olevba>
- [1433 - MSSQL 침투 테스트 - Microsoft SQL Server - HackTricks](https://hacktricks.wiki/ko/network-services-pentesting/pentesting-mssql-microsoft-sql-server/index.html#%EC%9A%B4%EC%98%81-%EC%B2%B4%EC%A0%9C-%EB%AA%85%EB%A0%B9-%EC%8B%A4%ED%96%89)
- [1433 - mssql | 펜테스트 위키](https://pentestwiki.com/post-exploit/protocols/1433-mssql#xp-cmdshell)
