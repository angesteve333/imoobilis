import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { Compo1 } from './composants/Compo/Compo1';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app! helrlo</Text>
      <Compo1 
      name = {"le nom"}
      age = {30}
      isOpen = {true}
      />
      <Compo1 
      name = {"Aya"}
      age = {18}
      isOpen = {false}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
