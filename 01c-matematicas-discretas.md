---
layout: default
title: Matemáticas Discretas
grand_parent: Proyectos
parent: Primer Semestre
nav_order: 3
permalink: /proyectos/semestre-1/matematicas-discretas/
---

# Matemáticas Discretas

<div class="portfolio-card portfolio-card--accent" markdown="1">

<span class="portfolio-badge">Repositorio Principal · GPL-3.0</span>

## Lógica y Matemáticas Discretas

* **Repositorio:** [https://github.com/Hdz1243/Logica](https://github.com/Hdz1243/Logica)
* **Proyecto Final (MDP):** [https://github.com/Hdz1243/Logica/tree/main/Proyecto](https://github.com/Hdz1243/Logica/tree/main/Proyecto)
* **Descripción:** *Ejercicios y proyecto final de la clase de Lógica y Matemáticas Discretas*
* **Licencia:** GNU General Public License v3.0 (GPL-3.0)

</div>

## Proyecto Final: Rutas Óptimas en el Metro CDMX con MDP (`MDP Ideal.py` y `MDP Realista.py`)

<div class="portfolio-card portfolio-card--accent" markdown="1">

<span class="portfolio-badge">Procesos de Decisión de Markov · Iteración de Valor · NetworkX · Pandas</span>

### Descripción del proyecto

El proyecto final en [`Logica/Proyecto`](https://github.com/Hdz1243/Logica/tree/main/Proyecto) modela la red del Metro de la Ciudad de México como un **Proceso de Decisión de Markov (MDP)** resuelto mediante **iteración de valor (Value Iteration)** para calcular la política óptima de navegación desde cualquier estación de origen hasta un destino dado, utilizando datos reales de longitud de interestaciones ([`metro.csv`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/metro.csv)) y afluencia por estación ([`afluencia.csv`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/afluencia.csv)).

#### Comparación de modelos

1. **Caso Ideal ([`MDP Ideal.py`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/MDP%20Ideal.py)):** Asigna a cada conexión una recompensa negativa normalizada por distancia (`-distancia / 2206`) con transición determinista (`1`), valor objetivo `V[destino] = 100`, factor de descuento `gamma = 0.99` y tolerancia `epsilon = 0.00001`. Calcula los valores esperados `V[s]`, extrae la ruta óptima y genera la visualización del grafo con los colores oficiales de cada línea.
2. **Caso Realista ([`MDP Realista.py`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/MDP%20Realista.py)):** Incorpora la afluencia de cada estación desde [`afluencia.csv`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/afluencia.csv) para estimar el tiempo de espera (`lambda_s = afluencia * 5.3 / (312 * 6000)`, `t_espera = 2 * (1 + 1.5 * (lambda_s / 20)**2)`) y la probabilidad de transición estocástica (`transicion = 1 / t_espera`). En cada paso de Bellman pondera la probabilidad de avanzar a la siguiente estación frente a la probabilidad de permanecer esperando, evitando estaciones altamente congestionadas.

<div class="project-meta" markdown="1">

**Código:** [`MDP Ideal.py`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/MDP%20Ideal.py) · [`MDP Realista.py`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/MDP%20Realista.py) · **Datos CSV:** [`metro.csv`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/metro.csv) · [`afluencia.csv`](https://github.com/Hdz1243/Logica/blob/main/Proyecto/afluencia.csv)

</div>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>MDP Ideal.py</code></summary>

```python
#Importamos las librerías relevantes
import matplotlib.pyplot as plt
import networkx as nx
import pandas as pd

#Creamos el grafo
G = nx.Graph()
metro_cdmx = {
    "Línea 1": [
        "Pantitlán", "Zaragoza", "Gómez Farías", "Boulevard Puerto Aéreo",
        "Balbuena", "Moctezuma", "San Lázaro", "Candelaria", "Merced",
        "Pino Suárez", "Isabel la Católica", "Salto del Agua", "Balderas",
        "Cuauhtémoc", "Insurgentes", "Sevilla", "Chapultepec", "Juanacatlán",
        "Tacubaya", "Observatorio"
    ],
    "Línea 2": [
        "Cuatro Caminos", "Panteones", "Tacuba", "Cuitláhuac", "Popotla",
        "Colegio Militar", "Normal", "San Cosme", "Revolución", "Hidalgo",
        "Bellas Artes", "Allende", "Zócalo", "Pino Suárez",
        "San Antonio Abad", "Chabacano", "Viaducto", "Xola", "Villa de Cortés",
        "Nativitas", "Portales", "Ermita", "General Anaya", "Tasqueña"
    ],
    "Línea 3": [
        "Indios Verdes", "Deportivo 18 de Marzo", "Potrero", "La Raza",
        "Tlatelolco", "Guerrero", "Hidalgo", "Juárez", "Balderas",
        "Niños Héroes", "Hospital General", "Centro Médico",
        "Etiopía/Plaza de la Transparencia", "Eugenia", "División del Norte",
        "Zapata", "Coyoacán", "Viveros/Derechos Humanos",
        "Miguel Ángel de Quevedo", "Copilco", "Universidad"
    ],
    "Línea 4": [
        "Martín Carrera", "Talismán", "Bondojito", "Consulado",
        "Canal del Norte", "Morelos", "Candelaria", "Fray Servando",
        "Jamaica", "Santa Anita"
    ],
    "Línea 5": [
        "Pantitlán", "Hangares", "Terminal Aérea", "Oceanía", "Aragón",
        "Eduardo Molina", "Consulado", "Valle Gómez", "Misterios", "La Raza",
        "Autobuses del Norte", "Instituto del Petróleo", "Politécnico"
    ],
    "Línea 6": [
        "El Rosario", "Tezozómoc", "Azcapotzalco",
        "Ferrería", "Norte 45", "Vallejo",
        "Instituto del Petróleo", "Lindavista", "Deportivo 18 de Marzo",
        "La Villa – Basílica", "Martín Carrera"
    ],
    "Línea 7": [
        "El Rosario", "Aquíles Serdán", "Camarones", "Refinería", "Tacuba",
        "San Joaquín", "Polanco", "Auditorio", "Constituyentes", "Tacubaya",
        "San Pedro de los Pinos", "San Antonio", "Mixcoac",
        "Barranca del Muerto"
    ],
    "Línea 8": [
        "Garibaldi", "Bellas Artes", "San Juan de Letrán",
        "Salto del Agua", "Doctores", "Obrera", "Chabacano", "La Viga",
        "Santa Anita", "Coyuya", "Iztacalco", "Apatlaco", "Aculco",
        "Escuadrón 201", "Atlalilco", "Iztapalapa", "Cerro de la Estrella",
        "UAM I", "Constitución de 1917"
    ],
    "Línea 9": [
        "Tacubaya", "Patriotismo", "Chilpancingo", "Centro Médico",
        "Lázaro Cardenas", "Chabacano", "Jamaica", "Mixiuhca", "Velódromo",
        "Ciudad Deportiva", "Puebla", "Pantitlán"
    ],
    "Línea A": [
        "Pantitlán", "Agrícola Oriental", "Canal de San Juan", "Tepalcates",
        "Guelatao", "Peñón Viejo", "Acatitla", "Santa Marta", "Los Reyes",
        "La Paz"
    ],
    "Línea B": [
        "Buenavista", "Guerrero", "Garibaldi", "Lagunilla", "Tepito",
        "Morelos", "San Lázaro", "Ricardo Flores Magón", "Romero Rubio",
        "Oceanía", "Deportivo Oceanía", "Bosques de Aragón", "Villa de Aragón",
        "Nezahualcóyotl", "Impulsora", "Río de los Remedios", "Múzquiz",
        "Ecatepec", "Olímpica", "Plaza Aragón", "Ciudad Azteca"
    ],
    "Línea 12": [
        "Mixcoac", "Insurgentes Sur", "Hospital 20 de Noviembre", "Zapata",
        "Parque de los Venados", "Eje Central", "Ermita", "Mexicaltzingo",
        "Atlalilco", "Culhuacán", "San Andrés Tomatlán", "Lomas Estrella",
        "Calle 11", "Periférico Oriente", "Tezonco", "Olivos", "Nopalera",
        "Zapotitlán", "Tlaltenco", "Tláhuac"
    ]
}

for linea, estaciones in metro_cdmx.items():
    nx.add_path(G, estaciones, linea=linea)

#Añadimos las distancias entre estaciones con ayuda del archivo
df_distancias = pd.read_csv('metro.csv')
#Iteramos fila por fila, utilizando a index para ello
#Row sirve para extraer datos puntuales
for index,row in df_distancias.iterrows():
  #Extraemos los datos relevantes del excel
  origen = row['Origen']
  destino = row['Destino']
  distancia = row['Longitud de interestación']
  if G.has_edge(origen, destino):
    G[origen][destino]['distancia'] = distancia
    #Normalizamos la recompensa
    G[origen][destino]['recompensa'] = -distancia/2206
    G[origen][destino]['transicion'] = 1

gamma = 0.99
epsilon = 0.00001
def mdp(G, destino):
  #Al inicio todo vale 0
  V = {estacion: 0 for estacion in G.nodes()}
  V[destino] = 100
  while True:
    delta = 0
    for estacion in G.nodes():
      if estacion == destino:
        continue
      valor = V[estacion]
      valores_esperados = []
      for vecino in G.neighbors(estacion):
        recompensa = G[estacion][vecino]['recompensa']
        valor_accion = recompensa + gamma * V[vecino]
        valores_esperados.append(valor_accion)
      if valores_esperados:
        V[estacion] = max(valores_esperados)
      delta = max(delta, abs(valor - V[estacion]))
    if delta < epsilon:
      break
  politica = {}
  for estacion in G.nodes():
    if estacion == destino:
      politica[estacion] = 'Destino'
      continue
    mejor_accion = None
    mejor_valor = float('-inf')
    for vecino in G.neighbors(estacion):
      recompensa = G[estacion][vecino]['recompensa']
      valor = recompensa + gamma * V[vecino]
      if valor > mejor_valor:
        mejor_valor = valor
        mejor_accion = vecino
    politica[estacion] = mejor_accion
  return V, politica

#Le pedimos al usuario la ruta a calcular
inicio = input("Ingrese la estación de inicio: \n")
destino = input("Ingrese la estación de destino: \n")

#Guardamos los valores y la politica del MDP
V, politica = mdp(G, destino)

ruta = [inicio]
actual = inicio
#Iteramos la politica hasta llegar al destino
while(actual != destino):
  actual = politica[actual]
  ruta.append(actual)

#Mostramos la ruta
print(ruta)

# Mostramos el mapa generado por el MDP
plt.figure(figsize=(24, 18))
pos = nx.kamada_kawai_layout(G)

# 1. Definimos los colores de cada línea del metro
colores_metro = {
    "Línea 1": "#F04E98",  # Rosa
    "Línea 2": "#005EB8",  # Azul
    "Línea 3": "#AF9800",  # Verde olivo
    "Línea 4": "#6BBBAE",  # Cian
    "Línea 5": "#FFD100",  # Amarillo
    "Línea 6": "#DA291C",  # Rojo
    "Línea 7": "#E87722",  # Naranja
    "Línea 8": "#009A44",  # Verde
    "Línea 9": "#512F2E",  # Café
    "Línea A": "#981D97",  # Morado
    "Línea B": "#B1B3B3",  # Gris/Verde
    "Línea 12": "#C99700"  # Dorado
}

# 2. Generamos la lista de colores extrayendo el dato "linea" de las aristas del grafo
colores_aristas = [
    colores_metro.get(G[u][v].get("linea"), "gray") for u, v in G.edges()
]

# 3. Dibujamos el grafo aplicando los colores a edge_color y haciendo las líneas más gruesas
nx.draw(
    G,
    pos,
    node_size=50,
    node_color='lightblue',
    edge_color=colores_aristas,
    width=2.0  # <--- Agregamos grosor para que los colores se distingan bien
)

# 4. Dibujamos las etiquetas con los valores esperados del MDP
labels = {node: f"{node}\n{V[node]:.1f}" for node in G.nodes()}
nx.draw_networkx_labels(
    G,
    pos,
    labels=labels,
    font_size=7,
    font_color='black'
)

plt.title("Valores Esperados del MDP", fontsize=20)
plt.axis('off')
plt.savefig('mdp_plot.png', dpi=300, bbox_inches='tight')
plt.show()
```

</details>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>MDP Realista.py</code></summary>

```python
#Importamos las librerías relevantes
import matplotlib.pyplot as plt
import networkx as nx
import pandas as pd

#Creamos el grafo
G = nx.Graph()
metro_cdmx = {
    "Línea 1": [
        "Pantitlán", "Zaragoza", "Gómez Farías", "Boulevard Puerto Aéreo",
        "Balbuena", "Moctezuma", "San Lázaro", "Candelaria", "Merced",
        "Pino Suárez", "Isabel la Católica", "Salto del Agua", "Balderas",
        "Cuauhtémoc", "Insurgentes", "Sevilla", "Chapultepec", "Juanacatlán",
        "Tacubaya", "Observatorio"
    ],
    "Línea 2": [
        "Cuatro Caminos", "Panteones", "Tacuba", "Cuitláhuac", "Popotla",
        "Colegio Militar", "Normal", "San Cosme", "Revolución", "Hidalgo",
        "Bellas Artes", "Allende", "Zócalo", "Pino Suárez",
        "San Antonio Abad", "Chabacano", "Viaducto", "Xola", "Villa de Cortés",
        "Nativitas", "Portales", "Ermita", "General Anaya", "Tasqueña"
    ],
    "Línea 3": [
        "Indios Verdes", "Deportivo 18 de Marzo", "Potrero", "La Raza",
        "Tlatelolco", "Guerrero", "Hidalgo", "Juárez", "Balderas",
        "Niños Héroes", "Hospital General", "Centro Médico",
        "Etiopía/Plaza de la Transparencia", "Eugenia", "División del Norte",
        "Zapata", "Coyoacán", "Viveros/Derechos Humanos",
        "Miguel Ángel de Quevedo", "Copilco", "Universidad"
    ],
    "Línea 4": [
        "Martín Carrera", "Talismán", "Bondojito", "Consulado",
        "Canal del Norte", "Morelos", "Candelaria", "Fray Servando",
        "Jamaica", "Santa Anita"
    ],
    "Línea 5": [
        "Pantitlán", "Hangares", "Terminal Aérea", "Oceanía", "Aragón",
        "Eduardo Molina", "Consulado", "Valle Gómez", "Misterios", "La Raza",
        "Autobuses del Norte", "Instituto del Petróleo", "Politécnico"
    ],
    "Línea 6": [
        "El Rosario", "Tezozómoc", "Azcapotzalco",
        "Ferrería", "Norte 45", "Vallejo",
        "Instituto del Petróleo", "Lindavista", "Deportivo 18 de Marzo",
        "La Villa – Basílica", "Martín Carrera"
    ],
    "Línea 7": [
        "El Rosario", "Aquíles Serdán", "Camarones", "Refinería", "Tacuba",
        "San Joaquín", "Polanco", "Auditorio", "Constituyentes", "Tacubaya",
        "San Pedro de los Pinos", "San Antonio", "Mixcoac",
        "Barranca del Muerto"
    ],
    "Línea 8": [
        "Garibaldi", "Bellas Artes", "San Juan de Letrán",
        "Salto del Agua", "Doctores", "Obrera", "Chabacano", "La Viga",
        "Santa Anita", "Coyuya", "Iztacalco", "Apatlaco", "Aculco",
        "Escuadrón 201", "Atlalilco", "Iztapalapa", "Cerro de la Estrella",
        "UAM I", "Constitución de 1917"
    ],
    "Línea 9": [
        "Tacubaya", "Patriotismo", "Chilpancingo", "Centro Médico",
        "Lázaro Cardenas", "Chabacano", "Jamaica", "Mixiuhca", "Velódromo",
        "Ciudad Deportiva", "Puebla", "Pantitlán"
    ],
    "Línea A": [
        "Pantitlán", "Agrícola Oriental", "Canal de San Juan", "Tepalcates",
        "Guelatao", "Peñón Viejo", "Acatitla", "Santa Marta", "Los Reyes",
        "La Paz"
    ],
    "Línea B": [
        "Buenavista", "Guerrero", "Garibaldi", "Lagunilla", "Tepito",
        "Morelos", "San Lázaro", "Ricardo Flores Magón", "Romero Rubio",
        "Oceanía", "Deportivo Oceanía", "Bosques de Aragón", "Villa de Aragón",
        "Nezahualcóyotl", "Impulsora", "Río de los Remedios", "Múzquiz",
        "Ecatepec", "Olímpica", "Plaza Aragón", "Ciudad Azteca"
    ],
    "Línea 12": [
        "Mixcoac", "Insurgentes Sur", "Hospital 20 de Noviembre", "Zapata",
        "Parque de los Venados", "Eje Central", "Ermita", "Mexicaltzingo",
        "Atlalilco", "Culhuacán", "San Andrés Tomatlán", "Lomas Estrella",
        "Calle 11", "Periférico Oriente", "Tezonco", "Olivos", "Nopalera",
        "Zapotitlán", "Tlaltenco", "Tláhuac"
    ]
}

for linea, estaciones in metro_cdmx.items():
    nx.add_path(G, estaciones, linea=linea)

#Añadimos las distancias entre estaciones con ayuda del archivo
df_distancias = pd.read_csv('metro.csv')
#Iteramos fila por fila, utilizando a index para ello
#Row sirve para extraer datos puntuales
for index,row in df_distancias.iterrows():
  #Extraemos los datos relevantes del excel
  origen = row['Origen']
  destino = row['Destino']
  distancia = row['Longitud de interestación']
  if G.has_edge(origen, destino):
    G[origen][destino]['distancia'] = distancia
    #Normalizamos la recompensa
    G[origen][destino]['recompensa'] = -distancia/2206

#Leemos el archivo con los datos de afluencia
df_afluencia = pd.read_csv('afluencia.csv')
for index,row in df_afluencia.iterrows():
  #Extraemos la afluencia de cada estacion
  estacion = row['Estación']
  afluencia = row['Afluencia']
  if estacion in G:
    #Aplicamos las formulas para realizar una estimacion de la probabilidad de transicion
    lambda_s = afluencia*5.3/(312*6000)
    t_espera = 2*(1+1.5*(lambda_s/20)**2)
    transicion = 1/t_espera
    G.nodes[estacion]['transicion'] = transicion


gamma = 0.99
epsilon = 0.00001
def mdp(G, destino):
  #Al inicio todo vale 0
  V = {estacion: 0 for estacion in G.nodes()}
  V[destino] = 100
  while True:
    delta = 0
    for estacion in G.nodes():
      if estacion == destino:
        continue
      valor_actual = V[estacion]
      valores_esperados = []
      for vecino in G.neighbors(estacion):
        recompensa = G[estacion][vecino]['recompensa']
        probabilidad = G.nodes[estacion]['transicion']
        valor_exito = recompensa + gamma * V[vecino]
        valor_fracaso = 0 + gamma * valor_actual
        valor_accion = (probabilidad * valor_exito) + ((1 - probabilidad) * valor_fracaso)
        valores_esperados.append(valor_accion)
      if valores_esperados:
        V[estacion] = max(valores_esperados)
      delta = max(delta, abs(valor_actual - V[estacion]))
    if delta < epsilon:
      break
  politica = {}
  for estacion in G.nodes():
    if estacion == destino:
      politica[estacion] = 'Destino'
      continue
    mejor_accion = None
    mejor_valor = float('-inf')
    for vecino in G.neighbors(estacion):
      recompensa = G[estacion][vecino]['recompensa']
      probabilidad = G.nodes[estacion]['transicion']
      valor_exito = recompensa + gamma * V[vecino]
      valor_fracaso = 0 + gamma * V[estacion]
      valor = (probabilidad * valor_exito) + ((1 - probabilidad) * valor_fracaso)
      if valor > mejor_valor:
        mejor_valor = valor
        mejor_accion = vecino
    politica[estacion] = mejor_accion
  return V, politica

#Le pedimos al usuario la ruta a calcular
inicio = input("Ingrese la estación de inicio: \n")
destino = input("Ingrese la estación de destino: \n")

#Guardamos los valores y la politica del MDP
V, politica = mdp(G, destino)

ruta = [inicio]
actual = inicio
#Iteramos la politica hasta llegar al destino
while(actual != destino):
  actual = politica[actual]
  ruta.append(actual)

#Mostramos la ruta
print(ruta)

# Mostramos el mapa generado por el MDP
plt.figure(figsize=(24, 18))
pos = nx.kamada_kawai_layout(G)

# 1. Definimos los colores de cada línea del metro
colores_metro = {
    "Línea 1": "#F04E98",  # Rosa
    "Línea 2": "#005EB8",  # Azul
    "Línea 3": "#AF9800",  # Verde olivo
    "Línea 4": "#6BBBAE",  # Cian
    "Línea 5": "#FFD100",  # Amarillo
    "Línea 6": "#DA291C",  # Rojo
    "Línea 7": "#E87722",  # Naranja
    "Línea 8": "#009A44",  # Verde
    "Línea 9": "#512F2E",  # Café
    "Línea A": "#981D97",  # Morado
    "Línea B": "#B1B3B3",  # Gris/Verde
    "Línea 12": "#C99700"  # Dorado
}

# 2. Generamos la lista de colores extrayendo el dato "linea" de las aristas del grafo
colores_aristas = [
    colores_metro.get(G[u][v].get("linea"), "gray") for u, v in G.edges()
]

# 3. Dibujamos el grafo aplicando los colores a edge_color y haciendo las líneas más gruesas
nx.draw(
    G,
    pos,
    node_size=50,
    node_color='lightblue',
    edge_color=colores_aristas,
    width=2.0  # <--- Agregamos grosor para que los colores se distingan bien
)

# 4. Dibujamos las etiquetas con los valores esperados del MDP
labels = {node: f"{node}\n{V[node]:.1f}" for node in G.nodes()}
nx.draw_networkx_labels(
    G,
    pos,
    labels=labels,
    font_size=7,
    font_color='black'
)

plt.title("Valores Esperados del MDP", fontsize=20)
plt.axis('off')
plt.savefig('mdp_plot.png', dpi=300, bbox_inches='tight')
plt.show()
```

</details>

</div>

## Ejercicios de Clase

### 1. Búsqueda de rutas en el Metro CDMX con BFS (`BFS Estaciones CDMX.py`)

<div class="portfolio-card" markdown="1">

<span class="portfolio-badge">Teoría de Grafos · BFS · NetworkX</span>

### Descripción del programa

El archivo [`BFS Estaciones CDMX.py`](https://github.com/Hdz1243/Logica/blob/main/BFS%20Estaciones%20CDMX.py) modela la red completa de las **12 líneas del Metro de la Ciudad de México** (Líneas 1 a 9, A, B y 12) como un grafo no dirigido mediante `nx.Graph()` y calcula la ruta con menor número de tramos entre dos estaciones usando **búsqueda en anchura (BFS)**.

#### Cómo funciona

1. **Construcción del grafo:** Cada línea del diccionario `metro_cdmx` se incorpora al grafo `G` usando `nx.add_path(G, estaciones, linea=linea)`, conectando automáticamente las estaciones de correspondencia compartidas entre líneas.
2. **Entrada de estaciones:** Solicita al usuario por consola la estación de partida (`inicio`) y la estación objetivo (`destino`).
3. **Recorrido BFS:** Mantiene una lista `lista_bfs` como cola de exploración y un diccionario `recorrido = {inicio: None}` que registra el predecesor de cada estación visitada al inspeccionar sus adyacencias (`nx.edges(G, estacion)`).
4. **Reconstrucción de la ruta:** Retrocede desde `destino` hasta `inicio` a través de `recorrido` e imprime el camino en orden directo (`ruta[::-1]`).

<div class="project-meta" markdown="1">

**Archivo fuente:** [`BFS Estaciones CDMX.py`](https://github.com/Hdz1243/Logica/blob/main/BFS%20Estaciones%20CDMX.py) · **Repositorio:** [Hdz1243/Logica](https://github.com/Hdz1243/Logica)

</div>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>BFS Estaciones CDMX.py</code></summary>

```python
import matplotlib.pyplot as plt
import networkx as nx

G = nx.Graph()
metro_cdmx = {
    "Línea 1": [
        "Pantitlán", "Zaragoza", "Gómez Farías", "Boulevard Puerto Aéreo",
        "Balbuena", "Moctezuma", "San Lázaro", "Candelaria", "Merced",
        "Pino Suárez", "Isabel la Católica", "Salto del Agua", "Balderas",
        "Cuauhtémoc", "Insurgentes", "Sevilla", "Chapultepec", "Juanacatlán",
        "Tacubaya", "Observatorio"
    ],
    "Línea 2": [
        "Cuatro Caminos", "Panteones", "Tacuba", "Cuitláhuac", "Popotla",
        "Colegio Militar", "Normal", "San Cosme", "Revolución", "Hidalgo",
        "Bellas Artes", "Allende", "Zócalo/Tenochtitlan", "Pino Suárez",
        "San Antonio Abad", "Chabacano", "Viaducto", "Xola", "Villa de Cortés",
        "Nativitas", "Portales", "Ermita", "General Anaya", "Tasqueña"
    ],
    "Línea 3": [
        "Indios Verdes", "Deportivo 18 de Marzo", "Potrero", "La Raza",
        "Tlatelolco", "Guerrero", "Hidalgo", "Juárez", "Balderas",
        "Niños Héroes", "Hospital General", "Centro Médico",
        "Etiopía/Plaza de la Transparencia", "Eugenia", "División del Norte",
        "Zapata", "Coyoacán", "Viveros/Derechos Humanos",
        "Miguel Ángel de Quevedo", "Copilco", "Universidad"
    ],
    "Línea 4": [
        "Martín Carrera", "Talismán", "Bondojito", "Consulado",
        "Canal del Norte", "Morelos", "Candelaria", "Fray Servando",
        "Jamaica", "Santa Anita"
    ],
    "Línea 5": [
        "Pantitlán", "Hangares", "Terminal Aérea", "Oceanía", "Aragón",
        "Eduardo Molina", "Consulado", "Valle Gómez", "Misterios", "La Raza",
        "Autobuses del Norte", "Instituto del Petróleo", "Politécnico"
    ],
    "Línea 6": [
        "El Rosario", "Tezozómoc", "UAM-Azcapotzalco",
        "Ferrería/Arena Ciudad de México", "Norte 45", "Vallejo",
        "Instituto del Petróleo", "Lindavista", "Deportivo 18 de Marzo",
        "La Villa-Basílica", "Martín Carrera"
    ],
    "Línea 7": [
        "El Rosario", "Aquiles Serdán", "Camarones", "Refinería", "Tacuba",
        "San Joaquín", "Polanco", "Auditorio", "Constituyentes", "Tacubaya",
        "San Pedro de los Pinos", "San Antonio", "Mixcoac",
        "Barranca del Muerto"
    ],
    "Línea 8": [
        "Garibaldi/Lagunilla", "Bellas Artes", "San Juan de Letrán",
        "Salto del Agua", "Doctores", "Obrera", "Chabacano", "La Viga",
        "Santa Anita", "Coyuya", "Iztacalco", "Apatlaco", "Aculco",
        "Escuadrón 201", "Atlalilco", "Iztapalapa", "Cerro de la Estrella",
        "UAM-I", "Constitución de 1917"
    ],
    "Línea 9": [
        "Tacubaya", "Patriotismo", "Chilpancingo", "Centro Médico",
        "Lázaro Cárdenas", "Chabacano", "Jamaica", "Mixiuhca", "Velódromo",
        "Ciudad Deportiva", "Puebla", "Pantitlán"
    ],
    "Línea A": [
        "Pantitlán", "Agrícola Oriental", "Canal de San Juan", "Tepalcates",
        "Guelatao", "Peñón Viejo", "Acatitla", "Santa Marta", "Los Reyes",
        "La Paz"
    ],
    "Línea B": [
        "Buenavista", "Guerrero", "Garibaldi/Lagunilla", "Lagunilla", "Tepito",
        "Morelos", "San Lázaro", "Ricardo Flores Magón", "Romero Rubio",
        "Oceanía", "Deportivo Oceanía", "Bosque de Aragón", "Villa de Aragón",
        "Nezahualcóyotl", "Impulsora", "Río de los Remedios", "Múzquiz",
        "Ecatepec", "Olímpica", "Plaza Aragón", "Ciudad Azteca"
    ],
    "Línea 12": [
        "Mixcoac", "Insurgentes Sur", "Hospital 20 de Noviembre", "Zapata",
        "Parque de los Venados", "Eje Central", "Ermita", "Mexicaltzingo",
        "Atlalilco", "Culhuacán", "San Andrés Tomatlán", "Lomas Estrella",
        "Calle 11", "Periférico Oriente", "Tezonco", "Olivos", "Nopalera",
        "Zapotitlán", "Tlaltenco", "Tláhuac"
    ]
}

for linea, estaciones in metro_cdmx.items():
    nx.add_path(G, estaciones, linea=linea)

inicio = input('Inserta el nombre de la estacion desde la cual vas a partir \n')
destino = input('Inserta el nombre de la estacion a la cual quieres llegar \n')

lista_bfs = [inicio]
recorrido = {inicio: None}
ruta = []

for estacion in lista_bfs:
  adyacencias = [s[1] for s in list(nx.edges(G, estacion))]
  for adyacencia in adyacencias:
    if adyacencia not in recorrido:
      lista_bfs.append(adyacencia)
      recorrido[adyacencia] = estacion

actual = destino
while(actual != inicio):
  ruta.append(actual)
  actual = recorrido[actual]
ruta.append(inicio)
print(ruta[::-1])
```

</details>

</div>

### 2. Visualización de la red del Metro CDMX (`Estaciones CDMX.py`)

<div class="portfolio-card" markdown="1">

<span class="portfolio-badge">Grafos · Visualización · Matplotlib</span>

### Descripción del programa

El archivo [`Estaciones CDMX.py`](https://github.com/Hdz1243/Logica/blob/main/Estaciones%20CDMX.py) construye el mismo grafo de las 12 líneas del Metro de la Ciudad de México y genera una representación gráfica de toda la red conservando los colores oficiales de cada línea.

#### Cómo funciona

1. **Grafo con atributo de línea:** Al invocar `nx.add_path(G, estaciones, linea=linea)`, cada arista guarda a qué línea pertenece.
2. **Distribución espacial:** Configura un lienzo amplio (`figsize=(24, 20)`) y calcula las coordenadas de los nodos mediante el algoritmo de resortes `nx.kamada_kawai_layout(G)`, adecuado para redes de transporte.
3. **Estilizado y etiquetado:** Asigna a cada arista el color hexadecimal oficial correspondiente desde el diccionario `colores_metro` y renderiza el grafo con `nx.draw(..., with_labels=True)`, agregando un fondo blanco semitransparente (`bbox`) detrás de cada etiqueta para mejorar la legibilidad.

<div class="project-meta" markdown="1">

**Archivo fuente:** [`Estaciones CDMX.py`](https://github.com/Hdz1243/Logica/blob/main/Estaciones%20CDMX.py) · **Repositorio:** [Hdz1243/Logica](https://github.com/Hdz1243/Logica)

</div>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>Estaciones CDMX.py</code></summary>

```python
import matplotlib.pyplot as plt
import networkx as nx

G = nx.Graph()
metro_cdmx = {
    "Línea 1": [
        "Pantitlán", "Zaragoza", "Gómez Farías", "Boulevard Puerto Aéreo",
        "Balbuena", "Moctezuma", "San Lázaro", "Candelaria", "Merced",
        "Pino Suárez", "Isabel la Católica", "Salto del Agua", "Balderas",
        "Cuauhtémoc", "Insurgentes", "Sevilla", "Chapultepec", "Juanacatlán",
        "Tacubaya", "Observatorio"
    ],
    "Línea 2": [
        "Cuatro Caminos", "Panteones", "Tacuba", "Cuitláhuac", "Popotla",
        "Colegio Militar", "Normal", "San Cosme", "Revolución", "Hidalgo",
        "Bellas Artes", "Allende", "Zócalo/Tenochtitlan", "Pino Suárez",
        "San Antonio Abad", "Chabacano", "Viaducto", "Xola", "Villa de Cortés",
        "Nativitas", "Portales", "Ermita", "General Anaya", "Tasqueña"
    ],
    "Línea 3": [
        "Indios Verdes", "Deportivo 18 de Marzo", "Potrero", "La Raza",
        "Tlatelolco", "Guerrero", "Hidalgo", "Juárez", "Balderas",
        "Niños Héroes", "Hospital General", "Centro Médico",
        "Etiopía/Plaza de la Transparencia", "Eugenia", "División del Norte",
        "Zapata", "Coyoacán", "Viveros/Derechos Humanos",
        "Miguel Ángel de Quevedo", "Copilco", "Universidad"
    ],
    "Línea 4": [
        "Martín Carrera", "Talismán", "Bondojito", "Consulado",
        "Canal del Norte", "Morelos", "Candelaria", "Fray Servando",
        "Jamaica", "Santa Anita"
    ],
    "Línea 5": [
        "Pantitlán", "Hangares", "Terminal Aérea", "Oceanía", "Aragón",
        "Eduardo Molina", "Consulado", "Valle Gómez", "Misterios", "La Raza",
        "Autobuses del Norte", "Instituto del Petróleo", "Politécnico"
    ],
    "Línea 6": [
        "El Rosario", "Tezozómoc", "UAM-Azcapotzalco",
        "Ferrería/Arena Ciudad de México", "Norte 45", "Vallejo",
        "Instituto del Petróleo", "Lindavista", "Deportivo 18 de Marzo",
        "La Villa-Basílica", "Martín Carrera"
    ],
    "Línea 7": [
        "El Rosario", "Aquiles Serdán", "Camarones", "Refinería", "Tacuba",
        "San Joaquín", "Polanco", "Auditorio", "Constituyentes", "Tacubaya",
        "San Pedro de los Pinos", "San Antonio", "Mixcoac",
        "Barranca del Muerto"
    ],
    "Línea 8": [
        "Garibaldi/Lagunilla", "Bellas Artes", "San Juan de Letrán",
        "Salto del Agua", "Doctores", "Obrera", "Chabacano", "La Viga",
        "Santa Anita", "Coyuya", "Iztacalco", "Apatlaco", "Aculco",
        "Escuadrón 201", "Atlalilco", "Iztapalapa", "Cerro de la Estrella",
        "UAM-I", "Constitución de 1917"
    ],
    "Línea 9": [
        "Tacubaya", "Patriotismo", "Chilpancingo", "Centro Médico",
        "Lázaro Cárdenas", "Chabacano", "Jamaica", "Mixiuhca", "Velódromo",
        "Ciudad Deportiva", "Puebla", "Pantitlán"
    ],
    "Línea A": [
        "Pantitlán", "Agrícola Oriental", "Canal de San Juan", "Tepalcates",
        "Guelatao", "Peñón Viejo", "Acatitla", "Santa Marta", "Los Reyes",
        "La Paz"
    ],
    "Línea B": [
        "Buenavista", "Guerrero", "Garibaldi/Lagunilla", "Lagunilla", "Tepito",
        "Morelos", "San Lázaro", "Ricardo Flores Magón", "Romero Rubio",
        "Oceanía", "Deportivo Oceanía", "Bosque de Aragón", "Villa de Aragón",
        "Nezahualcóyotl", "Impulsora", "Río de los Remedios", "Múzquiz",
        "Ecatepec", "Olímpica", "Plaza Aragón", "Ciudad Azteca"
    ],
    "Línea 12": [
        "Mixcoac", "Insurgentes Sur", "Hospital 20 de Noviembre", "Zapata",
        "Parque de los Venados", "Eje Central", "Ermita", "Mexicaltzingo",
        "Atlalilco", "Culhuacán", "San Andrés Tomatlán", "Lomas Estrella",
        "Calle 11", "Periférico Oriente", "Tezonco", "Olivos", "Nopalera",
        "Zapotitlán", "Tlaltenco", "Tláhuac"
    ]
}

for linea, estaciones in metro_cdmx.items():
    nx.add_path(G, estaciones, linea=linea)

# 1. Configurar un lienzo grande para que no se encimen los nombres
plt.figure(figsize=(24, 20))

# 2. Usar el algoritmo Kamada-Kawai (distribuye mejor redes de transporte)
pos = nx.kamada_kawai_layout(G)

# 3. Colores oficiales de cada línea del Metro CDMX
colores_metro = {
    "Línea 1": "#F04E98",  # Rosa
    "Línea 2": "#005EB8",  # Azul
    "Línea 3": "#AF9800",  # Verde olivo
    "Línea 4": "#6BBBAE",  # Cian
    "Línea 5": "#FFD100",  # Amarillo
    "Línea 6": "#DA291C",  # Rojo
    "Línea 7": "#E87722",  # Naranja
    "Línea 8": "#009A44",  # Verde
    "Línea 9": "#512F2E",  # Café
    "Línea A": "#981D97",  # Morado
    "Línea B": "#B1B3B3",  # Gris/Verde
    "Línea 12": "#C99700"  # Dorado
}

# Obtener el color de cada conexión (si creaste el grafo con la Opción A)
colores_aristas = [
    colores_metro.get(G[u][v].get("linea"), "gray") for u, v in G.edges()
]

# 4. Dibujar el grafo con with_labels=True
nx.draw(
    G,
    pos,
    with_labels=True,        # <--- Activa los nombres de las estaciones
    node_size=120,           # Nodos más pequeños para dejar espacio al texto
    node_color="#1f78b4",
    edge_color=colores_aristas,
    width=2.5,
    font_size=7,             # Letra pequeña para evitar que se amontonen
    font_weight="bold",
    bbox=dict(facecolor="white", edgecolor="none", alpha=0.7, pad=0.5) # Fondo blanco tras el texto
)

plt.title("Red del Metro CDMX", fontsize=20)
plt.show()
```

</details>

</div>

### 3. Ejercicios de Recursión y Combinatoria (`Ejercicios Recursiones.py`)

<div class="portfolio-card" markdown="1">

<span class="portfolio-badge">Recursión · DFS · Combinatoria</span>

### Descripción del programa

El archivo [`Ejercicios Recursiones.py`](https://github.com/Hdz1243/Logica/blob/main/Ejercicios%20Recursiones.py) implementa tres funciones recursivas clásicas de matemáticas discretas utilizando búsqueda en profundidad (DFS / *backtracking*) y definición inductiva:

1. **`dfs_permutaciones(lista)` (apoyada en `dfs_p`):** Genera todas las permutaciones posibles de una lista dada. En cada llamada recursiva elige un elemento de `restantes`, lo agrega a `actual` y continúa con el resto de los elementos hasta que `len(restantes) == 0`.
2. **`dfs_combinaciones(lista, r)` (apoyada en `dfs_c`):** Genera todas las combinaciones de `r` elementos de una lista sin repetir subconjuntos, avanzando el índice `inicio` a `i + 1` en cada paso recursivo hasta alcanzar `len(actual) == r`.
3. **`factorial(n)`:** Calcula el factorial de un entero no negativo `n` con caso base `n == 0` (retorna `1`) y paso recursivo `n * factorial(n - 1)`.

<div class="project-meta" markdown="1">

**Archivo fuente:** [`Ejercicios Recursiones.py`](https://github.com/Hdz1243/Logica/blob/main/Ejercicios%20Recursiones.py) · **Repositorio:** [Hdz1243/Logica](https://github.com/Hdz1243/Logica)

</div>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>Ejercicios Recursiones.py</code></summary>

```python
#Funcion para encontrar todas las permutaciones de una lista dada
def dfs_permutaciones(lista):
  resultado = []
  return dfs_p([], lista, resultado)

def dfs_p(actual, restantes, resultado):
  if len(restantes) == 0:
    resultado.append(actual)
    return resultado
  for i in range(len(restantes)):
    siguiente = restantes[i]
    nuevo_resto = restantes[:i] + restantes[i+1:]
    dfs_p(actual + [siguiente], nuevo_resto, resultado)
  return resultado

dfs_permutaciones([1,2,3])

#Funcion para encontrar todas las combinaciones de r elementos de una lista dada
def dfs_combinaciones(lista, r):
  resultado = []
  return dfs_c([], 0, lista, r, resultado)

def dfs_c(actual, inicio, lista, r, resultado):
  if len(actual) == r:
    resultado.append(actual)
    return resultado
  for i in range(inicio, len(lista)):
    dfs_c(actual+[lista[i]], i+1, lista, r, resultado)
  return resultado

dfs_combinaciones([1,2,3,4], 2)

#Funcion para calcular el factorial de un entero no negativo n
def factorial(n):
  if n == 0:
    return 1
  else:
    return n*factorial(n-1)

factorial(6)
```

</details>

</div>
