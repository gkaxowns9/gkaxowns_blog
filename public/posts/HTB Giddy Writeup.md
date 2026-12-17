---
title: "[HTB] Giddy Writeup"
date: "2026-12-16T16:05:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxq5gl99_07jb.png)

* `http`에 접속하니 강아지가 나옴

![](./images/image_mxq5iiuz_vhkv.png)

* https로 접속해도 같은 강아지가 있음
* `ffuf`로 디렉토리 퍼징을 돌리니 `remote`라는 수상한 디렉토리 발견

![](./images/image_mxq5movx_qpnh.png)

- 크레덴셜을 확보하면 PowerShell을 열어주는 것으로 보임

![](./images/image_mxq5nz4k_amdf.png)

- 더 이상 얻을 수 있는게 없어 다시 퍼징을 돌리니 새로운 엔트포인트 발견

![](./images/image_mxq8jiti_k2sp.png)

- 물품 리스트가 있음

![](./images/image_mxq9ipwb_dbrk.png)

* 검색기능에서 SQLi가 의심되는 부분을 찾음

![](./images/image_mxq9ksft_9f4w.png)

![](./images/image_mxq9la39_jya7.png)

- `responder`를 이용하여 NTLM을 탈취해보기로 함

![](./images/image_mxqahqly_0o6e.png)

- payload를 인코딩하여 패킷 변조

![](./images/image_mxqbfwsf_mb1x.png)

![](./images/image_mxqbfe0s_kxnr.png)

* 해시 탈취 성공

![](./images/image_mxqbghvk_fm3a.png)

- 해시 크랙

![](./images/image_mxqbiaxf_zinu.png)

* 전에 찾은 그 페이지에서 로그인해 쉘 획득

![](./images/image_mxqbnxi4_5c53.png)

- `Document`에서 `dir`을 치니 이상한 파일을 발견

![](./images/image_mxqbu63j_dqei.png)

- 실행 권한도 없고 바이너리도 아닌거 같아 열어보니 멈추라고 함

![](./images/image_mxqbyrey_79cn.png)

- AI 검색해보니 LPE CVE가 있는 프로그램의 이름이였음

![](./images/image_mxqbxpby_9l0d.png)

- `msfvenom`으로 exe 리버스쉘을 만듬

![](./images/image_mxqc48ft_k1d1.png)

- PoC대로 `ProgramData\unifi-video`에 들어옴

![](./images/image_mxr79hvl_f89e.png)

- 다운로드

![](./images/image_mxr7kw4e_nq6p.png)

- 테스트로 실행하려 하는데 바이러스가 있다고 함

![](./images/image_mxr7knbz_qx3u.png)

- 리버스쉘을 바이러스로 잡는 것 같아 직접 flag를 가져오는 코드를 작성

![](./images/image_mxrcg0mh_oap5.png)

- 프로그램 빌드

![](./images/image_mxrfo6qu_175g.png)

- 프로그램 다운로드 후 강제로 재시작

![](./images/image_mxrcnr5v_sx7r.png)

![](./images/image_mxrcnhuz_tafx.png)

- 플래그 조회 후 제출

![](./images/image_mxrfls4p_djxg.png)

## References

- <https://medium.com/@amirgholizadeh/stealing-windows-ntlm-with-sqli-59dfff6c6509>
- [HTB: Giddy](https://0xdf.gitlab.io/2019/02/16/htb-giddy.html)
- <https://nvd.nist.gov/vuln/detail/cve-2016-6914>
- [Ubiquiti UniFi Video 3.7.3 - 'taskkill.exe' Insecure Folder Permissions / Local Privilege Escalation (LPE)](https://www.exploit-db.com/exploits/43390)
- [Debian / Ubuntu - mingw-w64](https://www.mingw-w64.org/getting-started/debian/)
