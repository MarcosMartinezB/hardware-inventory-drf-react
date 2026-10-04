from django.contrib import admin

from computacion.models import Computacion

class ComputacionAdmin(admin.ModelAdmin):
    list_display=["id","codigo","repuesto","marca","fabricante","precio","compatibilidad","stock","tipo_componente"]

admin.site.register(Computacion,ComputacionAdmin)