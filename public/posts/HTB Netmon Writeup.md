---
title: "[HTB] Netmon Writeup"
date: "2026-11-08T00:33:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxdfnzz3_4iej.png)

* http로 접근해보니 네트워크 모니터링 사이트가 나오고 로그인 하라고 함

![](./images/image_mxdfq6ds_bazx.png)

- HTML 주석으로 개발자를 고용한다기에 들어가보니 이 프로그램을 만든 제작사로 보임

![](./images/image_mxdft4gr_nox1.png)

![](./images/image_mxdfthte_yymc.png)

- 밑의 버전 정보도 있으니 CVE를 검색하여 다운로드

![](./images/image_mxdfuerq_w6ki.png)

![](./images/image_mxdfymtr_jrpd.png)

![](./images/image_mxdfyzkx_ae8q.png)

* 받은 poc를 실행시켰으나, 아이디와 비밀번호를 알아야 해서 실패

![](./images/image_mxdgamy0_q6un.png)

- FTP에 대해 알아보던 중, `anonymous` 유저에 대한 접속을 허용하는 취약점 사례에 대해 알게 됨

![](./images/image_mxdgybe3_3tb1.png)

- `anonymous`를 Name으로 로그인을 시도하니 성공

![](./images/image_mxdh1203_5pzv.png)

- `Program Files (x86)`에서 웹 서비스인 `PRTG Network Monitor`를 발견

![](./images/image_mxdij1nl_fu4n.png)

- 로그를 다운받아서 확인해보았으나 그럴듯한 정보는 없는 듯 보임

![](./images/image_mxdj28qp_c086.png)

- `ls -al`으로 숨겨진 파일/폴더를 확인할 수 있다고 하여 확인

![](./images/image_mxdj1vaw_86ig.png)

- `ProgramData/Paessler` 경로에서 `PRTG Network Monitor`를 발견

![](./images/image_mxdj6jnq_i2vn.png)

* 배치 파일을 제외한 Configuration 파일을 전부 다운로드

![](./images/image_mxdj5p8x_2ldb.png)

* 이전 백업 Config 파일에서 DB의 비밀번호를 찾음

![](./images/image_mxdjec4w_y0u9.png)

- 해당 비번이 웹사이트의 비번과 유사할 거라 생각하여 일단 로그인 시도\
  `PrTg@dmin2018`이 아닌 `PrTg@dmin2019`로 로그인됨

![](./images/image_mxdjsbjj_6dih.png)

* 비밀번호를 확인하였으니 다시 전에 받은 CVE poc를 실행

![](./images/image_mxdjvv21_yxf0.png)

* 리버스 쉘이 붙은 것을 확인

![](./images/image_mxdjw6m0_4wbj.png)

- 그대로 Administrator의 Desktop 폴더에서 flag를 확인할 수 있음

![](./images/image_mxdjxcwl_mfj3.png)

- flag 제출

![](./images/image_mxdjy3xe_6r0f.png)

## References

- <https://github.com/BardLaudian/CVE-2018-9276>
- [Enumeration (정보 수집 및 열거) | 레드팀 플레이북](https://www.xn--hy1b43d247a.com/misc/host-based-cheatsheet-feat.-oscp/enumeration#port-21-ftp)
- [\[Hack The Box\] Netmon Write up](https://dltjdms.tistory.com/26)
- [\[취약점 사례\] Anonymos FTP 의 취약점](https://tech-dailylife.tistory.com/entry/%EC%B7%A8%EC%95%BD%EC%A0%90-%EC%82%AC%EB%A1%80-Anonymos-FTP-%EC%9D%98-%EC%B7%A8%EC%95%BD%EC%A0%90)
