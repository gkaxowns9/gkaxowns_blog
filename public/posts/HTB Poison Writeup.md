---
title: "[HTB] SolidState Writeup"
date: "2026-11-04T02:15:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- 열려있는 TCP 포트를 찾기위해 `nmap`을 사용해야 함

![](./images/image_mx7tiowx_x3bv.png)

- http로 먼저 접근

![](./images/image_mx7tiz8c_h930.png)

- php 파일들을 테스트하는 페이지
- `listfiles.php`를 테스트하자 `pwdbackup.txt`가 있다는 것을 확인

![](./images/image_mx7tmwg7_m5zg.png)

* 해당 파일을 조회하자 무려 13번이나 인코딩된 비밀번호 문자열을 발견

![](./images/image_mx7to4hi_oh0o.png)

* 패딩 문자열 `=`과 굳이 **인코딩**이라는 단어를 쓴 점에서 Base64 Encode라고 생각
* 디코딩 사이트에 계속 넣다보니 비밀번호로 예상되는 문자열을 획득

![](./images/image_mx7tta00_x6rh.png)

* 또한 사이트에서 Path Traversal 사용이 가능한 것을 확인

![](./images/image_mx7tww6j_eq5p.png)

* 여기에서 확인할 수 있는 유저명: `charix`가 위에서 얻은 비밀번호로 SSH 접속할 수 있는 계정이라고 생각

![](./images/image_mx7u4mqx_ljna.png)

- 성공적으로 접속됨

* charix의 홈 디렉토리에 `secret.zip` 파일이 있으나, 제대로 압축 해제가 안되는 것 같음

![](./images/image_mx8hhh7a_ixtg.png)

- `scp` 명령어를 통해 파일을 다운로드 할 수 있다는 것을 확인하여 파일 다운로드

![](./images/image_mx8jic9n_y8rd.png)

![](./images/image_mx8jj86f_pbrk.png)

* unzip 하려고 보니 비밀번호가 걸려있었는데, SSH 비밀번호를 그대로 입력하니 성공

![](./images/image_mx8jlzz4_6jks.png)

- unzip된 결과물을 확인해봤으나 이상한 문자열만 있고 실행도 되지 않음

![](./images/image_mx8jptyj_iqbs.png)

* 이전에 사용했던 `pspy` 툴로 돌아가는 프로세스들을 확인해보려 했으나, 실행이 안되어 다른 방법을 시도해야 함

![](./images/image_mx8k5slr_vhgs.png)

- `netstat`를 사용하면 네트워크 사용을 모니터링 할 수 있다고 하여 시도

![](./images/image_mx8kf9iy_2v7b.png)

![](./images/image_mx8key3z_eh8s.png)

* 5801, 5901 포트를 통해 VNC에 연결하여 원격제어를 할 수 있다는 것을 확인

![](./images/image_mx8py57x_fzrp.png)

- SSH 포트 터널링을 통해 로컬 6000포트와 5901포트를 연결

![](./images/image_mx8qmo9c_5e93.png)

* 연결한 6000 포트에 `vncviewer`를 이용하여 접속 시도

![](./images/image_mx8qnvui_de0u.png)

* 비밀번호가 필요하여 생각해보다 전에 있던 `secret.zip`이 생각나 secret을 입력

![](./images/image_mx8qo617_mdpy.png)

- VNC 연결 성공

![](./images/image_mx8qp5th_f6k3.png)

- 플래그 제출

![](./images/image_mx8qrrgn_l9mp.png)

## References

- [\[Linux\] 로컬/서버간 파일 전송 (scp)](https://stevenkim1217.tistory.com/entry/%EB%A6%AC%EB%88%85%EC%8A%A4-%EB%AA%85%EB%A0%B9%EC%96%B4-%EB%A1%9C%EC%BB%AC%EC%84%9C%EB%B2%84%EA%B0%84-%ED%8C%8C%EC%9D%BC-%EC%A0%84%EC%86%A1-scp)
- [5800,5801,5900,5901 - VNC 침투 테스트 - HackTricks](https://hacktricks.wiki/ko/network-services-pentesting/pentesting-vnc.html)
- <https://github.com/h4md153v63n/CTFs/blob/main/01_HTB/13_Poison.md>
- [SSH 포트 포워딩이란? 터널링 원리와 활용법 정리](https://betwe.tistory.com/entry/SSH-%ED%8F%AC%ED%8A%B8-%ED%8F%AC%EC%9B%8C%EB%94%A9%EC%9D%B4%EB%9E%80-%ED%84%B0%EB%84%90%EB%A7%81-%EC%9B%90%EB%A6%AC%EC%99%80-%ED%99%9C%EC%9A%A9%EB%B2%95-%EC%A0%95%EB%A6%AC)
