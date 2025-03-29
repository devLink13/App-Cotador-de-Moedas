import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';


export default function CustomPicker({ value, funcSetValue, data }) {

    return (
        <View style={styles.container}>
            <Picker
                selectedValue={value}
                onValueChange={(itemValue, itemIndex) => {
                    funcSetValue(itemValue);
                }}
                style={styles.picker}
                placeholder='seleciona uma moeda'
            >
                <Picker.Item key={'nda'} label='selecione uma moeda' value={''} />
                {data.map((key) => (<Picker.Item key={key} label={key} value={key} />))}
            </Picker>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%'
    },

    picker: {
        width: '80%', // Ajusta a largura do Picker
        height: '80%',
    },
});