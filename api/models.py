from django.db import models

class Niño(models.Model):
    nombre = models.CharField(max_length=100)
    edad = models.IntegerField()
    fecha_registro = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.nombre

class Actividad(models.Model):
    niño = models.ForeignKey(Niño, related_name="actividades", on_delete=models.CASCADE)
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField()
    fecha = models.DateField()

    def __str__(self):
        return f"{self.nombre} - {self.niño.nombre}"
