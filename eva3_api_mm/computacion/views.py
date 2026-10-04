from django.shortcuts import render
from django.http import JsonResponse
from computacion.models import Computacion
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from computacion.serializers import ComputacionSerializer

def obtenerComputador(request):
    com = Computacion.objects.all()
    datos = {"com": list(com.values('id','codigo','repuesto','marca','fabricante','precio','compatibilidad','stock','tipo_componente'))
    }
    return JsonResponse(datos)

@api_view(['GET','POST'])
def computacion_list(request):
    if request.method == 'GET':
        com = Computacion.objects.all()
        ser = ComputacionSerializer(com, many=True)
        return Response(ser.data)

    if request.method == 'POST':
        ser = ComputacionSerializer(data = request.data)
        if ser.is_valid():
            ser.save()
            return Response(ser.data, status=status.HTTP_201_CREATED)
        else:
            return Response(ser.errors,status=status.HTTP_400_BAD_REQUEST)
@api_view(['GET','PUT','DELETE'])
def computacion_detail(request,id):
    try:
        com = Computacion.objects.get(id = id)
    except:
        return Response(status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'GET':
        ser = ComputacionSerializer(com)
        return Response(ser.data)

    if request.method == 'PUT':
        ser = ComputacionSerializer(com , data=request.data)
        if ser.is_valid():
            ser.save()
            return Response(ser.data, status=status.HTTP_201_CREATED)
        else:
            return Response(ser.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'DELETE':
        com.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

