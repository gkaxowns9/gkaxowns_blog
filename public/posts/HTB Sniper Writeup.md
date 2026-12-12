---
title: "[HTB] Sniper Writeup"
date: "2026-12-11T21:53:00"
status: "정리 완료"
tags: ["HTB", "침투", "Kali", "Security", "Windows", "Active Directory", "Write-up"]
---
## 풀이

- 루틴처럼 `nmap`사용

![](./images/image_mxiuqsh4_wjm0.png)

* http로 먼저 접근

![](./images/image_mxiurk2o_ky7r.png)

- 사이트를 살펴보다 로그인 페이지와 블로그를 발견

![](./images/image_mxiuwupx_mczc.png)

![](./images/image_mxiuxbdd_tv8g.png)

* `ffuf`와 `rockeyou` 이용하여 비밀번호 부르트포스\
  아이디는 `admin`으로 게싱

![](./images/image_mxiwwqwx_9xja.png)

* 성공하지 못 한거 같음
* Sign Up을 뒤늦게 확인해서 일단 회원가입

![](./images/image_mxiwywds_fq3e.png)

- 들어갔더니 개발 중이라고 함

![](./images/image_mxiwzvqd_d1la.png)

* 다시 블로그로 돌아가 살펴보는 중, `lang` 파라미터에 php 파일이 들어가는 형태인 것을 확인

![](./images/image_mxix495e_dt7n.png)

- LFI가 의심되어 php filter를 사용해보았으나 안됨

![](./images/image_mxiybsvc_vax9.png)

- 그런데 또 그냥 `index.php`를 넣으면 자기자신을 include하면서 수많은 main div가 나옴

![](./images/image_mxiydzlv_jyg2.png)

* Path Traversal로 이전 페이지의 index.php를 include하려 하면 또 안됨

![](./images/image_mxiyfct5_1rnz.png)

- 즉 LFI는 맞는데 ../ 를 포함하면 안되고, php filter도 사용할 수 없는 상황
- 고민해보니 절대경로로 파일 포함이 가능할 거 같아 시도

![](./images/image_mxiys8qu_05a2.png)

![](./images/image_mxiysj62_v08g.png)

- 정상적으로 페이지가 로드되며, HTML 코드에 뭔가가 추가됨\
  이로서 파일 포함이 된다는 것은 확인

* 더 확실한 정보를 얻기 위해 SMB와 rpc에 접근해 보았으나 안됨

![](./images/image_mxizn64r_yzi6.png)

- 이전에 smb 서버를 직접 열어 파일을 다운받았던 것에서 영감을 받아 웹쉘을 smb로 올려서 RFI를 시도

![](./images/image_mxj1612l_f89t.png)

* 직접적으로 웹UI를 쓰기는 어려워 보이지만 성공

![](./images/image_mxj1a4jk_whoa.png)

* 이왕 하는거 리버스쉘로 하기 위해 `nc.exe`도 가져와 성공

![](./images/image_mxj1s7j2_9m03.png)

- 유저 폴더에 들어가니 `Administrator`, `Chris`, `Public`이 있음\
  하나씩 들어가보니 전부 거부됨

![](./images/image_mxj1vo99_c5y7.png)

* 다시 웹 사이트의 코드를 보던 중 `db.php`에서 db 크레덴셜을 획득

![](./images/image_mxj2j7zo_axnb.png)

- 해당 비밀번호가 `Chris`나 `Administrator`에게도 사용되었을 수 있으니 계정정보를 바탕으로 코드 실행

![](./images/image_mxj334ns_9u4g.png)

![](./images/image_mxj33cta_l03n.png)

- 코드 실행이 성공했으니 리버스쉘 연결

![](./images/image_mxj3rboh_ykva.png)

![](./images/image_mxj3rki6_tngt.png)

* `Chris`의 다운로드 폴더에서 이상한 파일 발견

![](./images/image_mxj3u0uf_lokm.png)

- 문서 파일임을 확인

![](./images/image_mxj3uzh7_4e9x.png)

* smb 서버를 통해 파일을 공유한 후 열람

![](./images/image_mxj43y10_um42.png)

![SMH! Hope Someone Snipes Him.](./images/image_mxj44y74_ks2m.png)

- CEO가 안드로이드 앱을 만들라고 했는데 안 한거 같음

* 루트에 못 보던 `Docs`라는 폴더가 생김

![](./images/image_mxj4elk2_jsy6.png)

- 안에 있던 `note.txt`를 확인

![](./images/image_mxj4im2x_lzt9.png)

- php를 못하니까 `yamitenshi`한테 좀 배우고 앱에 대한 문서를 작성해서 이 폴더에 두라 함

* pdf도 보려고 했으나 다운 실패

![](./images/image_mxj4nhai_4hm2.png)

- 그런데 처음에 쉘을 획득한 `iusr`유저가 `SeImpersonatePrivilege` 권한을 가지고 있었음

![](./images/image_mxj8eqmb_jxu9.png)

* 이전에 `Jeeves`를 풀이할 때 `GodPotato`를 사용하다 포기했었으나 이번에는 `PrintSpoofer`를 사용해보기로 함

![](./images/image_mxj8mn32_c4qf.png)

- 하지만 `iusr` 유저가 쓰기 권한이 있는 폴더를 찾지 못해 포기
- 악성코드가 들어간 `chm` 파일을 만들 수 있는 스크립트를 확인

![](./images/image_mxkdei6r_jysf.png)

- 윈도우 환경에서만 동작하여, 윈도우 PC에서 스크립트를 실행하고, VMWare Tool로 파일 이동

![](./images/image_mxk821mv_3g7y.png)

- 악성 스크립트가 리버스쉘을 실행하게 하기 위해 nc를 설치

![](./images/image_mxk82odc_zw6m.png)

- 악성 스크립트를 `Docs` 폴더에 넣음

![](./images/image_mxkbkhlw_xdjs.png)

* 기다리면 어드민 계정으로 리버스쉘이 열림

![](./images/image_mxkd69eo_on0h.png)

* 플래그 제출

![](./images/image_mxk9whv3_onnb.png)

## References

- [HTB: Sniper](https://0xdf.gitlab.io/2020/03/28/htb-sniper.html#priv-chris--administrator)
- [Invoke-Command (Microsoft.PowerShell.Core) - PowerShell](https://learn.microsoft.com/ko-kr/powershell/module/microsoft.powershell.core/invoke-command?view=powershell-7.6#-credential)
- [PowerShell 함수에 자격 증명 지원 추가 - PowerShell](https://learn.microsoft.com/ko-kr/powershell/scripting/learn/deep-dives/add-credentials-to-powershell-functions?view=powershell-7.6)
- [Linux에서 CHM 파일을 여는 방법](https://blog.desdelinux.net/ko/%EB%A6%AC%EB%88%85%EC%8A%A4%EC%97%90%EC%84%9C-chm-%ED%8C%8C%EC%9D%BC%EC%9D%84-%EC%97%AC%EB%8A%94-%EB%B0%A9%EB%B2%95/)
- <https://github.com/samratashok/nishang/blob/master/Client/Out-CHM.ps1>
- [SeImpersonatePrivilege | 펜테스트 위키](https://www.pentestwiki.com/privilege-escalation/windows/seimpersonateprivilege#printerspoofer)
- <https://www.youtube.com/watch?v=QxHmDEG9mJo>
