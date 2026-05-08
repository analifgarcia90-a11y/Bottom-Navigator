import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';

export default function Sonidos() {
  const reproducirSonido = async (archivo) => {
    const { sound } = await Audio.Sound.createAsync(archivo);
    await sound.playAsync();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sonidos</Text>
      <View style={styles.grid}>
        <TouchableOpacity onPress={() => reproducirSonido(require('../assets/lion.mp3'))}>
          <Image source={require('../assets/lion.jpg')} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => reproducirSonido(require('../assets/gun.mp3'))}>
          <Image source={require('../assets/gun.jpg')} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => reproducirSonido(require('../assets/car.mp3'))}>
          <Image source={require('../assets/carr.jpg')} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => reproducirSonido(require('../assets/ghost.mp3'))}>
          <Image source={require('../assets/ghost.jpg')} style={styles.image} />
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
    backgroundColor: '#FFEBF0', 
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#E91E63', 
    marginBottom: 20,
    fontFamily: 'Cochin', 
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  image: {
    width: 100,
    height: 100,
    margin: 15,
    borderRadius: 20, 
    borderWidth: 2,
    borderColor: '#E91E63', 
  },
  
});
