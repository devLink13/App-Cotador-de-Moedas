import React, { useState, useEffect, use } from 'react';
import {
  SafeAreaView, StyleSheet, Text, View, TextInput, TouchableOpacity, Modal,
  Keyboard, TouchableWithoutFeedback, ActivityIndicator
} from 'react-native';


import CustomPicker from './src/components/Picker';
import api from './src/services/api'


export default function App() {

  const [modalVisible, setModalVisible] = useState(false); // state do modal
  const [valueMoeda, setValueMoeda] = useState(null);
  const [valorConv, setValorConv] = useState(null);
  const [exibirResultados, setExibirResultados] = useState(false);
  const [moedasDisponiveis, setMoedasDisponiveis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [valorConvertido, setValorConvertido] = useState(null);


  async function fazerConversao(valorDigitado) {

    if (!valorConv || !valueMoeda) {
      return alert('Preenha todos os campos.')
    }

    const route = 'json/' + valueMoeda;
    const response = await api.get(route);

    dados = response.data;
    const cotacaoMoeda = dados[0]['ask'];
    const valorConversao = Number(valorDigitado) * Number(cotacaoMoeda);

    setExibirResultados(true);

    setValorConvertido(valorConversao);
  }

  useEffect(() => {

    async function loadData() {
      const response = await api.get('json/all');

      data = response.data;

      const arrayKeys = Object.keys(data);

      if (arrayKeys.length > 1) {
        setMoedasDisponiveis(arrayKeys);
        setLoading(false);
      }


    }

    loadData();
  }, []);


  useEffect(() => {
    console.log(`MOEDA SELECIONA MUDOU PARA -> ${valueMoeda}`);
    console.log(`VALOR DA CONVERSÃO MUDOU PARA -> ${valorConv}`);
  }, [valueMoeda, valorConv]);

  const recolherTeclado = () => Keyboard.dismiss();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={'blue'} size={'large'} />
      </View>
    );
  }
  else {
    return (
      <TouchableWithoutFeedback onPress={recolherTeclado} >
        <SafeAreaView style={styles.container}>
          <View style={styles.boxHeader}>
            <Text style={styles.titleHeader}>CONVERSOR DE MOEDAS EM TEMPO REAL</Text>
          </View>

          <View style={styles.boxSelecaoMoeda}>
            <TouchableOpacity
              onPress={() => {
                setExibirResultados(false);
                setModalVisible(true)
              }}
              style={styles.btnInput}
            >
              <Text style={styles.title}>SELECIONE A MOEDA</Text>
              <TextInput
                placeholder='EX: EUR'
                style={styles.input}
                editable={false}
                value={valueMoeda}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.boxConversao}>
            <Text style={styles.title}>DIGITE UM VALOR PARA CONVERTER EM R$</Text>
            <TextInput
              placeholder='EX: 150'
              style={[styles.input, { paddingTop: 5 }]}
              keyboardType='numeric'
              onChangeText={(value) => setValorConv(value)}
              onFocus={() => setExibirResultados(false)}
            />
          </View>

          <View style={styles.boxBtnConverter}>
            <TouchableOpacity onPress={() => {
              fazerConversao(valorConv)
              Keyboard.dismiss();
            }
            }>
              <Text style={styles.btnConverterText}>CONVERTER MOEDAS</Text>
            </TouchableOpacity>
          </View>

          <Modal
            visible={modalVisible}
            transparent={true}
            animationType='slide'
          // onShow={() => setExibirResultados(false)}
          >
            <View style={styles.modal}>
              <CustomPicker value={valueMoeda} funcSetValue={setValueMoeda} data={moedasDisponiveis} />
            </View>

            <View style={styles.boxBtnSelecionar}>
              <TouchableOpacity style={styles.btnSelecionar} onPress={() => setModalVisible(false)}>
                <Text style={styles.btnConverterText}>FECHAR</Text>
              </TouchableOpacity>
            </View>

          </Modal>

          {exibirResultados // rendezeriação condicional do resultado em tela
            ? <View style={styles.boxResultados}>
              <Text style={styles.txtResultado}>{valorConv} {valueMoeda}</Text>
              <Text style={{ fontSize: 18 }}>Correspodem a: </Text>
              <Text style={styles.txtResultado}>{valorConvertido.toFixed(4)} BRL</Text>
            </View>

            : null
          }


        </SafeAreaView>
      </TouchableWithoutFeedback>
    );
  }


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101215',
    alignItems: 'center',

  },
  boxSelecaoMoeda: {
    backgroundColor: '#f9f9f9',
    marginTop: 40,
    width: '90%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  title: {
    fontSize: 18,
    paddingLeft: 10,
    paddingTop: 10,
    color: 'grey',
    fontWeight: '500',
    paddingBottom: 5
  },
  input: {
    paddingLeft: 10,
    height: 20,
    fontSize: 20,
    marginBottom: 10,
    width: '100%'
  },
  btnInput: {
    paddingTop: 5,
  },
  boxConversao: {
    backgroundColor: '#f9f9f9',
    width: '90%',
    marginTop: 1,
    paddingTop: 0
  },
  boxBtnConverter: {
    backgroundColor: '#FB4B57',
    width: '90%',
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,

  },
  btnConverterText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  modal: {

    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(249, 249, 249, 0.9)', // Fundo claro para contraste
    marginLeft: 20,
    marginRight: 20,
    marginTop: 300,
    height: 200,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    shadowColor: '#000', // Sombra para destacar o modal
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5, // Sombra no Android
  },
  boxBtnSelecionar: {
    backgroundColor: '#FB4B57',
    marginLeft: 20,
    marginRight: 20,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,

  },
  boxResultados: {
    backgroundColor: '#f9f9f9',
    width: '90%',
    marginTop: 50,
    borderRadius: 8,
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  txtResultado: {
    fontSize: 25,
    padding: 20,
    color: '#FB4B57',
    fontWeight: 'bold'
  },
  boxHeader: {
    backgroundColor: '#FB4B57',
    width: '95%',
    marginTop: 40,
    height: '10%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10
  },
  titleHeader: {
    fontSize: 25,
    width: '70%',
    color: '#fff',
    textAlign: 'center',
    fontWeight: '500'
  }

});
