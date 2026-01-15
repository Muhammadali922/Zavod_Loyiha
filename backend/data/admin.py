from django.contrib import admin
from .models import Malumotlar


@admin.register(Malumotlar)
class MalumotlarAdmin(admin.ModelAdmin):
    list_display = ('id', 'name',)
    search_fields = ('name',)
