from django.urls import path
from .views import *

urlpatterns = [
    path('create/', MalumotlarCreate.as_view(), name='create'),
    path('list/', MalumotlarList.as_view(), name='list'),
    path('search/', MalumotlarSearch.as_view(), name='search'),
    path('detail/<int:pk>/', MalumotlarDetail.as_view(), name='detail'),
    path('update/<int:pk>/', MalumotlarUpdate.as_view(), name='update'),
    path('delete/<int:pk>/', MalumotlarDelete.as_view(), name='delete'),
]
