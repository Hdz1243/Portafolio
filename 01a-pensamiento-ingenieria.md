---
layout: default
title: Pensamiento de Ingeniería
grand_parent: Proyectos
parent: Primer Semestre
nav_order: 1
permalink: /proyectos/semestre-1/pensamiento-ingenieria/
---

# Pensamiento de Ingeniería

<div class="portfolio-card portfolio-card--accent" markdown="1">

<span class="portfolio-badge">Repositorio Principal · GPL-3.0</span>

## Pensamiento de Ingeniería

* **Repositorio:** [https://github.com/Hdz1243/Pensamiento](https://github.com/Hdz1243/Pensamiento)
* **Descripción:** *Ejercicios de la clase de Pensamiento de Ingeniería*
* **Licencia:** GNU General Public License v3.0 (GPL-3.0)

</div>

## Simulación de Monte Carlo para Inversiones (`monte_carlo.py`)

<div class="portfolio-card" markdown="1">

<span class="portfolio-badge">Python · NumPy · Matplotlib</span>

### Descripción del proyecto

El script [`monte_carlo.py`](https://github.com/Hdz1243/Pensamiento/blob/main/monte_carlo.py) implementa una simulación estocástica de carteras de inversión mediante **movimiento browniano geométrico**. El programa interactúa con el usuario por consola, genera múltiples escenarios aleatorios y resume la distribución de resultados finales.

#### Funcionamiento paso a paso

1. **Entradas del usuario:** Solicita cuatro parámetros: monto inicial (`amount`), retorno promedio anual en porcentaje (`avg_return`, convertido a decimal), volatilidad anual en porcentaje (`volatility`, convertida a decimal) y horizonte de inversión en años (`iterations`).
2. **Modelo estocástico:** La función `monte_carlo(amount, avg_return, volatility, iterations)` simula la evolución año por año muestreando una variable aleatoria normal estándar `z = np.random.normal(0, 1)` y actualizando el capital con la expresión del movimiento browniano geométrico:
   `amount = amount * math.exp((avg_return - volatility**2 / 2) + volatility * z)`.
3. **Simulación de 1,000 trayectorias:** Ejecuta 1,000 corridas independientes y almacena cada trayectoria completa en la lista `resultados`.
4. **Visualización y análisis estadístico:** Grafica las 1,000 trayectorias frente al eje temporal `years` con `matplotlib` (`plt.plot`) y utiliza `numpy` (`np.percentile`) sobre los montos finales para reportar tres escenarios:
   - **Percentil 10:** peor de los casos.
   - **Percentil 50:** caso esperado (mediana).
   - **Percentil 90:** mejor de los casos.

<div class="project-meta" markdown="1">

**Archivo fuente:** [`monte_carlo.py`](https://github.com/Hdz1243/Pensamiento/blob/main/monte_carlo.py) · **Repositorio:** [Hdz1243/Pensamiento](https://github.com/Hdz1243/Pensamiento) · **Licencia:** GPL-3.0

</div>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>monte_carlo.py</code></summary>

```python
#Importamos las librerias relevantes
import math
import numpy as np
import matplotlib.pyplot as plt

def monte_carlo(amount, avg_return, volatility, iterations):
  #En la lista path guardaremos el camino que toma la accion en el periodo de tiempo especificado
  path = [amount]
  for i in range(iterations):
    #Calculamos año por año el resultado y lo guardamos en path
    z = np.random.normal(0,1)
    amount = amount * math.exp((avg_return-volatility**2/2)+volatility*z)
    path.append(amount)
  return path

resultados = []

#La pedimos al usuario los valores relevantes para la simulacion
amount = int(input("Inserta la cantidad inicial de dinero: "))
avg_return = float(input("Inserta el promedio de retorno anual (en porcentaje): "))/100
volatility = float(input("Inserta la volatilidad anual (en porcentaje): "))/100
iterations = int(input("Inserta cuantos años vas a dejar invertido ese dinero: "))

#Creamos una lista de los años
years = [i for i in range(iterations+1)]

#Realizamos 1000 simulaciones diferentes y las guardamos
for i in range(1000):
  resultados.append(monte_carlo(amount, avg_return, volatility, iterations))

#Graficamos todos los resultados y los mostramos
for i in range(len(resultados)):
  plt.plot(years, resultados[i])
plt.xlabel('Years')
plt.ylabel('Amount')
plt.title('Monte Carlo Simulation')
plt.show()

#Calculamos los percentiles requeridos utilizando unicamente los resultados finales y los mostramos
resultados_np = np.array([resultados[i][-1] for i in range(len(resultados))])
r1 = np.percentile(resultados_np, 10)
r2 = np.percentile(resultados_np, 50)
r3 = np.percentile(resultados_np, 90)
print(f'En el peor de los casos (percentil 10) terminaste con ${r1:,.2f}')
print(f'En el caso esperado (percentil 50) terminaste con ${r2:,.2f}')
print(f'En el mejor de los casos (percentil 90) terminaste con ${r3:,.2f}')
```

</details>

</div>

{% comment %}
PLANTILLA PARA FUTUROS PROYECTOS DE PROGRAMACIÓN (C, PYTHON, ETC.)
Para agregar un nuevo proyecto en el futuro:
1. Elimina las etiquetas de comentario de Liquid que rodean este bloque.
2. Reemplaza el contenido con una nueva sección (## Nombre del proyecto) y una tarjeta <div class="portfolio-card" markdown="1"> siguiendo la estructura del proyecto anterior (descripción, metadatos del repositorio y bloque <details class="code-panel"> opcional).

<div class="manual-placeholder" markdown="1">

**[COMPLETAR MANUALMENTE — Futuros Proyectos de Programación]**

Espacio reservado para documentar nuevos proyectos en **C**, **Python** u otros lenguajes desarrollados a lo largo de la carrera (estructuras de datos, algoritmos, sistemas o aplicaciones de inteligencia artificial).

</div>
{% endcomment %}
