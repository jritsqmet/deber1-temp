import { Alert, Button, Image, StyleSheet, Text, TextInput, Vibration, View } from 'react-native'
import React, { useState } from 'react'

export default function ImcScreen() {

    const [altura, setAltura] = useState(0)
    const [peso, setpeso] = useState(0)

    function calcular(){
        let IMC = (peso)/( altura* altura)
        if(IMC<18.5){
            Alert.alert("Alerta ⚠️", "Posee peso insuficiente")

        }else if( IMC > 24.9){
            Alert.alert("Advertencia", "Posee sobrepeso")
            Vibration.vibrate()

        }else{
            Alert.alert("Mensaje", "Posee un peso adecuado")
        }
    }

    return (
        <View style={styles.container}>
            <Text>IMC</Text>
            <Image
                source={require('../assets/images/corporal.png')}
                style={styles.img}
            />

            <TextInput
                placeholder='Ingresa tu altura'
                style={styles.input}
                onChangeText={ (texto)=> setAltura(+texto)}
                keyboardType='numeric'
            />

            <TextInput
                placeholder='Ingresa tu peso'
                style={styles.input}
                onChangeText={ (texto)=> setpeso( +texto)}
                keyboardType='numeric'
            />

            <Button title='Calcular' 
                onPress={calcular}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        fontSize:30
    },
    img: {
        height: 200,
        width: 200
    },
    container: {
        backgroundColor: "#6666",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})