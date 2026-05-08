import * as React from 'react';
import { Text, View } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Contador from "./components/Contador";
import Idiomas from "./components/Idiomas";
import Foco from "./components/Foco";
import Sonidos from "./components/Sonidos";


function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button onPress={() => navigation.navigate('Profile')}>
        Go to Profile
      </Button>
    </View>
  );  
}


const MyTabs = createBottomTabNavigator({
  screens: {
    Home: HomeScreen,
    Contador: Contador,
    Idiomas: Idiomas,
    Focos: Foco,
    Sonido: Sonidos,
  },
});

const Navigation = createStaticNavigation(MyTabs);

export default function App() {
  return <Navigation />;
}
