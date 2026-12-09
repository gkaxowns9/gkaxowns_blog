---
title: "[HTB] Jerry Writeup"
date: "2026-11-06T15:05:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxeylscm_ax2q.png)

* 445 포트를 보고 SMB에 접근하기 위해 `smbmap`을 사용하였으나 접근할 수 있는 것이 없음

![](./images/image_mxeyov76_wz58.png)

* 다시 `nmap`을 사용하여 스캔해보니 `9255` 포트가 http라는 것을 확인

![](./images/image_mxf04y8x_h6rt.png)

- 하지만 접근해도 아무런 화면도 나오지 않음

![](./images/image_mxf0dwgo_yk5i.png)

- 구글 AI에 `achat`과 해당 포트를 검색하니 메신저 프로그램이고, Remote BoF CVE가 있다고 함

![](./images/image_mxf0lz94_4lzg.png)

- PoC를 다운받고 `Metasploit`으로 실행

![](./images/image_mxfofd0k_9kuo.png)

![](./images/image_mxfof338_x6h6.png)

* 리버스 쉘이 붙은 것을 확인

![](./images/image_mxfos0te_2w40.png)

- `Alfred`라는 이름의 유저를 발견

![](./images/image_mxfovab5_h2l9.png)

- 해당 유저에게서 유저 플래그를 획득

![](./images/image_mxfowr6d_dii2.png)

* 그대로 Administrator의 Desktop 폴더의 `root.txt`에도 접근해봤으나 엑세스가 거부된다는 것을 확인

![](./images/image_mxfoz9op_7df0.png)

- `icacls`를 사용하여 엑세스 권한을 변경할 수 있다는 것을 알게 됨

![](./images/image_mxfsws01_eagm.png)

- `alfred`에게 권한을 부여

![](./images/image_mxfsz20f_k247.png)

* 플래그 조회 후 제출

![](./images/image_mxft05fc_dl2t.png)

## References

- [Achat 0.150 beta7 - Remote Buffer Overflow](https://www.exploit-db.com/exploits/36025)
- <https://www.youtube.com/watch?v=f3Bn3VAzc3g>
- [메타스플로잇(Metasploit) Msfconsole 사용법 및 활용 / 업데이트](https://t-okk.tistory.com/187)
- [HTB: Chatterbox](https://0xdf.gitlab.io/2018/06/18/htb-chatterbox.html)
- [\[PowerShell\] icacls 명령어](https://noong2.tistory.com/12)
