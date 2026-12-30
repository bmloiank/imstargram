from django.http import HttpResponse 
from django.shortcuts import render

# Create your views here.

def signup(request):
    # 요청이 get방식이라면 html 랜더하기
    if request.method == 'GET':    
        return render(request, 'users/signup.html')
    elif request.method == 'POST':
        return HttpResponse('post 방식')