---
title: "[HTB] Pilgrimage Writeup"
date: "2026-12-26T02:01:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- `nmap`을 사용

![](./images/image_my3fa862_jp33.png)

* http로 접근하니 `pilgrimage.htb`으로 가라고 함

![](./images/image_my3eu241_hoxn.png)

* hosts 파일에 추가하고 재접속

![](./images/image_my3evlcj_0s88.png)

![](./images/image_my3ewpur_f85b.png)

- 파일 업로드 기능이 있어보여 시도

![](./images/image_my3ezg9w_wyem.png)

![](./images/image_my3ezoh0_a8lz.png)

- php 웹쉘을 올려봤으나 안됨

![](./images/image_my3f18d6_40rf.png)

- 로그인 해서 대시보드를 보니 그냥 그동안 업로드한 URL을 모으는 곳임

![](./images/image_my3f9dz8_5flk.png)

- 더 볼게 없을거 같아서 ffuf로 디렉토리 퍼징

![](./images/image_my3fpgak_qnhm.png)

- .git이 있음
- 구글 AI 검색으로 git-dumper를 통해 이 .git의 정보를 얻을 수 있다고 함

![](./images/image_my3g2v17_f46k.png)

- 설치 후 바로 시도

![](./images/image_my3g4zgx_ypn2.png)

- vscode로 열어 삭제된 파일들을 전부 복원

![](./images/image_my3g9617_ca44.png)

- 한 파일이 복원이 안되는데 magick이라는 바이너리로 보임

![](./images/image_my3gttz4_ifv2.png)

- `index.php`에서 이 바이너리를 호출하여 이미지를 처리하는 거로 보임

![](./images/image_my3gxkgg_m9mk.png)

- 저 바이너리를 `ImageMagick`이라고 게싱하고 검색하니 CVE가 있음

![](./images/image_my3hdfp7_0sbr.png)

- PoC 다운로드

![](./images/image_my3hfq60_4mji.png)

- `login.php`에서 sqlite를 사용한다는 것을 확인

![](./images/image_my3hh8x3_jvle.png)

- 해당 sqlite 파일을 읽게 PoC를 실행

![](./images/image_my3hlcpi_xm3d.png)

- 나머지는 PoC 따라하며 파일을 읽기

![](./images/image_my3hz50w_qr3b.png)

![](./images/image_my3i3f60_5vs6.png)

![](./images/image_my3i3o9q_am74.png)

![](./images/image_my3i4ohj_enwc.png)

* 이를 이용하여 ssh 로그인을 시도하다보면 `emily` : `abigchonkyboi123`를 얻게 됨

![](./images/image_my3i8o76_loyk.png)

* 열거를 위해 pspy 사용

![](./images/image_my3igfy2_8sx0.png)

![](./images/image_my3ig6ug_em11.png)

![](./images/image_my3ijv3a_ytad.png)

- `malwarescan.sh`가 실행되는 것을 발견

![](./images/image_my3ildq2_kuc0.png)

- 스크립트를 열어보니 `binwalk`라는 것을 사용

![](./images/image_my3iq24s_bji1.png)

- 버전정보 확인

![](./images/image_my3is03r_jziq.png)

- 검색하자마자 RCE가 뜸

![](./images/image_my3isqi3_11zn.png)

- PoC 실행

![](./images/image_my3ixgdi_6zvv.png)

![](./images/image_my3izwwp_ruum.png)

- 리버스쉘이 열림

![](./images/image_my3j2o9q_g4z7.png)

* 플래그 제출

![](./images/image_my3j3hal_9k9a.png)

## References

- [git-dumper | 0xBEN | Notes](https://notes.benheater.com/books/web/page/git-dumper)
- [HTB Pilgrimage machine 과정정리](https://write3448.tistory.com/entry/HTB-Pilgrimage-machine-%EA%B3%BC%EC%A0%95%EC%A0%95%EB%A6%AC)
- [NVD - Home](https://nvd.nist.gov/vuln/detail/cve-2022-44268)
- <https://github.com/entr0pie/CVE-2022-44268>
- [Binwalk 2.3.2 - Remote Command Execution (RCE)](https://www.exploit-db.com/exploits/51249)
