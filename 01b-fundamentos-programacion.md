---
layout: default
title: Fundamentos de Programación
grand_parent: Proyectos
parent: Primer Semestre
nav_order: 2
permalink: /proyectos/semestre-1/fundamentos-programacion/
---

# Fundamentos de Programación

<div class="portfolio-card portfolio-card--accent" markdown="1">

<span class="portfolio-badge">Proyecto Final · Lenguaje C</span>

## Fundamentos de Programación

* **Lenguaje:** C (`stdio.h`, `string.h`, `stdlib.h`, `math.h`)
* **Descripción:** *Proyecto final de la asignatura: simulador interactivo en consola para analizar pagos, intereses, IVA y anualidades en tarjetas de crédito.*
* **Repositorio:** [https://github.com/Hdz1243/Fundamentos-de-Programacion](https://github.com/Hdz1243/Fundamentos-de-Programacion)

</div>

## Simulador de Pagos en Tarjetas de Crédito en C (`Proyecto Fundamentos de Programacion.c`)

<div class="portfolio-card" markdown="1">

<span class="portfolio-badge">C · Estructuras · Archivos CSV · Simulación Financiera</span>

### Descripción del proyecto

El proyecto final implementa en **lenguaje C** un **simulador interactivo de pagos en tarjetas de crédito** que carga un catálogo de tarjetas comerciales desde el archivo de texto delimitado por comas `TDC Datos.txt` y proyecta la evolución mensual de una deuda considerando tasa de interés anual, IVA del 16% sobre intereses, porcentaje de pago mínimo y anualidad.

#### Arquitectura y funcionamiento

1. **Estructura de datos (`struct Tarjeta`):** Modela cada tarjeta de crédito con seis campos: identificador (`id`), nombre del banco (`banco`), nombre de la tarjeta (`tarjeta`), tasa de interés anual en porcentaje (`tasa_anual`), porcentaje de pago mínimo (`pt_pago_min`) y anualidad en pesos mexicanos (`anualidad`).
2. **Lectura del catálogo y visualización tabular (`leer_archivo`, `mostrar_datos`):** Al iniciar `main()`, el programa lee `TDC Datos.txt` omitiendo la fila de encabezados y carga hasta **15 tarjetas en memoria** en un arreglo de estructuras (`struct Tarjeta tarjetas[15]`). La función `mostrar_datos` imprime el catálogo completo en formato tabular alineado.
3. **Validación robusta de entradas (`VerificarInt`, `VerificarFloat`):** Encapsulan `scanf` dentro de ciclos de validación que descartan entradas no numéricas limpiando el búfer de entrada (`while(getchar() != '\n')`), evitando bloqueos o lecturas corruptas por consola.
4. **Cálculo del pago mínimo mensual (`pago_minimo`):** Convierte la tasa anual a tasa mensual (`tasa_anual / 1200`), calcula los intereses con IVA del 16% (`1.16 * monto_deuda * tasa_mensual`) y suma la fracción correspondiente al capital (`monto_deuda * pt_pago_min / 100`).
5. **Simulación mes a mes y resumen ejecutivo (`simular_pagos`):** Simula el comportamiento de la deuda hasta por **600 meses** (50 años) mientras el saldo restante sea mayor o igual a `$0.01`, imprimiendo una **tabla de amortización** con mes, saldo anterior, intereses, IVA, pago real y saldo final. Si el pago ingresado por el usuario es menor al pago mínimo, el simulador lo ajusta automáticamente al mínimo requerido para evitar una deuda infinita y vuelve al pago original en cuanto este supera al mínimo. Al liquidar la deuda, muestra un **resumen ejecutivo** con tiempo total en años y meses, deuda original, total de intereses e IVA acumulados, costo acumulado de anualidades y monto total pagado.
6. **Menú interactivo (`menu_principal`, `menu_tarjetas`):** Permite al usuario ejecutar simulaciones sobre cualquiera de las tarjetas registradas, consultar los datos almacenados en memoria o **agregar nuevas tarjetas manualmente** en tiempo de ejecución mientras exista espacio disponible en el arreglo.

<div class="project-meta" markdown="1">

**Archivos fuente:** `Proyecto Fundamentos de Programacion.c` · `TDC Datos.txt` · **Repositorio:** [Hdz1243/Fundamentos-de-Programacion](https://github.com/Hdz1243/Fundamentos-de-Programacion) · **Lenguaje:** C

</div>

<details class="code-panel" markdown="1">
<summary>Ver código fuente completo: <code>Proyecto Fundamentos de Programacion.c</code></summary>

```c
//Incluimos todas las librerias relevantes
#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include <math.h>

//Definimos todas nuestras funciones
//Esta funcion crea el menu en main
void menu_principal(void){
    printf("Bienvenido al simulador de pagos en tarjetas de credito. Por favor, selecciona una opcion: \n");
    printf("1. Iniciar una simulacion \n");
    printf("2. Ver datos de las tarjetas \n");
    printf("3. Agregar datos manualmente \n");
    printf("4. Salir \n");
}

//Estas funciones nos permiten verificar la entrada en una sola linea
int VerificarInt(){
    int n;
    while(scanf("%d", &n) != 1){
        printf("Inserta una opcion valida \n");
        while(getchar() != '\n');
    }
    return n;
}

float VerificarFloat(){
    float n;
    while(scanf("%f", &n) != 1){
        printf("Inserta una opcion valida \n");
        while(getchar() != '\n');
    }
    return n;
}

//Definimos la estructura de los datos igual que en el CSV
struct Tarjeta{
    int id;
    char banco[50];
    char tarjeta[50];
    float tasa_anual;
    float pt_pago_min;
    float anualidad;
};

//Definimos una funcion para extraer los datos del CSV, utilizando la ruta del mismo
int leer_archivo(char ruta[], struct Tarjeta tarjetas[]){
    FILE *archivo = fopen(ruta, "r");
    if(archivo == NULL){
        printf("ERROR: No se pudo abrir el CSV\n");
        return 0;
    }
    int n=0;
    char encabezado[1000];
    fgets(encabezado, sizeof(encabezado), archivo);
    while(fscanf(archivo, "%d,%49[^,],%49[^,],%f,%f,%f", &tarjetas[n].id, tarjetas[n].banco, tarjetas[n].tarjeta, &tarjetas[n].tasa_anual, &tarjetas[n].pt_pago_min, &tarjetas[n].anualidad)==6 && n<15){
        n++;
    }
    fclose(archivo);
    return n;
}

//Creamos una funcion para mostrar los datos de las tarjetas del CSV
void mostrar_datos(int cant_tarjetas, struct Tarjeta tarjetas[]){
    printf("\nDatos de las tarjetas en el memoria\n");
    for(int i = 0; i < cant_tarjetas; i++){
        printf("ID: %d | Banco: %-10s | Tarjeta: %-20s | Tasa: %.2f%% | Pago Min: %.2f%% | Anualidad: $%.2f\n", 
               tarjetas[i].id, 
               tarjetas[i].banco, 
               tarjetas[i].tarjeta, 
               tarjetas[i].tasa_anual, 
               tarjetas[i].pt_pago_min, 
               tarjetas[i].anualidad);
    }
    printf("--------------------------------------\n");
}

//Calculamos el pago minimo de la tarjeta
float pago_minimo(float monto_deuda, struct Tarjeta tarjetas[], int opcion){
    float tasa_mensual = (tarjetas[opcion-1].tasa_anual / 1200);
    float intereses_con_iva = 1.16 * monto_deuda * tasa_mensual;
    return monto_deuda * tarjetas[opcion-1].pt_pago_min/100 + intereses_con_iva;
}

//Esta funcion es la que hace toda la simulacion
void simular_pagos(float monto_deuda, struct Tarjeta tarjetas[], int opcion, float pago){
    float deuda_restante = monto_deuda;
    float tasa_mensual = (tarjetas[opcion-1].tasa_anual / 1200);
    float intereses = 0;
    float minimo = pago_minimo(monto_deuda, tarjetas, opcion);
    int mes = 0;
    printf("Iniciando simulacion... \n");
    if(minimo>pago){
            printf("Se actualizo el pago minimo a %.2f para evitar una deuda infinita, en cuanto el pago minimo sea menor a tu pago ingresado se actualizara \n", minimo);
    }
    printf("%-3s | %-14s | %-11s | %-9s | %-9s | %-11s \n", "Mes", "Saldo Anterior", "Intereses", "IVA", "Pago Real", "Saldo Final");
    while(deuda_restante>=0.01 && mes<600){
        mes++;
        intereses = intereses + 1.16 * deuda_restante * tasa_mensual;
        minimo = pago_minimo(deuda_restante, tarjetas, opcion);
        float pago_real = fmin(fmax(pago, minimo), deuda_restante + 1.16 * deuda_restante * tasa_mensual);
        float saldo_final =  deuda_restante + 1.16 * deuda_restante * tasa_mensual - pago_real;
        printf("%3d | $%13.2f | $%10.2f | $%8.2f | $%8.2f | $%10.2f \n", mes, deuda_restante, deuda_restante * tasa_mensual, 0.16 * deuda_restante * tasa_mensual, pago_real, saldo_final);
        if(saldo_final>=deuda_restante){
            break;
        }
        deuda_restante = saldo_final;
    }
    if(deuda_restante<0.01){
        printf("\n Resumen Ejecutivo \n");
        printf("- Tiempo para pagar tu deuda: %d años y %d meses \n", (mes - mes%12)/12, mes%12);
        printf("- Deuda original: $%.2f \n", monto_deuda);
        printf("- En total pagaste $%.2f de intereses e IVA \n", intereses);
        printf("- Costo de las anualidades: $%.2f \n", ((mes - mes%12)/12)*tarjetas[opcion-1].anualidad);
        printf("- TOTAL PAGADO: $%.2f \n", monto_deuda + intereses + ((mes - mes%12)/12)*tarjetas[opcion-1].anualidad);
    }else{
        printf("Nunca vas a terminar de pagar tu deuda... \n");
        printf("Vuelve a iniciar la simulacion e inserta un pago minimo mas grande \n");
    }
}

void menu_tarjetas(struct Tarjeta tarjetas[], int cant_tarjetas){
    printf("Estas son las tarjetas guardadas en memoria \n");
    int i=1;
    for(i; i<=cant_tarjetas; i++){
        printf("%d. %s: %s \n", i, tarjetas[i-1].banco, tarjetas[i-1].tarjeta);
    }
    printf("%d. Regresar \n", i);
}

//La parte principal del programa
int main(){    
    int opcion;
    struct Tarjeta tarjetas[15];
    int cant_tarjetas = leer_archivo("TDC Datos.txt", tarjetas);
    do{
        menu_principal();
        opcion = VerificarInt();
        switch(opcion){
            case 1: ;
                int opcion_tarjetas=0;
                do{
                    menu_tarjetas(tarjetas, cant_tarjetas);
                    opcion_tarjetas = VerificarInt();
                    while(opcion_tarjetas<1 || opcion_tarjetas>cant_tarjetas+1){
                        printf("Selecciona una opcion valida \n");
                        opcion_tarjetas = VerificarInt();
                    }
                    if(opcion_tarjetas != cant_tarjetas+1){
                        printf("Inserta la cantidad de dinero sobre la cual se va a hacer la simulacion \n");
                        float monto_deuda = fabs(VerificarFloat());
                        printf("El valor leido fue: $%.2f \n", monto_deuda);
                        float minimo = pago_minimo(monto_deuda, tarjetas, opcion_tarjetas);
                        while(getchar()!='\n');
                        printf("El pago minimo que debes hacer el primer mes para pagar tu deuda es de $%.2f \n", minimo);
                        printf("Inserta la cantidad que piensas pagar mensualmente \n");
                        float pago = fabs(VerificarFloat());
                        printf("El valor leido fue: $%.2f \n", pago);
                        while(getchar()!='\n');
                        simular_pagos(monto_deuda, tarjetas, opcion_tarjetas, pago);
                    }
                }while(opcion_tarjetas!=cant_tarjetas+1);
                break;
            case 2: ; 
                mostrar_datos(cant_tarjetas, tarjetas);
                break;
            case 3: ;
                if(cant_tarjetas<15){
                    tarjetas[cant_tarjetas].id = cant_tarjetas+1;
                    printf("Inserta el nombre del banco que expide la tarjeta \n");
                    while(getchar() != '\n');
                    fgets(tarjetas[cant_tarjetas].banco, 50, stdin);
                    tarjetas[cant_tarjetas].banco[strcspn(tarjetas[cant_tarjetas].banco, "\n")] = 0;
                    printf("Inserta el nombre de la tarjeta \n");
                    fgets(tarjetas[cant_tarjetas].tarjeta, 50, stdin);
                    tarjetas[cant_tarjetas].tarjeta[strcspn(tarjetas[cant_tarjetas].tarjeta, "\n")] = 0;
                    printf("Inserta la tasa anual de la tarjeta (en porcentaje) \n");
                    tarjetas[cant_tarjetas].tasa_anual = fabs(VerificarFloat());
                    printf("Inserta el porcentaje de pago minimo de la tarjeta \n");
                    tarjetas[cant_tarjetas].pt_pago_min = fabs(VerificarFloat());
                    printf("Inserta la anualidad de la tarjeta \n");
                    tarjetas[cant_tarjetas].anualidad = fabs(VerificarFloat());
                    printf("La tarjeta se ha guardado exitosamente \n");
                    printf("ID: %d | Banco: %-10s | Tarjeta: %-20s | Tasa: %.2f%% | Pago Min: %.2f%% | Anualidad: $%.2f\n", 
                    tarjetas[cant_tarjetas].id, 
                    tarjetas[cant_tarjetas].banco, 
                    tarjetas[cant_tarjetas].tarjeta, 
                    tarjetas[cant_tarjetas].tasa_anual, 
                    tarjetas[cant_tarjetas].pt_pago_min, 
                    tarjetas[cant_tarjetas].anualidad);
                    cant_tarjetas++;
                }else{
                    printf("La memoria esta llena, ya no es posible añadir mas tarjetas \n");
                }
                break;
            case 4: ;
                printf("Gracias por usar el programa \n");
                break;
            default: ;
                printf("Inserta una opcion valida \n");
        }
    }while(opcion!=4);
    return 0;
}
```

</details>

<details class="code-panel" markdown="1">
<summary>Ver archivo de datos: <code>TDC Datos.txt</code></summary>

```csv
ID,Banco,Tarjeta,Tasa_Anual,Pago_Minimo_Porcentaje,Anualidad_MXN
1,Nu,Nu_Clasica,64.0,1.5,0.0
2,Stori,Stori_Construye,99.9,5.0,0.0
3,Banorte,Clasica,67.77,5.0,720.0
4,BBVA,Oro,52.0,1.5,1151.0
5,Santander,LikeU,66.35,5.0,0.0
6,Vexi,American_Express,85.0,5.0,0.0
```

</details>

</div>

{% comment %}
PLANTILLA PARA PRÁCTICAS ADICIONALES DE FUNDAMENTOS DE PROGRAMACIÓN
Si en el futuro se desean documentar prácticas adicionales de esta asignatura:
1. Elimina las etiquetas de comentario de Liquid que rodean este bloque.
2. Agrega una nueva sección (## Nombre de la práctica) y una tarjeta <div class="portfolio-card" markdown="1"> con descripción y bloque <details class="code-panel" markdown="1"> opcional.
{% endcomment %}
