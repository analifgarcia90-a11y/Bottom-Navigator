import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function Idiomas() {
  const [mensaje, setMensaje] = useState('Buenos Días');

  const mostrarMensaje = (idioma) => {
    const mensajes = {
      espanol: 'Buenos Días',
      ingles: 'Good Morning',
      frances: 'Bonjour',
      japones: 'おはようございます'
    };
    setMensaje(mensajes[idioma]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{mensaje}</Text>
      <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Smiley_face_1.png' }} style={styles.image} />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#3c3b6e' }]} onPress={() => mostrarMensaje('ingles')}>
          <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg' }} style={styles.flag} />
          <Text style={styles.buttonText}>Inglés</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#0055A4' }]} onPress={() => mostrarMensaje('frances')}>
          <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg' }} style={styles.flag} />
          <Text style={styles.buttonText}>🇫🇷 Francés</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#BC002D' }]} onPress={() => mostrarMensaje('japones')}>
          <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_Japan.svg' }} style={styles.flag} />
          <Text style={styles.buttonText}>Japonés</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff', 
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ff6f61', 
    marginBottom: 20,
    fontFamily: 'Verdana',
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '90%',
    marginBottom: 20,
  },
  button: {
    padding: 20,
    borderRadius: 20,
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Georgia', 
  },
  flag: {
    width: 30,
    height: 20,
    resizeMode: 'contain',
    marginBottom: 5,
  },
});
