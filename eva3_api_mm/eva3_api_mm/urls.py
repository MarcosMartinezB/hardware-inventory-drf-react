
from django.contrib import admin
from django.urls import path
from computacion import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('ruta_json/',views.obtenerComputador),
    path('computacion/',views.computacion_list),
    path('computacion/<int:id>/',views.computacion_detail),
]
