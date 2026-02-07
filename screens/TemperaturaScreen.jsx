import { Button, StyleSheet, Text, TextInput, Vibration, View } from 'react-native'
import React from 'react'

export default function TemperaturaScreen() {
    function calcular() {

        Vibration.vibrate()
    }
    return (
        <View style={styles.container}>
            <Text>TemperaturaScreen</Text>
            <TextInput
                placeholder='Ingresar Celcius'
                style={styles.input}
            />

            <Button title='Calcular' onPress={calcular} color={'green'} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1
    },
    input: {
        fontSize: 30
    }
})