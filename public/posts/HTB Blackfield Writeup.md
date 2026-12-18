---
title: "[HTB] Blackfield Writeup"
date: "2026-12-17T23:05:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxrospqk_7wsa.png)

* `smbclient`로 열거해보니 `profiles$`가 있음

![](./images/image_mxrovq18_xp3s.png)

* 접근하여 열거하니 유저들의 이름이 디렉토리로 적혀있음

![](./images/image_mxrpidmf_de3s.png)

* `kerbrute`로 유저명 검증

![](./images/image_mxrq5yz9_uesm.png)

- AS-REPRoasting을 통해 `support`의 비밀번호 해시 탈취

![](./images/image_mxrqai3m_8fo5.png)

- 해시크랙

![](./images/image_mxrqo6i5_a009.png)

![](./images/image_mxrqoub3_eji1.png)

- 쉘에 접근해보려 했으나 안됨

![](./images/image_mxrqwu7f_pnq4.png)

* rpc는 접근이 되는 것을 확인

![](./images/image_mxrrr426_5ozu.png)

- `bloodhound`로 알아보면 `audit2020`의 비밀번호를 바꿀 수 있다고 하여 바꿈

![](./images/image_mxrstv2s_ds2o.png)

![](./images/image_mxrswu66_l2ce.png)

- `audit2020`의 계정으로 SMB를 열거해보니 많은 Disk에 접속이 가능해짐을 확인

![](./images/image_mxrszm68_0izm.png)

- `forensic`에 접근

![](./images/image_mxrt2xzw_m45y.png)

* 일단 모든 파일들을 전부 다운로드

![](./images/image_mxskigrp_dbge.png)

![](./images/image_mxsl8a5x_oixe.png)

* 다운로드한 파일들 중에서 `lsass.zip`이라는 것을 발견

![](./images/image_mxsldo5q_d63r.png)

* 검색해보니 이 덤프파일을 분석해서 NTLM 해시를 얻을 수 있다는 것을 확인

![](./images/image_mxsleyld_6pq7.png)

![](./images/image_mxslg0vq_34c3.png)

- 이에 주로 사용되는 `MimiKatz`는 윈도우 CLI기에 리눅스에서도 사용 가능한 `pypykatz`를 사용하기로 함

![](./images/image_mxslhrb3_1dpa.png)

- &#x20;결과가 엄청나게 많이 나온 것을 확인

![](./images/image_mxslya7c_8zm0.png)

- 그럴 듯한 유저들만 찾아보니 NT 해시를 획득하여 Pass the Hash로 로그인 시도를 해보기로 함

![](./images/image_mxsm5smr_0sws.png)

- `Administrator`로 로그인을 시도했으나 실패

![](./images/image_mxsmdhbv_mlf5.png)

- 바로 `svc_backup`으로 다시 로그인을 시도하여 성공

![](./images/image_mxsmfrju_a8oo.png)

* 당연히 백업 계정이기에 백업 그룹에 있는 것을 확인

![](./images/image_mxsn19vs_t2iq.png)

- 알아보니 이를 이용해 정보를 탈취하여 LPE가 가능하다는 것을 확인

![](./images/image_mxsn27m2_q3p4.png)

* 나와있는 데로 파일을 옮기고 스크립트도 작성함

![](./images/image_mxsn98v5_6vrq.png)

- 스크립트 실행

![](./images/image_mxsnl0qm_pcpq.png)

* 나온 파일을 확인하기 위해 SMB 서버를 열어 파일을 SMB 서버에 저장

![](./images/image_mxsno73f_asta.png)

![](./images/image_mxso0j29_80pa.png)

- `impacket-secretsdump`를 이용해 `Administrator`의 해시를 얻어냄 

![](./images/image_mxso3aal_jq79.png)

* 알아낸 해시를 통해 Pass the Hash로 로그인 성공

![](./images/image_mxso6ot4_fv3v.png)

- 플래그 조회 후 제출

![](./images/image_mxso8enx_6sxy.png)

## References

- <https://medium.com/@nathanaeldesimon/blackfield-htb-walkthrough-e7f6e781b96d>
- [HTB Writeup | Blackfield | C:\Helich0pper](https://helich0pper.github.io/blackfield/)
- [ForceChangePassword | 펜테스트 위키](https://pentestwiki.com/active-directory/dacl/forcechangepassword)
- [Reset AD user password with Linux](https://malicious.link/posts/2017/reset-ad-user-password-with-linux/)
- <https://www.cyberone.kr/news-trends-detail?id=94804&page=1>
- <https://kitploit.com/ko/tools/github/skelsec/pypykatz>
- [Backup Operators | 펜테스트 위키](https://pentestwiki.com/data-theft/active-directory/backup-operators)
