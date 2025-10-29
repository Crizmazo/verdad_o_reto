import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import GlobalStyles from '../StylesGlobal/GlobalStyles';

const GameType = ({ navigation, route }) => {
    const { players } = route.params;

    const gameTypes = [
        {
            id: 'tranquilo',
            title: 'Tranqui 😊',
            description: 'Preguntas y retos divertidos y casuales',
            color: '#4CAF50', // Verde suave
        },
        {
            id: 'hot',
            title: 'Hot 🔥',
            description: 'Un poco más atrevido y emocionante',
            color: '#FF9800', // Naranja
        },
        {
            id: 'picante',
            title: 'Picante 🌶️',
            description: 'Preguntas y retos más intensos',
            color: '#F44336', // Rojo
        },
        {
            id: 'extremo',
            title: 'Extremo 🚀',
            description: 'Solo para los más atrevidos',
            color: '#9C27B0', // Púrpura
        },
    ];

    const handleSelectGameType = (gameType) => {
        navigation.navigate('Game', {
            players,
            gameType: gameType.id
        });
    };

    return (
        <ImageBackground 
            source={require('../../assets/Fondo.png')}
            style={GlobalStyles.backgroundImage}
            resizeMode="cover"
        >
            <ScrollView 
                style={GlobalStyles.container}
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
            <View style={GlobalStyles.gameHeader}>
                <Text style={GlobalStyles.title}>Selecciona el Modo</Text>
                <Text style={GlobalStyles.subtitle}>¿Qué tan intenso quieres jugar?</Text>
            </View>

            <View style={GlobalStyles.card}>
                {gameTypes.map((type) => (
                    <TouchableOpacity
                        key={type.id}
                        style={[
                            GlobalStyles.button,
                            {
                                backgroundColor: type.color,
                                marginVertical: 8,
                            }
                        ]}
                        onPress={() => handleSelectGameType(type)}
                    >
                        <Text style={GlobalStyles.buttonText}>{type.title}</Text>
                        <Text style={[GlobalStyles.buttonText, { fontSize: 12, opacity: 0.8 }]}>
                            {type.description}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
        </ImageBackground>
    );
};

export default GameType;