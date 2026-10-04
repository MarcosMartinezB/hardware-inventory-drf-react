from rest_framework import serializers
from computacion.models import Computacion

class ComputacionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Computacion
        fields = "__all__"