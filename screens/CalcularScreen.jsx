import { Alert, Button, StyleSheet, Text, TextInput, Vibration, View } from 'react-native'
import React, { useState } from 'react'


// CREAR UN PROGRAMA QUE CALCULE EL PRECIO 
// DE UN BOLETO DE AVIÓN
// EL PROGRAMA NECESITA LA EDAD DEL PASAJERO Y EL PRECIO DEL BOLETO
// EDAD>65 AÑOS BOLETO CUESTA LA MITAD
// EDAD<18 AÑOS Y EL BOLETO CUESTA MAS DE $100 SE APLICA UN DESCUENTO
//   DEL 15%

export default function CalcularScreen() {

    const [edad, setedad] = useState()
    const [boleto, setboleto] = useState()

    function calcular() {
        let precioBoleto = boleto

        if (edad > 65) {
            precioBoleto = boleto / 2;

        } else if (edad < 18 && boleto > 100) {
            precioBoleto = boleto - (boleto * 0.15)
        }

        Alert.alert("Mensaje 🌎", "El valor del boleto es de " + precioBoleto)
        Vibration.vibrate(500)

        limpiar()
    }

    function limpiar() {
        setedad("")
        setboleto("")
    }


    return (
        <View style={styles.container}>
            <Text >Calcular Descuento</Text>

            <Text style={{ fontSize: 40 }}> {edad} </Text>

            <TextInput
                placeholder='Ingresar edad'
                style={styles.input}
                onChangeText={setedad}
                value={edad}
            />

            <TextInput
                placeholder='Ingresar boleto'
                style={ [  styles.input, styles.input2    ] }
                onChangeText={setboleto}
                value={boleto}
            />

            <Button title='Calcular' onPress={calcular} />

        </View>
    )
}

const styles = StyleSheet.create({
    input2:{
        backgroundColor:"#e27d7dff"
    },
    input: {
        fontSize: 30,
        backgroundColor: '#ebe4e4ff',
        margin: 10,
        width: "80%",
        height: 70,
        borderRadius: 30
    },
    container: {
        flex: 1,
        backgroundColor: '#666',
        alignItems: 'center',
        justifyContent: 'center',
    },
})