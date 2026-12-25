---
title: "[HTB] Editorial Writeup"
date: "2026-12-25T14:19:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Linux", "Write-up"]
---
## 풀이

- 먼저 열려있는 TCP 포트를 찾기위해 `nmap`을 사용

![](./images/image_my2ksv23_h7iu.png)

- ssh, ttp가 열려있고 `editiorial.htb`라는 도메인을 씀
- hosts 파일을 수정한 후 http로 먼저 접근

![](./images/image_my2l9los_3xkv.png)

* 책 홍보 사이트 같음
* 업로드할 수 있는 곳이 있길레 테스트로 파일을 올림

![](./images/image_my2lhcx0_2una.png)

- 파일을 올려도 확인할 수 있는 페이지가 없어보임\
  퍼징을 돌려도 나오지 않음

![](./images/image_my2lkmw6_84gv.png)

* 파일 업로드 말고 url도 넣을 수 있었으니 서버를 열어서 테스트

![](./images/image_my2lw0c1_j6ab.png)

![](./images/image_my2lyl87_n03n.png)

* 요청이 오는 것을 확인

![](./images/image_my2m33kf_e331.png)

- 이제 할 수 있는게 없어서 HTML 소스를 봤는데 이미지 미리보기의 url이 `static/uploads/~~`로 되어 있는 것을 확인

![](./images/image_my2m7poj_do6w.png)

* 그냥 페이지로 들어가면 안 뜨길레 다시 요청을 보내고 curl로 조회하니 뭐가 뜸

![](./images/image_my2mnnde_f433.png)

* 내 서버로 날린 curl과 똑같이 생김\
  이거로 이미지가 아닌 내용도 다운받아 저장하여 읽을 수 있다는 것을 확인

![](./images/image_my2mp8rj_cjpb.png)

- `localhost`를 입력하여 SSRF로 Ubuntu 서버에 접근해보려 했으나 실패

![](./images/image_my2o0ic5_wyni.png)

- Wappalyzer로 확인해보니 Nginx가 리버스프록시로 80포트를 쓰고 있음\
  실제 웹 서비스의 포트는 다른 것을 사용

![](./images/image_my2o2g2k_pl2g.png)

- burp Intruder로 공격 시도

![](./images/image_my2o6a0m_5hgq.png)

* 애매하게 길이가 다른 포트를 발견

![](./images/image_my2p3r92_eig4.png)

- 반환한 url로 curl 날려보니 JSON 파일이 있음

![](./images/image_my2p6kdu_jj8w.png)

* 다시 확인해보니 api 엔드포인트 JSON이 있음

![](./images/image_my2p8ppm_wngv.png)

- 최근 메시지를 조회하니까 크레덴셜이 있음

![](./images/image_my2psv98_207r.png)

![](./images/image_my2prv7j_ylji.png)

- 탈취한 크레덴셜으로 ssh 로그인 성공

![](./images/image_my2px26y_oh2b.png)

* 당장 이 계정으로 권한 상승은 안 될거 같음

![](./images/image_my2rph22_0abh.png)

* 홈 디렉토리에 apps에서 .git을 발견

![](./images/image_my2pz113_h9lf.png)

- `git cli`가 설치되어 있길레 조회

![](./images/image_my2q6dl2_6zm0.png)

- 삭제된 파일을 전부 되돌림

![](./images/image_my2q8c7q_u0xy.png)

- 다운 받으려고 압축

![](./images/image_my2qbzw3_ukiy.png)

* kali로 다운

![](./images/image_my2qdocu_pirb.png)

![](./images/image_my2rktrh_ilmn.png)

- vscode에서 깃 커밋들을 보다보니 다른 크레덴셜이 적혀있었던 커밋을 발견

![](./images/image_my2rtkw7_pf6f.png)

- 해당 크레덴셜로 ssh 로그인 성공

![](./images/image_my2rvirv_7yqp.png)

- 어떤 파이썬 파일을 관리자 권한으로 실행시킬 수 있어보임

![](./images/image_my2rwjv3_5sen.png)

- 코드를 확인해보니 git에서 clone 해서 배포하는 코드로 보임

![](./images/image_my2rzkwc_3nfl.png)

- 파이썬 리버스쉘 코드를 생성

![](./images/image_my2s10of_dbz3.png)

- 코드를 수정하려 했으나 쓰기 권한이 없어서 안 되는 것 같음

![](./images/image_my2s4pv2_mffp.png)

- GitPython 버전을 보니까 CVE가 있는 버전임

![](./images/image_my2sb714_s696.png)

![](./images/image_my2scktu_2c96.png)

- PoC를 실행시키니 root 계정으로 pwned 파일이 생성된 것을 확인 -> LPE 가능

![](./images/image_my2sglnj_k9sv.png)

- 생성했던 파이썬 리버스쉘을 참고하여 리버스쉘 실행

![](./images/image_my2t1rfp_u3qk.png)

![](./images/image_my2t24sk_qsjo.png)

* 플래그 조회 및 제출

![](./images/image_my2t48gk_ifgb.png)

## References

- [HTB: Editorial](https://0xdf.gitlab.io/2024/10/19/htb-editorial.html)
- [Online - Reverse Shell Generator](https://www.revshells.com/)
- <https://www.miggo.io/vulnerability-database/cve/CVE-2022-24439>
- [Snyk Vulnerability Database | Snyk](https://security.snyk.io/vuln/SNYK-PYTHON-GITPYTHON-3113858)
