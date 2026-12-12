---
title: "[HTB] Return Writeup"
date: "2026-12-12T02:53:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxjcly66_l6a6.png)

* `http`먼저 확인

![](./images/image_mxjcmn0y_raes.png)

- `setting.php`에서 389포트에 접속할 수 있어보이는 화면이 있음

![](./images/image_mxjctk7b_9ldl.png)

* smbmap을 써도 열거 실패

![](./images/image_mxjdhhcx_a5uj.png)

- setting 페이지에서 얻었던 printer username을 이용하여 AS-REPRoasting을 시도했으나 실패

![](./images/image_mxjdujgz_ag40.png)

- 혹시 몰라서 유저이름을 검증해 보니 맞음

![](./images/image_mxjdx9td_8nsw.png)

* rpc anonymous 접속이 되는 것을 확인

![](./images/image_mxje9e0f_r3k4.png)

- 하지만 권한이 부족하여 열거는 진행하지 못함
- 웹사이트로 다시 돌아가서 서버 주소가 수정이 되는 것을 보고 Kali로 변경

![](./images/image_mxjeg3xp_tvh5.png)

- 389 포트를 열고 기다리는 password처럼 보이는 `1edFg43012!!`를 얻음

![](./images/image_mxjehjjw_q1h1.png)

- 389는 원래 ldap 포트이므로 `evil-winrm`으로 로그인될 거라 생각

![](./images/image_mxjf6b1k_vhup.png)

- 성공

* 그룹을 열거해보니 `Server Operators`라는 뭔가 권한이 높아보이는 그룹이 있음

![](./images/image_mxjgr9t1_6gkv.png)

- 찾아보니 서비스의 바이너리 경로를 변경하여 LPE가 가능하다고 함

![](./images/image_mxjgsy2s_066l.png)

- 프로세스 열거

![](./images/image_mxjh0ktm_bl4u.png)

- 접근 권한이 있는 프로세스 확인

![](./images/image_mxjgzzke_ncv0.png)

* 프로세스 정보 열거

![](./images/image_mxjh4qio_a5y7.png)

- 리버스쉘을 열 생각이라 `nc.exe`도 다운

![](./images/image_mxjha72m_k19m.png)

* 바이너리 경로가 수정된 것을 확인

![](./images/image_mxjhd8gd_du5r.png)

* 재시작하니 리버스쉘이 연결된 것을 확인

![](./images/image_mxjheq72_e32n.png)

![](./images/image_mxjhf5gh_l4l5.png)

- 리버스쉘이 얼마 가지 못하기에 빠르게 플래그 확인

![](./images/image_mxjhls6b_6dld.png)

* 플래그 제출

![](./images/image_mxjhjkb1_fotl.png)

## References

- [HTB - Return 풀이](https://claude97.tistory.com/entry/HTB-8)
- [Server Operators | 펜테스트 위키](https://www.pentestwiki.com/privilege-escalation/active-directory/server-operators)
- [정보 수집 - 파워쉘 | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/enumeration/powershell)
- [sc.exe 명령어 (Windows Service 명령어)](https://m.blog.naver.com/wwwkasa/80150878438)
- [common/evil-winrm (한국어) - Nix](https://nix.reinhart1010.id/ko/common/evil-winrm.html)
