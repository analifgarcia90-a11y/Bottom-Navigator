import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function Foco() {
  const [encendido, setEncendido] = useState(false);

  return (
    <View style={styles.container}>
      <Image 
        source={encendido ? require('../assets/foco_on.jpg') : require('../assets/foco_off.jpg')} 
        style={styles.image} 
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => setEncendido(true)}>
          <Text style={styles.buttonText}>Encender</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setEncendido(false)}>
          <Text style={styles.buttonText}>Apagar</Text>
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
  image: {
    width: 120,
    height: 180,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    width: '80%', 
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#333333',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 15, 
    alignItems: 'center',
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    width: '45%',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
  },
});
