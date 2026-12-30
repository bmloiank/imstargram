  ## 프로젝트 초기 셋팅
### 1. 내가 사용할 앱 등록
``` python
INSTALLED_APPS = [
    'django.contrib.admin',             # 어드민
    'django.contrib.auth',              # 회원-인증
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # '생성한 app이름', <- 쉼표 잊지말고 꼭 쓰기(나중에 안까먹어요.)
]
```

### 2. template 셋팅
(1) 프로젝트 폴더/templates 폴더를 생성하기
(2) settings.py에서 templates 경로 설정
``` python
import os  # 맨위에
...
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        # 프로젝트의 templates 폴더를 템플릿 경로로 등록
        'DIRS': [os.path.join(BASE_DIR, "templates")],
        ...
    },
]
```


### 3. static 셋팅
(1) 프로젝트폴더/static 폴더를 생성하기
(2) settings.py에서 static 경로 설정

```python
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR
STATICFILES_DIRS = [
    BASE_DIR / 'static',
]
```


### 4. Time 셋팅
UTC(국제 표준시) 한국은 UTC +9
```python
TIME_ZONE = 'Asia/Seoul'
```



## 앱생성하기
### 1. 앱생성하기
```
$ django-admin startapp 앱이름
```

### 2. settings.py에 앱 등록하기
``` python
INSTALLED_APPS = [
    'django.contrib.admin',             # 어드민
    'django.contrib.auth',              # 회원-인증
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # '생성한 app이름', <- 쉼표 잊지말고 꼭 쓰기(나중에 안까먹어요.)
]
```

### 3. 앱별로 urls.py vkdlf생성후 config/urls.py에 연결하기
- config/urls.py에다가 앱별로 만든 urls.py를 연결하기

```python
from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include("feed.urls"))
]

```

### 4. 앱별 urls.py에서 메인 함수를 생성하기
(1) 앱이름/urls.py
```python
from django.urls import path
from . import views

urlpatterns = [
    path('', views.main, name='main')
]
```

(2) 앱이름/views.py
```python
from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.

def main(request):
    return HttpResponse('하이루')
```



## 템플릿 파일 구조화 하기
### 1. Base.html 생성
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}{% endblock %}</title>
</head>
<body>
    BASE

    {% block 블록이름(본문은 보통 content) %}
        <!-- 실제 다른 페이지에서 작성한 내용이 들어갈 공간 -->
    {% endblock %}
</body>
</html>

```

### 2. 페이지 .html 생성
base.html을 가져와서 content 블록 부분에만 해당페이지별로 적용
```html
{% extends 'base.html' %}

{% block title %}
진짜 제목인가..?
{% endblock %}


{% block content %}
진짜인가? 쏙 들어가나?
{% endblock %}
```

### 3. header, footer 분리 후 base.html에 삽입하기
templates/base.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}{% endblock %}</title>
</head>
<body>
    {% include 'header.html' %}
    BASE
    {% block 블록이름(본문은 보통 content) %}
        <!-- 실제 다른 페이지에서 작성한 내용이 들어갈 공간 -->
    {% endblock %}
    {% include 'footer.html' %}
</body>
</html>

```




# User 모델
우리가 이때까지 사용해던 유저(어드민, 간단한 로그인) Django가 기본적으로 제공하는 User
username
password
password 확인

first_name
last_name
email

active 활성화/비활성화
is_staff
is_super

last_login 
date_joined 가입일자

+ 알파를 추가해서 Custom User를 생성해보자.



AbstractUser            vs      AbstractBaseUser
장고가 제공해주는 컬럼 + 추가           완전 처음부터


## 1. users 앱을 생성하기
### (1) users 앱 생성하기
```
$ django-admin startapp 앱이름
```
### (2) config/settings.py에서 새로만든 앱추가하기
```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'feed',
    'users',
]

```

## 2. AbstractBaseUser 클래스 상속
User 장고에서 제공하는 유저가 아니라 내가 커스텀해서

인스타 계정

* username
nickname
* password
* email
phone
profile_image
bio
website
gender

* is_active
* is_admin
* date_joined


```python
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    nickname = models.CharField(max_length=10)
    phone = models.CharField()
    # static/css/main.css => charfield
    # static/css/야 이정하면 파일이름만 저장
    profile_image = models.ImageField(
        upload_to='profile/',
        null=True,
        blank=True,
        )
    bio = models.TextField(        
        null=True,
        blank=True,)
    website = models.TextField(
        null=True,
        blank=True,
    )
    gender = models.CharField()

    class Meta:
        # DB 테이블명
        db_table='users'
        # 관리자페이지 이름 설정
        verbose_name="회원"             # 단수
        verbose_name_plural="회원리스트"   # 복수

```

### ImageField 사용시 pillow 설치
```
$ pip install pillow 설치
$ pip freeze > requirements.txt
```

### 어드민설정하기 
users/admin.py
```python
from django.contrib import admin
from .models import User

admin.site.register(User)
```



## 3. Custom User 모델 설정하기
Django에게 기본 User모델 대신 우리가 만든 User 사용하도록 지정하기

config/settings.py
```python
AUTH_USER_MODEL='앱이름.User'
```


## 4. 최고관리자 생성하기
```
$ python manage.py createsuperuser
```
username : admin
emailaddress : admin@서비스이름.com
비밀번호 1234 (원래안보여요.)











# <웹 구조>
- 웹브라우저(크롬, 웨일, 엣지)
                     (GET방식 / POST방식)
클라이언트(유저)     ----요청(request)---->      서버(구글)
                 <-----응답(response)---
                    -> html을 보내줍니다.

### GET방식 : URL에 데이터를 보내는것
- 페이지 넘어가는 것  또한 url을 사용해서
- /?key=value 
ex) 정렬, 페이지네이션, 검색 기타 등등....

### POST방식 : URL아 아니고 숨겨서 보내는것
- 긴글을 쓸때 : url 넣기에는 너무 길때 ex) 게시글, 블로그
- 보안이 필요할때 : url 노출이된다.   ex) 로그인, 회원가입 등 

# DJango 구조 MTV구조
M: Model (DB)         : 데이터다루기 저장
T: Template(HTML,화면) : 보여주기
V: View  (파이썬) : model - template 사이의 모든것 다 하는것. 잡다한거

                                    -------  서버  --------------------------------------------------------
                                    |
                                    | (urls.py)                      (view)
클라이언트(유저)  ----요청(request)----> | url 확인  누가 처리할지 결정   =>   뭐할지 요청받아 
                                    |                               (1) 만약에 데이터필요해 ===> Model을 사용
                                    |                               데이터를 중간 가공
                                    |                               (2) 만약에 응답을 해야해 ===> Template 사용
              <-----응답              -----------------------------------------------------------------------
              (Template에서 처리한 html를 responese하기)



