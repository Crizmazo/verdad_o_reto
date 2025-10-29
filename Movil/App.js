import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Home from './src/Screens/Home';
import Game from './src/Screens/Game';
import GameType from './src/Screens/GameType';

const Stack = createNativeStackNavigator();


console.log('Stack:', Stack);

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#6200EE',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
              fontSize: 20,
            },
            headerShadowVisible: false,
            headerBackTitleVisible: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={Home} 
            options={{ 
              title: 'Verdad o Reto',
            }}
          />
          <Stack.Screen 
            name="GameType" 
            component={GameType} 
            options={{ 
              title: 'Seleccionar Modo',
              headerStyle: {
                backgroundColor: '#6200EE',
              },
            }}
          />
          <Stack.Screen 
            name="Game" 
            component={Game} 
            options={({ route }) => {
              const gameTypeColors = {
                tranquilo: '#4CAF50',
                hot: '#FF9800',
                picante: '#F44336',
                extremo: '#9C27B0'
              };
              const gameType = route.params?.gameType || 'tranqui';
              return {
                title: `Modo ${gameType.charAt(0).toUpperCase() + gameType.slice(1)}`,
                headerStyle: {
                  backgroundColor: gameTypeColors[gameType],
                },
                headerTintColor: '#fff',
              };
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}


