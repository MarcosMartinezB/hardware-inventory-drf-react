from django.db import models

class Computacion(models.Model):
    id=models.AutoField(primary_key=True)
    codigo=models.TextField(max_length=30)
    repuesto=models.TextField(max_length=50)
    marca = models.TextField(max_length=50)
    fabricante = models.TextField(max_length=50)
    precio = models.IntegerField()
    compatibilidad = models.TextField(max_length=50)
    stock = models.IntegerField()
    tipo_componente= models.TextField(max_length=50)

    def __str__(self):
        return str(self.id) + " - " + str(self.codigo)+ " - " + str(self.repuesto)+ " - " + str(self.marca)+ " - " + str(self.fabricante)+ " - " + str(self.precio) + " - " + str(self.compatibilidad)+ " - " + str(self.stock)+ " - " + str(self.tipo_componente)
